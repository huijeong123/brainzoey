# Admin API 아키텍처 설계

> 리서치 일자: 2026-01-24

---

## 1. 설계 원칙

### 1.1 핵심 가치

1. **일관성**: Admin/Client API 동일한 응답 형식
2. **재사용성**: 공통 레이어 공유 (Repository, Service)
3. **보안**: 인증/권한 검증 필수
4. **확장성**: 새 기능 추가 용이한 구조

### 1.2 레이어 아키텍처

```
┌─────────────────────────────────────────┐
│           API Routes (Next.js)           │
│  /api/admin/*     │    /api/tarot/*      │
├───────────────────┼─────────────────────┤
│   Admin Auth      │   Client Auth       │
│   Middleware      │   Middleware        │
├───────────────────┴─────────────────────┤
│              Services                    │
│   (Business Logic - 공유 가능)            │
├─────────────────────────────────────────┤
│            Repositories                  │
│      (Data Access - Firestore)           │
├─────────────────────────────────────────┤
│          Firestore / Firebase            │
└─────────────────────────────────────────┘
```

---

## 2. 응답 형식 표준화

### 2.1 성공 응답

```typescript
// 단일 데이터
interface ApiSuccessResponse<T> {
  success: true
  data: T
  meta?: {
    timestamp: string
  }
}

// 목록 데이터
interface ApiListResponse<T> {
  success: true
  data: T[]
  pagination: {
    total: number
    page: number
    pageSize: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
  meta?: {
    timestamp: string
  }
}
```

### 2.2 에러 응답

```typescript
interface ApiErrorResponse {
  success: false
  error: {
    code: string        // 'AUTH_REQUIRED', 'NOT_FOUND', etc.
    message: string     // 사용자 친화적 메시지
    details?: unknown   // 개발용 상세 정보
  }
  meta?: {
    timestamp: string
  }
}
```

### 2.3 표준 에러 코드

| Code | HTTP Status | 설명 |
|------|-------------|------|
| `AUTH_REQUIRED` | 401 | 인증 필요 |
| `FORBIDDEN` | 403 | 권한 없음 |
| `NOT_FOUND` | 404 | 리소스 없음 |
| `VALIDATION_ERROR` | 400 | 입력값 오류 |
| `CONFLICT` | 409 | 중복/충돌 |
| `INTERNAL_ERROR` | 500 | 서버 오류 |

### 2.4 응답 헬퍼 함수

```typescript
// src/shared/lib/api-response.ts

export function successResponse<T>(data: T): NextResponse {
  return NextResponse.json({
    success: true,
    data,
    meta: { timestamp: new Date().toISOString() }
  })
}

export function listResponse<T>(
  data: T[],
  pagination: PaginationMeta
): NextResponse {
  return NextResponse.json({
    success: true,
    data,
    pagination,
    meta: { timestamp: new Date().toISOString() }
  })
}

export function errorResponse(
  code: string,
  message: string,
  status: number = 400,
  details?: unknown
): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error: { code, message, details },
      meta: { timestamp: new Date().toISOString() }
    },
    { status }
  )
}
```

---

## 3. 인증 미들웨어

### 3.1 Admin 인증

```typescript
// src/app/api/admin/_middleware/auth.ts

import { getFirebaseAdminAuth } from '@/tarot/_lib/firebase-auth/server'
import { adminRepository } from '@/shared/repositories/admin.repository'

export async function withAdminAuth(
  request: NextRequest,
  handler: (userId: string, isAdmin: boolean) => Promise<NextResponse>
): Promise<NextResponse> {
  // 1. Firebase ID Token 검증
  const authHeader = request.headers.get('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return errorResponse('AUTH_REQUIRED', '인증이 필요합니다', 401)
  }

  const token = authHeader.slice(7)

  try {
    const decodedToken = await getFirebaseAdminAuth().verifyIdToken(token)
    const userId = decodedToken.uid

    // 2. Admin 권한 확인 (Custom Claims 또는 Firestore)
    const isAdmin = decodedToken.isAdmin === true ||
      await adminRepository.checkAdminRole(userId)

    if (!isAdmin) {
      return errorResponse('FORBIDDEN', '관리자 권한이 필요합니다', 403)
    }

    return handler(userId, isAdmin)
  } catch (error) {
    return errorResponse('AUTH_REQUIRED', '유효하지 않은 토큰입니다', 401)
  }
}
```

### 3.2 사용 예시

```typescript
// src/app/api/admin/users/route.ts

export async function GET(request: NextRequest) {
  return withAdminAuth(request, async (adminUserId) => {
    const users = await userService.getAllUsers()
    return listResponse(users, { ... })
  })
}
```

---

## 4. 레이어 구조

### 4.1 Repository 레이어 (공유)

```typescript
// src/shared/repositories/user.repository.ts

export class UserRepository {
  private collection = adminDb.collection('tarot_profiles')

  // 기본 CRUD (Admin/Client 공유)
  async findById(userId: string): Promise<TarotProfile | null> { }
  async findByEmail(email: string): Promise<TarotProfile | null> { }
  async update(userId: string, data: Partial<TarotProfile>): Promise<void> { }

  // Admin 전용
  async findAll(options: QueryOptions): Promise<TarotProfile[]> { }
  async count(filters?: Filters): Promise<number> { }
  async updateRole(userId: string, roles: UserRoles): Promise<void> { }
  async suspend(userId: string, reason: string, until?: Date): Promise<void> { }
}

export const userRepository = new UserRepository()
```

### 4.2 Service 레이어 (비즈니스 로직)

```typescript
// src/shared/services/user.service.ts

export class UserService {
  // Client 메서드
  async getProfile(userId: string): Promise<TarotProfile> { }
  async updateProfile(userId: string, data: UpdateProfileDto): Promise<void> { }

  // Admin 메서드
  async getAllUsers(options: GetUsersOptions): Promise<PaginatedResult<TarotProfile>> { }
  async getUserDetail(userId: string): Promise<UserDetailDto> { }
  async setUserRoles(userId: string, roles: UserRoles): Promise<void> { }
  async suspendUser(userId: string, reason: string, duration?: number): Promise<void> { }
  async unsuspendUser(userId: string): Promise<void> { }
}

export const userService = new UserService()
```

### 4.3 Admin 전용 Service

```typescript
// src/shared/services/admin/
//   ├── stats.service.ts
//   ├── moderation.service.ts
//   └── role-management.service.ts

// stats.service.ts
export class AdminStatsService {
  async getDashboardStats(): Promise<DashboardStats> {
    const [users, revenue, readings] = await Promise.all([
      userRepository.count(),
      paymentRepository.sumRevenue(),
      sessionRepository.count(),
    ])

    return {
      totalUsers: users,
      totalRevenue: revenue,
      totalReadings: readings,
      // ...
    }
  }
}
```

---

## 5. API 엔드포인트 설계

### 5.1 Admin API 구조

```
/api/admin/
├── auth/
│   └── check/route.ts          # 인증 확인 (기존)
│
├── stats/
│   └── route.ts                # GET: 대시보드 통계
│
├── users/
│   ├── route.ts                # GET: 사용자 목록
│   └── [userId]/
│       ├── route.ts            # GET: 상세, PATCH: 수정
│       ├── roles/route.ts      # PATCH: 역할 변경
│       └── suspend/route.ts    # POST: 정지, DELETE: 해제
│
├── payments/
│   ├── route.ts                # GET: 결제 목록
│   └── [paymentId]/
│       ├── route.ts            # GET: 상세
│       └── refund/route.ts     # POST: 환불 처리
│
├── refunds/
│   ├── route.ts                # GET: 환불 요청 목록
│   └── [refundId]/
│       └── route.ts            # PATCH: 승인/거절
│
├── reviews/
│   ├── route.ts                # GET: 리뷰 목록
│   └── [reviewId]/
│       ├── route.ts            # GET: 상세
│       └── moderate/route.ts   # POST: 숨김/삭제
│
├── roles/
│   ├── applications/
│   │   ├── route.ts            # GET: 역할 신청 목록
│   │   └── [applicationId]/
│   │       └── route.ts        # PATCH: 승인/거절
│   └── partners/
│       └── route.ts            # GET: 파트너 목록
│
└── invites/
    └── route.ts                # 기존 초대 관리
```

### 5.2 엔드포인트 상세

#### 사용자 관리

```typescript
// GET /api/admin/users
// 쿼리: page, pageSize, search, role, status
{
  data: TarotProfile[],
  pagination: { total, page, pageSize, ... }
}

// GET /api/admin/users/:userId
{
  data: {
    profile: TarotProfile,
    partnerProfile?: PartnerProfile,
    expertProfile?: ExpertProfile,
    recentActivity: Activity[],
    stats: { readings, payments, reviews }
  }
}

// PATCH /api/admin/users/:userId/roles
// Body: { roles: { isPartner: boolean, isExpert: boolean } }
// Admin은 별도 프로세스

// POST /api/admin/users/:userId/suspend
// Body: { reason: string, durationDays?: number }

// DELETE /api/admin/users/:userId/suspend
// 정지 해제
```

#### 결제 관리

```typescript
// GET /api/admin/payments
// 쿼리: page, pageSize, search, status, dateFrom, dateTo
{
  data: Payment[],
  pagination: { ... },
  summary: { totalAmount, refundedAmount }
}

// POST /api/admin/payments/:paymentId/refund
// Body: { amount?: number, reason: string }
// 전액 환불 또는 부분 환불
```

#### 리뷰 관리

```typescript
// GET /api/admin/reviews
// 쿼리: page, pageSize, status, targetRole, reportedOnly
{
  data: UserReview[],
  pagination: { ... }
}

// POST /api/admin/reviews/:reviewId/moderate
// Body: { action: 'hide' | 'delete' | 'restore', reason?: string }
```

---

## 6. Client/Admin API 공유 패턴

### 6.1 동일 Service 사용

```typescript
// Client API
// GET /api/tarot/profile
export async function GET(request: NextRequest) {
  const userId = await getAuthenticatedUserId(request)
  const profile = await userService.getProfile(userId)  // ← 공유
  return successResponse(profile)
}

// Admin API
// GET /api/admin/users/:userId
export async function GET(request: NextRequest, { params }) {
  return withAdminAuth(request, async () => {
    const profile = await userService.getProfile(params.userId)  // ← 공유
    return successResponse(profile)
  })
}
```

### 6.2 권한별 데이터 필터링

```typescript
// Service에서 caller에 따라 다른 데이터 반환
export class UserService {
  async getProfile(userId: string, options?: {
    includePrivate?: boolean  // Admin만 true
  }): Promise<TarotProfile> {
    const profile = await userRepository.findById(userId)

    if (!options?.includePrivate) {
      // 민감 정보 제외
      delete profile.phoneFirebaseUid
      delete profile.bankInfo
    }

    return profile
  }
}
```

---

## 7. 에러 핸들링

### 7.1 표준 에러 처리

```typescript
// src/shared/lib/api-error.ts

export class ApiError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = 400,
    public details?: unknown
  ) {
    super(message)
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string) {
    super('NOT_FOUND', `${resource}을(를) 찾을 수 없습니다`, 404)
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = '권한이 없습니다') {
    super('FORBIDDEN', message, 403)
  }
}

export class ValidationError extends ApiError {
  constructor(details: Record<string, string>) {
    super('VALIDATION_ERROR', '입력값이 올바르지 않습니다', 400, details)
  }
}
```

### 7.2 Route Handler 래퍼

```typescript
// src/shared/lib/api-handler.ts

export function apiHandler(
  handler: (request: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (request: NextRequest, context: any) => {
    try {
      return await handler(request, context)
    } catch (error) {
      if (error instanceof ApiError) {
        return errorResponse(error.code, error.message, error.statusCode, error.details)
      }

      console.error('Unhandled API Error:', error)
      return errorResponse(
        'INTERNAL_ERROR',
        '서버 오류가 발생했습니다',
        500
      )
    }
  }
}

// 사용
export const GET = apiHandler(async (request) => {
  // 에러 throw 시 자동 처리
  throw new NotFoundError('사용자')
})
```

---

## 8. 타입 정의

### 8.1 공통 타입

```typescript
// src/shared/types/api.ts

export interface PaginationParams {
  page?: number
  pageSize?: number
}

export interface PaginationMeta {
  total: number
  page: number
  pageSize: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface SortParams {
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface DateRangeParams {
  dateFrom?: string
  dateTo?: string
}
```

### 8.2 Admin 전용 타입

```typescript
// src/app/api/admin/_types/

// users.ts
export interface GetUsersParams extends PaginationParams, SortParams {
  search?: string
  role?: 'partner' | 'expert' | 'admin'
  status?: 'active' | 'suspended'
}

export interface UpdateUserRolesDto {
  roles: {
    isPartner?: boolean
    isExpert?: boolean
  }
}

export interface SuspendUserDto {
  reason: string
  durationDays?: number
}

// payments.ts
export interface GetPaymentsParams extends PaginationParams, DateRangeParams {
  search?: string
  status?: 'completed' | 'refunded' | 'failed'
}

export interface RefundDto {
  amount?: number  // undefined면 전액
  reason: string
}
```

---

## 9. 구현 우선순위

### Phase 1: 기반 구축

1. 🔲 API 응답 헬퍼 (`api-response.ts`)
2. 🔲 에러 클래스 (`api-error.ts`)
3. 🔲 Admin 인증 미들웨어 개선
4. 🔲 공통 타입 정의

### Phase 2: 핵심 API

5. 🔲 `GET /api/admin/stats`
6. 🔲 `GET /api/admin/users` + 페이지네이션
7. 🔲 `PATCH /api/admin/users/:userId/roles`
8. 🔲 `POST /api/admin/users/:userId/suspend`

### Phase 3: 결제/리뷰

9. 🔲 `GET /api/admin/payments`
10. 🔲 `POST /api/admin/payments/:paymentId/refund`
11. 🔲 `GET /api/admin/reviews`
12. 🔲 `POST /api/admin/reviews/:reviewId/moderate`

---

## 10. 참고 사항

### 10.1 보안 체크리스트

- [ ] 모든 Admin API에 인증 미들웨어 적용
- [ ] Rate limiting 적용
- [ ] 민감 작업 로깅 (환불, 역할 변경 등)
- [ ] Input validation (zod 사용 권장)

### 10.2 성능 고려

- Firestore 복합 인덱스 필요 시 설정
- 대용량 목록은 cursor-based pagination 고려
- 집계 데이터는 캐싱 (Redis 또는 Firestore aggregation)

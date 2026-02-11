# 사용자 역할 시스템 설계

> 리서치 일자: 2026-01-24

---

## 1. 현재 상태 분석

### 1.1 기존 역할 구조

```typescript
// src/app/tarot/_lib/types/db/profile.ts
interface TarotProfile {
  role: UserRole  // 현재: 'user' | 'admin'
  // ...
}
```

**현재 구현된 것:**
- `role` 필드: `'user' | 'admin'` 단일 역할
- Admin 인증: Firebase Auth + Firestore role 확인
- Admin 초대 시스템: `admin_invites` 컬렉션

**부족한 것:**
- Partner/Expert 역할 없음
- 다중 역할 지원 안됨
- 권한 세분화 없음

---

## 2. 역할 정의

### 2.1 역할 유형

| 역할 | 설명 | 예시 |
|------|------|------|
| **default** | 일반 사용자 | 리딩 이용, 컬렉션 |
| **partner** | 콘텐츠 파트너 | 카드팩/스프레드 등록, 판매 |
| **expert** | 전문가 | 타로 리딩, 점성술 상담 제공 |
| **admin** | 관리자 | 시스템 전체 관리 |

### 2.2 역할 조합 가능성

```
default (기본)
  └─ + partner (카드 판매자)
  └─ + expert (전문가)
  └─ + partner + expert (파트너이면서 전문가)

admin (관리자) ← 별도 권한 체계
```

---

## 3. 설계 접근법 비교

### 3.1 Option A: 토글 기반 (Flags)

```typescript
interface UserRoles {
  isPartner: boolean
  isExpert: boolean
  isAdmin: boolean
}
```

**장점:**
- 단순한 구현
- 다중 역할 자연스럽게 지원
- 토글 UI 직관적

**단점:**
- 역할별 세부 정보 저장 어려움
- 역할 추가 시 스키마 변경 필요
- 역할별 메타데이터 관리 복잡

### 3.2 Option B: 역할 배열 (Array)

```typescript
interface TarotProfile {
  roles: ('partner' | 'expert' | 'admin')[]
}
```

**장점:**
- 다중 역할 명확
- Firestore 배열 쿼리 지원 (`array-contains`)
- 확장 용이

**단점:**
- 역할별 상태/메타 저장 어려움
- 배열 관리 복잡성

### 3.3 Option C: 프로필 분리 (추천)

```typescript
// 기본 사용자 정보
interface TarotProfile {
  // 기존 필드들...
  roles: UserRoleType[]  // ['partner', 'expert'] 조합 가능
}

// 역할별 프로필 (별도 컬렉션 또는 서브컬렉션)
interface PartnerProfile {
  userId: string
  status: 'pending' | 'approved' | 'suspended'
  storeName: string
  registeredAt: Date
  verifiedAt: Date | null
  salesCount: number
  rating: number
}

interface ExpertProfile {
  userId: string
  status: 'pending' | 'approved' | 'suspended'
  specialties: ('tarot' | 'astrology' | 'numerology')[]
  certifications: Certification[]
  sessionCount: number
  rating: number
  availability: AvailabilitySchedule
}
```

**장점:**
- 역할별 독립적 데이터 관리
- 승인 워크플로우 지원
- 확장성 우수
- 관심사 분리

**단점:**
- 구현 복잡도 증가
- 다중 쿼리 필요

---

## 4. 권장 설계: Hybrid Approach

### 4.1 데이터 구조

```typescript
// === 기본 프로필 (tarot_profiles) ===
interface TarotProfile {
  // 기존 필드 유지...

  // 역할 관련 (간단한 플래그)
  roles: {
    isPartner: boolean
    isExpert: boolean
    isAdmin: boolean
  }

  // 역할 상태 요약 (캐시)
  partnerStatus?: 'pending' | 'approved' | 'suspended' | null
  expertStatus?: 'pending' | 'approved' | 'suspended' | null

  // 제재 관련
  isSuspended: boolean
  suspendedAt?: Date | null
  suspendedUntil?: Date | null
  suspensionReason?: string | null
}

// === Partner 프로필 (partner_profiles) ===
interface PartnerProfile {
  userId: string

  // 승인 상태
  status: 'pending' | 'approved' | 'suspended' | 'rejected'
  appliedAt: Date
  approvedAt?: Date | null
  approvedBy?: string | null  // admin userId

  // 비즈니스 정보
  businessName: string
  businessType: 'individual' | 'company'
  businessNumber?: string  // 사업자등록번호

  // 통계
  productsCount: number
  salesCount: number
  totalRevenue: number
  rating: number
  reviewCount: number

  // 정산 정보
  bankInfo?: BankInfo

  createdAt: Date
  updatedAt: Date
}

// === Expert 프로필 (expert_profiles) ===
interface ExpertProfile {
  userId: string

  // 승인 상태
  status: 'pending' | 'approved' | 'suspended' | 'rejected'
  appliedAt: Date
  approvedAt?: Date | null
  approvedBy?: string | null

  // 전문 분야
  specialties: ExpertSpecialty[]
  introduction: string
  experience: number  // years

  // 자격/인증
  certifications: {
    type: string
    name: string
    issuedAt: Date
    verifiedAt?: Date | null
  }[]

  // 서비스 설정
  sessionTypes: SessionType[]
  availability: AvailabilitySchedule
  pricePerSession: number

  // 통계
  sessionCount: number
  rating: number
  reviewCount: number
  responseRate: number
  avgResponseTime: number  // minutes

  createdAt: Date
  updatedAt: Date
}

type ExpertSpecialty =
  | 'tarot'
  | 'astrology'
  | 'numerology'
  | 'dream'
  | 'palmistry'
```

### 4.2 Firestore 컬렉션 구조

```
firestore/
├── tarot_profiles/
│   └── {userId}
│       ├── roles: { isPartner, isExpert, isAdmin }
│       ├── partnerStatus: 'approved' | null
│       └── expertStatus: 'pending' | null
│
├── partner_profiles/
│   └── {userId}
│       ├── status: 'approved'
│       ├── businessName: "..."
│       └── ...
│
├── expert_profiles/
│   └── {userId}
│       ├── status: 'approved'
│       ├── specialties: ['tarot', 'astrology']
│       └── ...
│
├── role_applications/  # 역할 신청 이력
│   └── {applicationId}
│       ├── userId: "..."
│       ├── roleType: 'partner' | 'expert'
│       ├── status: 'pending' | 'approved' | 'rejected'
│       └── ...
│
└── user_reviews/  # 사용자 리뷰
    └── {reviewId}
        ├── targetUserId: "..."  # partner 또는 expert
        ├── reviewerId: "..."
        ├── targetRole: 'partner' | 'expert'
        └── ...
```

---

## 5. 권한 매트릭스

### 5.1 기능별 권한

| 기능 | default | partner | expert | admin |
|------|---------|---------|--------|-------|
| 리딩 이용 | ✅ | ✅ | ✅ | ✅ |
| 카드 컬렉션 | ✅ | ✅ | ✅ | ✅ |
| 리뷰 작성 | ✅ | ✅ | ✅ | ✅ |
| 콘텐츠 등록 | ❌ | ✅ | ❌ | ✅ |
| 콘텐츠 판매 | ❌ | ✅ | ❌ | ✅ |
| 상담 제공 | ❌ | ❌ | ✅ | ✅ |
| 전문가 프로필 | ❌ | ❌ | ✅ | ✅ |
| 사용자 관리 | ❌ | ❌ | ❌ | ✅ |
| 콘텐츠 승인 | ❌ | ❌ | ❌ | ✅ |
| 결제 관리 | ❌ | ❌ | ❌ | ✅ |
| 리뷰 제재 | ❌ | ❌ | ❌ | ✅ |

### 5.2 Admin 세부 권한 (Optional)

```typescript
type AdminPermission =
  | 'users.view'
  | 'users.edit'
  | 'users.suspend'
  | 'payments.view'
  | 'payments.refund'
  | 'content.approve'
  | 'content.remove'
  | 'reviews.moderate'
  | 'system.settings'

interface AdminProfile {
  userId: string
  permissions: AdminPermission[]  // 또는 'all' for super admin
  invitedBy: string
  invitedAt: Date
}
```

---

## 6. 리뷰 시스템 설계

### 6.1 현재 상태

**기존 구현 (arcana_comments):**
```typescript
interface ArcanaComment {
  userRole: 'user' | 'admin'
  reportCount: number
  isHidden: boolean
  isDeleted: boolean
}
```

- 콘텐츠(카드/스프레드)에 대한 댓글
- 신고 카운트 기반 자동 숨김 (5회)
- 소프트 삭제 지원

### 6.2 추가 필요: 사용자 리뷰

```typescript
// === Partner/Expert 리뷰 ===
interface UserReview {
  id: string

  // 대상
  targetUserId: string
  targetRole: 'partner' | 'expert'

  // 작성자
  reviewerId: string
  reviewerDisplayName: string

  // 리뷰 내용
  rating: number  // 1-5
  content: string
  categories?: {
    accuracy?: number      // 정확도 (expert)
    communication?: number // 소통
    value?: number         // 가성비
    quality?: number       // 품질 (partner)
  }

  // 관련 거래/세션
  orderId?: string      // partner 상품 구매
  sessionId?: string    // expert 상담 세션

  // 모더레이션
  status: 'visible' | 'hidden' | 'deleted'
  reportCount: number
  reports: ReviewReport[]

  // 관리자 처리
  moderatedBy?: string
  moderatedAt?: Date
  moderationReason?: string

  // 타임스탬프
  createdAt: Date
  updatedAt: Date
}

interface ReviewReport {
  reporterId: string
  reason: 'spam' | 'abuse' | 'inappropriate' | 'fake' | 'other'
  description?: string
  reportedAt: Date
}
```

### 6.3 리뷰 모더레이션 워크플로우

```mermaid
flowchart TD
    subgraph USER["사용자 액션"]
        WRITE[리뷰 작성]
        REPORT[신고]
    end

    subgraph AUTO["자동 처리"]
        CHECK{신고 5회 이상?}
        HIDE[자동 숨김]
    end

    subgraph ADMIN["관리자 액션"]
        REVIEW[리뷰 검토]
        APPROVE[승인/복원]
        DELETE[삭제]
        WARN[작성자 경고]
        SUSPEND[작성자 정지]
    end

    WRITE --> VISIBLE[노출 중]
    VISIBLE --> REPORT
    REPORT --> CHECK
    CHECK -->|Yes| HIDE
    CHECK -->|No| VISIBLE
    HIDE --> REVIEW
    REVIEW --> APPROVE
    REVIEW --> DELETE
    DELETE --> WARN
    WARN --> SUSPEND
```

---

## 7. Firebase Custom Claims vs Firestore

### 7.1 비교

| 방식 | 장점 | 단점 |
|------|------|------|
| **Custom Claims** | 토큰에 포함, 빠름 | 1KB 제한, 갱신 필요 |
| **Firestore** | 유연함, 큰 데이터 | 매번 쿼리 필요 |

### 7.2 권장: 하이브리드

```typescript
// Custom Claims (간단한 플래그만)
{
  isPartner: true,
  isExpert: true,
  isAdmin: false
}

// Firestore (상세 정보)
// partner_profiles, expert_profiles에 저장
```

**장점:**
- Security Rules에서 빠른 권한 체크
- 상세 정보는 필요할 때만 로드
- 비용 효율적

### 7.3 Custom Claims 설정 (Admin SDK)

```typescript
// 역할 부여 시
await admin.auth().setCustomUserClaims(userId, {
  isPartner: true,
  isExpert: false,
  isAdmin: false
})

// Security Rules에서 사용
match /partner_profiles/{userId} {
  allow read: if request.auth.uid == userId
              || request.auth.token.isAdmin == true
  allow write: if request.auth.token.isAdmin == true
}
```

---

## 8. 구현 우선순위

### Phase 1: 기본 구조

1. ✅ `tarot_profiles.roles` 필드 확장
2. 🔲 `partner_profiles`, `expert_profiles` 컬렉션 생성
3. 🔲 역할 신청/승인 API
4. 🔲 Custom Claims 연동

### Phase 2: Admin UI

5. 🔲 역할 신청 목록 페이지
6. 🔲 사용자 역할 관리 UI (토글)
7. 🔲 승인/거절 워크플로우

### Phase 3: 리뷰 시스템

8. 🔲 `user_reviews` 컬렉션
9. 🔲 리뷰 목록/신고 관리 UI
10. 🔲 자동 숨김 로직 개선

---

## 9. 참고 자료

- [Firebase Firestore RBAC](https://firebase.google.com/docs/firestore/solutions/role-based-access)
- [Firebase Custom Claims](https://www.freecodecamp.org/news/firebase-rbac-custom-claims-rules/)
- [Multi-role User System Design](https://dev.to/kolardev/designing-a-user-model-for-multiple-roles-without-losing-your-mind-4boh)
- [User Roles and Permissions Best Practices](https://www.forestadmin.com/blog/user-roles-and-permissions-in-software-development)

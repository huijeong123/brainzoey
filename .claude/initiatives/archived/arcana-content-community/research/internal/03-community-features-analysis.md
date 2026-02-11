# 커뮤니티/댓글/피드 기존 구현 분석

**분석일**: 2026-01-24

## 현재 구현 상태 요약

| 기능 | 상태 | 비고 |
|------|------|------|
| 댓글 시스템 | ❌ 없음 | 전혀 구현 없음 |
| 공개 피드 | ❌ 없음 | 없음 |
| 리딩 공유 | ✅ 구현됨 | 개인 링크 공유만 |
| 사용자 역할 | ⚠️ 기본 | user/admin만 |
| 초대 시스템 | ✅ 구현됨 | 관리자 초대 코드 |

---

## 1. Firestore 컬렉션 현황

```typescript
export const COLLECTION_NAMES = {
  PROFILES: 'tarot_profiles',
  SESSIONS: 'tarot_sessions',
  LUNA_TRANSACTIONS: 'luna_transactions',
  REFLECTIONS: 'tarot_reflections',
  SHARES: 'tarot_shares',        // 리딩 공유
  PAYMENTS: 'payments',
  REFUNDS: 'refunds',
  PROMPTS: 'prompts',
  ADMIN_INVITES: 'admin_invites',
}
```

**없는 컬렉션**: comments, posts, feed, reactions

---

## 2. 리딩 공유 시스템 (기존 구현)

### TarotShare 엔티티
```typescript
interface TarotShare {
  id: string
  shareId: string              // 10자리 generateId()
  sessionId: string            // 연결된 세션
  userId: string               // 공유한 사용자
  includeQuestion: boolean     // 질문 포함 여부
  includeInterpretation: boolean
  includeMemo: boolean
  viewCount: number
  isActive: boolean
  createdAt: Date
  expiresAt: Date | null
}
```

### API 엔드포인트
- `POST /api/tarot/share` - 공유 생성 (인증 필수)
- `GET /api/tarot/shared/[shareId]` - 공유 조회 (공개)

### 특징
- 소유권 검증
- 기존 공유 재사용
- 조회수 자동 증가
- 만료 시간 지원

---

## 3. 역할/권한 시스템

### 현재 구조
```typescript
type UserRole = 'user' | 'admin'

interface TarotProfile {
  role: UserRole
  // ...
}
```

### 관리자 초대
```typescript
interface AdminInvite {
  code: string           // 6자리
  email: string | null   // 특정 이메일 제한 가능
  status: InviteStatus   // pending | accepted | expired | revoked
  invitedBy: string
  expiresAt: Date
}
```

---

## 4. 커뮤니티 구축 시 필요한 작업

### 컬렉션 추가 필요
1. `arcana_comments` - 댓글
2. `arcana_posts` (선택) - 게시글
3. `arcana_reactions` (선택) - 좋아요/반응

### 역할 확장 필요
- `tarot_reader` - 타로 리더 (전문가)
- `moderator` - 모더레이터

### 기능 구현 필요
- 댓글 CRUD + 실시간 업데이트
- 피드 조회 로직
- 신고/차단 시스템

---

## 5. 활용 가능한 기존 코드

### Repository 패턴
```
_lib/repositories/firestore/
├── base.repository.ts     # 공통 CRUD
├── share.repository.ts    # 참고할 구현
└── profile.repository.ts  # 사용자 조회
```

### Service 패턴
```
_lib/services/
├── share.service.ts       # 비즈니스 로직
└── session.service.ts     # 소유권 검증
```

### 인증 활용
```typescript
// API에서 인증 확인
const session = await auth()
if (!session?.user) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}
```

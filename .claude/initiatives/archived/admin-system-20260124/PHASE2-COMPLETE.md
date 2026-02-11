# Phase 2 보완 완료 보고

## 완료된 작업

### 1. Feature Slice 구조 개선 ✅

**타입 정의** (`src/features/admin/types/`)
- `PartnerProfile`, `ExpertProfile` 타입 정의
- Create/Update DTO 타입 정의
- Feature 내부로 응집성 확보

**Repository 구현** (`src/features/admin/repositories/`)
- `PartnerProfileRepository` - partner_profiles 컬렉션 관리
- `ExpertProfileRepository` - expert_profiles 컬렉션 관리
- BaseRepository 확장으로 일관된 패턴 유지

### 2. AdminUserService 확장 ✅

**추가된 메서드:**
- `getPartnerProfile()` - Partner 프로필 조회
- `createPartnerProfile()` - Partner 프로필 생성
- `updatePartnerProfile()` - Partner 프로필 업데이트
- `deletePartnerProfile()` - Partner 프로필 삭제
- `getExpertProfile()` - Expert 프로필 조회
- `createExpertProfile()` - Expert 프로필 생성
- `updateExpertProfile()` - Expert 프로필 업데이트
- `deleteExpertProfile()` - Expert 프로필 삭제
- `getUserWithProfiles()` - 사용자 + 역할 프로필 통합 조회

**동기화 로직:**
- 프로필 생성/업데이트 시 `tarot_profiles` 자동 동기화
- `roles` 플래그 및 `partnerStatus`/`expertStatus` 업데이트

### 3. API 엔드포인트 추가 ✅

**새 엔드포인트:**
- `GET /api/admin/users/[userId]/partner-profile` - Partner 프로필 조회
- `PATCH /api/admin/users/[userId]/partner-profile` - Partner 프로필 업데이트
- `GET /api/admin/users/[userId]/expert-profile` - Expert 프로필 조회
- `PATCH /api/admin/users/[userId]/expert-profile` - Expert 프로필 업데이트

## Feature Slice 원칙 준수

### ✅ 잘 지켜진 부분
1. **타입 응집성**: Admin 관련 타입이 `features/admin/types/`에 모여있음
2. **Repository 응집성**: Admin Repository가 `features/admin/repositories/`에 모여있음
3. **의존성 방향**: Feature → Shared (올바른 방향)

### ⚠️ 개선 여지 (선택적)
1. **서비스 위치**: 현재 `app/api/admin/_lib/services/`에 있음
   - 향후 `features/admin/services/`로 이동 가능
   - 하지만 Next.js App Router 구조상 API 라우트는 `app/api/`에 유지 필요
   - 라우트는 얇은 레이어로 유지하고 로직은 feature에서 import하는 패턴 권장

2. **타입 재사용**: `UserRoles`, `RoleStatus`는 여전히 `tarot/_lib/types/db/`에 있음
   - Admin 전용이면 `features/admin/types/`로 이동 고려
   - 공통 타입이면 `shared/types/`로 이동 고려

## 다음 단계

### Phase 3: 리뷰/신고 관리
- `user_reviews` 컬렉션 구조 설계
- 리뷰 목록/신고 관리 API + UI
- 모더레이션 워크플로우

### Phase 4: 대시보드 고도화
- 통계 API 연동 (차트)
- 실시간 데이터 (선택)

## 참고
- [Architecture 개선 제안](./ARCHITECTURE.md)
- [사용자 역할 시스템 설계](./research/user-role-system.md)

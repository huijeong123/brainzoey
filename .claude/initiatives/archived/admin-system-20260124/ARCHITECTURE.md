# Admin System Architecture - Feature Slice 개선 제안

## 현재 구조 분석

### 현재 상태
```
src/
├── features/admin/              # 인증 컴포넌트만
│   ├── components/
│   │   ├── admin-auth-check.tsx
│   │   └── admin-login-form.tsx
│   └── index.ts
│
├── app/api/admin/               # API 라우트
│   ├── _lib/
│   │   ├── services/            # ❌ feature 밖
│   │   │   ├── admin-user.service.ts
│   │   │   └── custom-claims.service.ts
│   │   └── auth-middleware.ts
│   └── users/route.ts
│
└── app/(admin)/admin/           # 페이지 (route group으로 맥락 분리)
    ├── layout.tsx               # 통합 레이아웃
    ├── users/
    └── _components/
```

### Feature Slice 원칙 위반
1. **서비스 로직이 feature 밖**: `app/api/admin/_lib/services/`
2. **타입이 도메인 혼재**: `tarot/_lib/types/db/`에 admin 타입

## 권장 구조 (Feature Slice)

```
src/features/admin/
├── components/              # ✅ 이미 있음
│   ├── admin-auth-check.tsx
│   └── admin-login-form.tsx
│
├── services/                 # 🔄 이동 필요
│   ├── admin-user.service.ts
│   ├── custom-claims.service.ts
│   └── index.ts
│
├── types/                     # 🔄 생성 필요
│   ├── profile.ts            # PartnerProfile, ExpertProfile
│   ├── roles.ts              # UserRoles, RoleStatus
│   └── index.ts
│
├── repositories/              # 🔄 생성 필요 (Phase 2)
│   ├── partner-profile.repository.ts
│   ├── expert-profile.repository.ts
│   └── index.ts
│
└── index.ts                   # Public exports
```

## 마이그레이션 전략

### Phase 1: 타입 이동 (즉시 가능)
- `tarot/_lib/types/db/`의 admin 관련 타입 → `features/admin/types/`
- 기존 import 경로는 re-export로 유지 (하위 호환)

### Phase 2: 서비스 이동 (점진적)
- `app/api/admin/_lib/services/` → `features/admin/services/`
- API 라우트는 feature에서 import

### Phase 3: Repository 추가 (현재 작업)
- `features/admin/repositories/` 생성
- partner_profiles, expert_profiles Repository 구현

## Next.js App Router 제약

**API 라우트는 `app/api/`에 유지해야 함** (Next.js 제약)
- 하지만 로직은 feature에서 import
- 라우트는 얇은 레이어로 유지

```typescript
// app/api/admin/users/route.ts
import { getAdminUserService } from '@/features/admin/services'

export async function GET(request: NextRequest) {
  const service = getAdminUserService()
  // ...
}
```

## 현재 작업 (Phase 2 보완) 적용

partner_profiles/expert_profiles 구현 시:
1. **타입**: `features/admin/types/profile.ts`에 정의
2. **Repository**: `features/admin/repositories/`에 구현
3. **Service**: `features/admin/services/`에 메서드 추가

이렇게 하면 feature slice 원칙을 지키면서 확장 가능합니다.

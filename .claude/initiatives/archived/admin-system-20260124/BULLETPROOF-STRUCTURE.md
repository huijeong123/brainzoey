# Admin Feature - Bulletproof Architecture 구조

> **참고**: 이 문서는 Admin Feature의 Bulletproof 구조를 설명합니다.
> 다른 feature 개발 시 [Bulletproof Architecture Rule](../../../../.cursor/rules/features/bulletproof.mdc)을 참고하세요.

## 최종 구조

```
src/features/admin/
├── components/              # UI 컴포넌트
│   ├── admin-auth-check.tsx
│   ├── admin-login-form.tsx
│   └── index.ts
│
├── services/               # 비즈니스 로직 (서버 사이드)
│   ├── admin-user.service.ts
│   ├── custom-claims.service.ts
│   └── index.ts
│
├── repositories/           # 데이터 접근 계층
│   ├── partner-profile.repository.ts
│   ├── expert-profile.repository.ts
│   └── index.ts
│
├── types/                  # 타입 정의
│   ├── profile.ts
│   └── index.ts
│
└── index.ts                # Public API (Feature exports)
```

## Bulletproof 원칙 적용

### ✅ 적용된 부분
1. **Feature 응집성**: Admin 관련 모든 코드가 `features/admin/`에 모여있음
2. **레이어 분리**: 
   - `services/` - 비즈니스 로직
   - `repositories/` - 데이터 접근
   - `types/` - 타입 정의
   - `components/` - UI 컴포넌트
3. **Public API**: `index.ts`를 통한 명확한 export

### 선택적 확장 가능 영역
- `api/` - API 호출부 (현재는 API 라우트가 직접 호출)
- `hooks/` - React hooks (클라이언트 사이드 로직)
- `lib/` - 유틸리티 함수

## API 라우트와의 관계

```
app/api/admin/              # Next.js App Router 제약
├── _lib/
│   ├── auth-middleware.ts  # 인증 미들웨어 (공통)
│   └── services/           # Re-export (하위 호환)
│       └── index.ts        # → @/features/admin/services
│
└── users/route.ts          # 얇은 레이어 (feature 서비스 호출)
    └── import { getAdminUserService } from '@/features/admin/services'
```

**원칙**: API 라우트는 얇은 레이어로 유지하고, 실제 로직은 feature에서 import

## 의존성 방향

```
features/admin/
  ├── services/ → repositories/ → (Firestore)
  ├── services/ → types/
  └── components/ → (shared components)

app/api/admin/
  └── route.ts → features/admin/services/
```

**원칙**: Feature → Shared (올바른 방향)

## 마이그레이션 완료

- ✅ 서비스 로직: `app/api/admin/_lib/services/` → `features/admin/services/`
- ✅ 타입: `features/admin/types/` (이미 완료)
- ✅ Repository: `features/admin/repositories/` (이미 완료)
- ✅ API 라우트: feature 서비스 직접 import
- ✅ 하위 호환: `app/api/admin/_lib/services/index.ts`에서 re-export

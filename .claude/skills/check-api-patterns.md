---
description: Check API Patterns
user_invocable: true
---

# Check API Patterns

API 라우트와 관련 코드에서 일반적인 문제 패턴을 검사합니다.

## Instructions

다음 검사들을 순차적으로 실행하고 결과를 요약해주세요:

### 1. React Query refetchOnWindowFocus 설정 확인
```bash
grep -rn "refetchOnWindowFocus" src/app/tarot --include="*.ts" --include="*.tsx"
```
- 모든 훅에서 `refetchOnWindowFocus: false` 설정이 있어야 함

### 2. useSession 직접 사용 확인
```bash
grep -rn "useSession" src/app/tarot --include="*.tsx" | grep -v "use-session-sync" | grep -v "auth-layout-wrapper"
```
- Tarot 컴포넌트에서 useSession 직접 사용은 금지 (useTarotAuth 사용 권장)
- use-session-sync.ts와 auth-layout-wrapper.tsx는 예외

### 3. staleTime 일관성 확인
```bash
grep -rn "staleTime" src/app/tarot --include="*.ts" --include="*.tsx"
```
- 모든 staleTime이 5분(5 * 60 * 1000 = 300000)으로 통일되어야 함

### 4. API 에러 핸들링 확인
```bash
find src/app/api -name "route.ts" -exec sh -c 'grep -L "try {" "$1" 2>/dev/null' _ {} \;
```
- 모든 API 라우트에 try-catch가 있어야 함

### 5. useEffect 빈 dependency array 확인
```bash
grep -rn "useEffect.*,.*\[\])" src/app/tarot --include="*.tsx" | head -20
```
- 빈 dependency array가 의도적인지 확인 필요

## 결과 형식

각 검사 결과를 다음 형식으로 요약:

| 검사 항목 | 상태 | 이슈 |
|----------|------|------|
| refetchOnWindowFocus | ✅/⚠️ | 없음/이슈 내용 |
| useSession 사용 | ✅/⚠️ | 없음/이슈 내용 |
| staleTime 일관성 | ✅/⚠️ | 없음/이슈 내용 |
| API 에러 핸들링 | ✅/⚠️ | 없음/이슈 내용 |
| useEffect deps | ✅/⚠️ | 없음/이슈 내용 |

이슈가 발견되면 해결 방안도 함께 제시합니다.

# Check API Patterns

API 라우트와 관련 코드에서 일반적인 문제 패턴을 검사합니다.

## 검사 항목

### 1. React Query 설정
다음 파일들에서 refetchOnWindowFocus 설정을 확인합니다:
- `src/app/tarot/_lib/hooks/use-*.ts`
- `src/app/tarot/_components/auth/auth-layout-wrapper.tsx`

```bash
# refetchOnWindowFocus 설정 확인
grep -r "refetchOnWindowFocus" src/app/tarot --include="*.ts" --include="*.tsx"
```

### 2. useEffect Dependency Array
무한 루프를 유발할 수 있는 잘못된 dependency array를 검사합니다:
- 빈 배열이어야 하는데 값이 들어있는 경우
- 필요한 의존성이 누락된 경우

```bash
# useEffect 사용 패턴 확인
grep -rn "useEffect.*\[\]" src/app/tarot --include="*.tsx" | head -20
```

### 3. 인증 훅 사용
Tarot 영역에서 useSession 직접 사용 여부를 확인합니다 (useTarotAuth 사용 권장):

```bash
# useSession 직접 사용 확인 (use-session-sync.ts 제외)
grep -rn "useSession" src/app/tarot --include="*.tsx" | grep -v "use-session-sync"
```

### 4. API 에러 핸들링
API 라우트에서 적절한 에러 핸들링이 있는지 확인합니다:

```bash
# try-catch 없는 API 라우트 확인
find src/app/api -name "route.ts" -exec grep -L "try {" {} \;
```

### 5. staleTime 일관성
React Query의 staleTime 설정이 일관적인지 확인합니다:

```bash
# staleTime 설정 확인
grep -rn "staleTime" src/app/tarot --include="*.ts" --include="*.tsx"
```

## 실행 방법

Claude Code에서 `/check-api-patterns` 명령을 실행하면 위 검사들이 자동으로 수행됩니다.

## 기대 결과

- refetchOnWindowFocus: 모든 훅에서 `false` 설정
- useSession: Tarot 컴포넌트에서 직접 사용 없음 (use-session-sync.ts 제외)
- staleTime: 5분(5 * 60 * 1000)으로 통일
- API 라우트: 모든 핸들러에 try-catch 존재

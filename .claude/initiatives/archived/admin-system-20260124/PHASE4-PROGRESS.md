# Phase 4 진행 상황: 대시보드 고도화

## 완료된 작업

### 1. 데이터 수집 인프라 ✅
- **AI API 로깅 타입 정의** (`features/admin/types/analytics.ts`)
  - `AIApiLog`, `AIApiLogCreate` 타입
  - 통계 관련 타입들 (`UserStats`, `TokenUsageStats`, `CostStats` 등)

- **AI API 로깅 Repository** (`features/admin/repositories/ai-api-log.repository.ts`)
  - `ai_api_logs` 컬렉션 관리
  - 기간별, 유저별, 모델별 집계 메서드

- **로깅 유틸리티** (`features/admin/utils/ai-logging.ts`)
  - `logAIApiCall`, `logAIResponse` 헬퍼 함수
  - 비용 계산 자동 포함

### 2. 비용 계산 시스템 ✅
- **모델 가격표** (`features/admin/config/model-pricing.ts`)
  - Gemini, Anthropic, OpenAI 모델 가격 정보
  - `calculateAICost` 함수
  - USD → KRW 변환 함수

### 3. 통계 서비스 ✅
- **AdminAnalyticsService** (`features/admin/services/admin-analytics.service.ts`)
  - `getUserStats`: 유저 통계 (전체/신규/결제 비율)
  - `getUserGrowthTrend`: 유저 증가 추이
  - `getTokenUsageStats`: 토큰 사용량 통계
  - `getCostStats`: 비용 통계
  - `getPerUserStats`: 유저당 평균 통계

### 4. API 엔드포인트 ✅
- `GET /api/admin/analytics/users` - 유저 통계
- `GET /api/admin/analytics/users/trend` - 유저 증가 추이
- `GET /api/admin/analytics/tokens` - 토큰 사용량
- `GET /api/admin/analytics/costs` - 비용 통계
- `GET /api/admin/analytics/per-user` - 유저당 통계

### 5. UI 컴포넌트 ✅
- **차트 컴포넌트** (`src/app/(admin)/admin/_components/charts/`)
  - `LineChart`: 유저 증가 추이
  - `BarChart`: 모델별 토큰 사용량

- **대시보드 페이지 업데이트** (`src/app/(admin)/admin/page.tsx`)
  - 유저 통계 카드 (전체/신규/결제 비율/활성)
  - 비용 통계 카드 (총 비용/토큰 사용량/모델 수)
  - 유저 증가 추이 차트
  - 모델별 토큰 사용량 차트
  - 모델별 비용 테이블
  - 기간 선택 (일별/주별/월별)

## 남은 작업

### 1. Recharts 설치
```bash
npm install recharts
```
- 차트 컴포넌트가 동작하려면 필요
- 현재 코드는 작성 완료, 라이브러리만 설치하면 됨

### 2. AI API 로깅 실제 적용
**현재 상태**: 로깅 구조는 완성되었으나, 실제 AI API 엔드포인트에 적용은 아직 안 됨

**이유**:
- `interpretation`: Gemini SDK 직접 사용 → usage 정보 추출 어려움
- `follow-up`: Anthropic 스트리밍 → usage 정보 추출 복잡
- `refine-question`: Gemini SDK 직접 사용 → usage 정보 추출 어려움

**개선 방안**:
1. AI Provider 래퍼 생성하여 모든 호출을 감싸기
2. 각 엔드포인트에서 usage 정보 추출 로직 추가
3. Gemini SDK 업데이트하여 usage 정보 지원 확인

### 3. 결제 유저 비율 계산
**현재**: 임시값 (0) 사용
**필요**: Payment Repository 구현 후 연동

### 4. 활성 유저 계산
**현재**: 임시값 (0) 사용
**필요**: 세션 또는 활동 로그 기반 계산 로직 추가

## Bulletproof Architecture 준수

### ✅ Feature 응집성
- 타입: `features/admin/types/analytics.ts`
- Repository: `features/admin/repositories/ai-api-log.repository.ts`
- Service: `features/admin/services/admin-analytics.service.ts`
- Config: `features/admin/config/model-pricing.ts`
- Utils: `features/admin/utils/ai-logging.ts`

### ✅ 레이어 분리
- Repository: 데이터 접근만
- Service: 비즈니스 로직
- API: 얇은 레이어 (feature 서비스 호출)
- UI: 컴포넌트

## 다음 단계

1. **Recharts 설치**: `npm install recharts`
2. **AI 로깅 적용**: 각 AI API 엔드포인트에 로깅 추가
3. **Payment Repository 연동**: 결제 유저 비율 계산
4. **활성 유저 계산**: 세션 기반 로직 추가

## 참고
- [Dashboard Analytics Research](./research/dashboard-analytics.md)
- [Dashboard Analytics Solution](./research/dashboard-analytics-solution.md)
- [Bulletproof Architecture Rule](../../../../.cursor/rules/features/bulletproof.mdc)

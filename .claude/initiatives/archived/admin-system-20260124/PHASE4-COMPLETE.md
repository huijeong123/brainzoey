# Phase 4 완료 보고: 대시보드 고도화 + AI 로깅 + 비용 계산

## 완료된 작업

### 1. AI 공통 로깅 시스템 ✅

#### 1.1 LoggingAIProvider 래퍼
- **위치**: `src/shared/libs/ai/providers/logging.provider.ts`
- **기능**: 모든 AI Provider를 감싸서 자동 로깅
- **장점**: 새로운 AI 엔드포인트 추가 시 자동으로 로깅됨

#### 1.2 AIServiceFactory 수정
- **위치**: `src/shared/libs/ai/factory.ts`
- **변경**: `getProvider()` 메서드가 자동으로 LoggingAIProvider로 래핑
- **사용법**: `AIServiceFactory.getProvider('gemini', { userId, sessionId, endpoint: 'interpretation' })`

#### 1.3 로깅 유틸리티
- **위치**: `src/features/admin/utils/ai-logging.ts`
- **기능**: `logAIResponse()` 헬퍼 함수
- **자동 계산**: 비용 계산 포함

### 2. PostHog vs Firestore 전략 ✅

#### 2.1 역할 분담
- **PostHog**: 사용자 행동 분석 (클라이언트 이벤트)
  - 가입, 결제, 스프레드 활용, 페이지뷰
- **Firestore**: 비즈니스 메트릭 (서버 사이드 로깅)
  - AI 비용, 결제 수수료, 유저 통계, 리뷰/신고

#### 2.2 이중 로깅
- 클라이언트: PostHog 이벤트 (이미 구현됨)
- 서버: Firestore 로깅 (새로 추가)

### 3. 비용 계산 시스템 ✅

#### 3.1 모델 가격표
- **위치**: `src/features/admin/config/model-pricing.ts`
- **내용**: Gemini, Anthropic, OpenAI 모델 가격
- **함수**: `calculateAICost()`, `usdToKrw()`

#### 3.2 결제 수수료 설정
- **위치**: `src/features/admin/config/payment-fees.ts`
- **내용**: 토스페이, 토스, Polar 수수료율
- **함수**: `calculatePaymentFee()`, `calculateNetRevenue()`

#### 3.3 비용 계산 서비스
- **위치**: `src/features/admin/services/cost-calculation.service.ts`
- **기능**:
  - AI 비용 계산
  - 결제 수수료 계산
  - 비용 구성 분석
  - 수익성 분석
  - 손익분기점 계산

### 4. Payment 시스템 개선 ✅

#### 4.1 Payment 타입 확장
- `fee`: 결제 수수료 (원)
- `netAmount`: 실제 수익 (원, amount - fee)

#### 4.2 Payment 서비스 수정
- 결제 생성 시 수수료 자동 계산
- `netAmount` 자동 설정

#### 4.3 Payment Repository 확장
- `findByStatus()`: 상태별 결제 조회
- `findPayingUserIds()`: 결제 완료된 유저 ID 목록

### 5. 통계 서비스 개선 ✅

#### 5.1 AdminAnalyticsService
- 결제 유저 수 계산 (Payment Repository 연동)
- 유저 통계, 증가 추이, 토큰 사용량, 비용 통계

#### 5.2 API 엔드포인트
- `GET /api/admin/analytics/users` - 유저 통계
- `GET /api/admin/analytics/users/trend` - 유저 증가 추이
- `GET /api/admin/analytics/tokens` - 토큰 사용량
- `GET /api/admin/analytics/costs` - 비용 통계
- `GET /api/admin/analytics/per-user` - 유저당 통계
- `GET /api/admin/analytics/profitability` - 수익성 분석

### 6. 대시보드 UI ✅

#### 6.1 차트 컴포넌트
- `LineChart`: 유저 증가 추이
- `BarChart`: 모델별 토큰 사용량

#### 6.2 대시보드 페이지
- 유저 통계 카드 (전체/신규/결제 비율/활성)
- 비용 통계 카드 (총 비용/토큰 사용량/모델 수)
- 유저 증가 추이 차트
- 모델별 토큰 사용량 차트
- 모델별 비용 테이블
- 기간 선택 (일별/주별/월별)

## 리서치 문서

1. **ai-logging-architecture.md** - AI 로깅 아키텍처 설계
2. **posthog-vs-firestore-strategy.md** - 데이터 분담 전략
3. **cost-calculation-formula.md** - 비용 계산 공식
4. **ai-logging-implementation-guide.md** - 구현 가이드
5. **implementation-plan.md** - 구현 계획
6. **SUMMARY.md** - 전체 요약

## 남은 작업

### 1. Recharts 설치 (필수)
```bash
npm install recharts
```

### 2. AI 엔드포인트 로깅 적용 (선택)
현재 구조는 완성되었으나, 실제 로깅은 각 엔드포인트에서 usage 정보 추출 가능해지면 추가:

- **interpretation**: Gemini SDK → usage 추출 후 로깅
- **follow-up**: Anthropic 스트리밍 → usage 추출 후 로깅
- **refine-question**: Gemini SDK → usage 추출 후 로깅

**또는** AIServiceFactory로 전환 (장기)

### 3. 활성 유저 계산 (선택)
- 세션 기반 계산 로직 추가
- 현재는 임시값 (0) 사용

## 비용 계산 공식

### AI 비용
```
AI_COST = (PROMPT_TOKENS / 1M) * MODEL_INPUT_PRICE 
        + (COMPLETION_TOKENS / 1M) * MODEL_OUTPUT_PRICE
```

### 결제 수수료
```
PAYMENT_FEE = PAYMENT_AMOUNT * FEE_RATE
NET_REVENUE = PAYMENT_AMOUNT - PAYMENT_FEE
```

### 총 비용
```
TOTAL_COST = AI_COST + PAYMENT_FEE + INFRASTRUCTURE_COST + OTHER_COSTS
```

### 순이익
```
NET_PROFIT = NET_REVENUE - TOTAL_COST
MARGIN_RATE = (NET_PROFIT / NET_REVENUE) * 100
```

## Bulletproof Architecture 준수

### ✅ Feature 응집성
- 타입: `features/admin/types/`
- Repository: `features/admin/repositories/`
- Service: `features/admin/services/`
- Config: `features/admin/config/`
- Utils: `features/admin/utils/`

### ✅ 레이어 분리
- Repository: 데이터 접근만
- Service: 비즈니스 로직
- API: 얇은 레이어
- UI: 컴포넌트

## 다음 단계

1. **Recharts 설치**: `npm install recharts`
2. **AI 로깅 적용**: 각 엔드포인트에 로깅 추가 또는 AIServiceFactory 전환
3. **활성 유저 계산**: 세션 기반 로직 추가
4. **비용 분석 대시보드 확장**: 수익성 차트, 손익분기점 표시

## 참고
- [AI Logging Architecture](./research/ai-logging-architecture.md)
- [PostHog vs Firestore Strategy](./research/posthog-vs-firestore-strategy.md)
- [Cost Calculation Formula](./research/cost-calculation-formula.md)
- [Implementation Guide](./research/ai-logging-implementation-guide.md)
- [Summary](./research/SUMMARY.md)

# 비용 계산 공식 설계

## 목표

Admin 대시보드에서 정확한 비용 분석 및 이익 계산을 위한 공식 설계

## 비용 구성 요소

### 1. AI 비용 (Variable Cost)

#### 1.1 모델별 가격
```typescript
// USD per 1M tokens
MODEL_PRICING = {
  'gemini-2.0-flash-exp': {
    input: 0.075,
    output: 0.30,
  },
  'claude-sonnet-4-20250514': {
    input: 3.00,
    output: 15.00,
  },
  // ... 기타 모델
}
```

#### 1.2 AI 비용 계산
```typescript
AI_COST_PER_CALL = (PROMPT_TOKENS / 1_000_000) * MODEL_INPUT_PRICE
                 + (COMPLETION_TOKENS / 1_000_000) * MODEL_OUTPUT_PRICE

TOTAL_AI_COST = SUM(AI_COST_PER_CALL)
```

### 2. 결제 수수료 (Variable Cost)

#### 2.1 결제 수단별 수수료율

**토스페이 (TossPay)**:
- 수수료율: 3.3% (일반)
- 고정 수수료: 없음
- 최소 수수료: 없음

**토스 (Toss)**:
- 수수료율: 3.3%
- 고정 수수료: 없음

**Polar**:
- 수수료율: 2.9%
- 고정 수수료: 없음

**앱인토스 (Toss App)**:
- 수수료율: 3.3%
- 고정 수수료: 없음

#### 2.2 결제 수수료 계산 공식
```typescript
PAYMENT_FEE = PAYMENT_AMOUNT * FEE_RATE + FIXED_FEE

// 예시
// 결제 금액: 10,000원
// 수수료율: 3.3%
// 수수료: 10,000 * 0.033 = 330원
// 실제 수익: 10,000 - 330 = 9,670원
```

#### 2.3 환불 시 수수료 처리
```typescript
// 환불 시 수수료는 환불되지 않음 (일반적)
REFUND_AMOUNT = ORIGINAL_PAYMENT_AMOUNT
// 수수료는 이미 발생했으므로 비용으로 처리
```

### 3. 인프라 비용 (Fixed + Variable Cost)

#### 3.1 Firebase 비용
- Firestore: 읽기/쓰기/저장 용량
- Storage: 파일 저장 용량
- Functions: 실행 시간
- Auth: MAU (Monthly Active Users)

#### 3.2 Vercel 비용
- Bandwidth: 트래픽
- Function Execution: 실행 시간
- Edge Network: CDN 사용량

#### 3.3 기타 인프라
- 도메인
- SSL 인증서
- 모니터링 도구 (PostHog 등)

### 4. 기타 비용

- 마케팅 비용
- 운영 인력 비용
- 법무/회계 비용

## 이익 계산 공식

### 1. 총 수익 (Revenue)
```typescript
GROSS_REVENUE = SUM(PAYMENT_AMOUNT) // 총 결제 금액

NET_REVENUE = GROSS_REVENUE - SUM(PAYMENT_FEE) // 결제 수수료 제외
```

### 2. 총 비용 (Total Cost)
```typescript
TOTAL_COST = AI_COST 
           + PAYMENT_FEE 
           + INFRASTRUCTURE_COST 
           + OTHER_COSTS
```

### 3. 순이익 (Net Profit)
```typescript
NET_PROFIT = NET_REVENUE - TOTAL_COST
```

### 4. 마진율 (Margin Rate)
```typescript
MARGIN_RATE = (NET_PROFIT / NET_REVENUE) * 100
```

### 5. ROI (Return on Investment)
```typescript
ROI = (NET_PROFIT / TOTAL_COST) * 100
```

## 기간별 집계

### 일별 집계
```typescript
DAILY_REVENUE = SUM(PAYMENTS WHERE DATE = TODAY)
DAILY_AI_COST = SUM(AI_LOGS WHERE DATE = TODAY)
DAILY_PROFIT = DAILY_REVENUE - DAILY_AI_COST - DAILY_PAYMENT_FEE
```

### 월별 집계
```typescript
MONTHLY_REVENUE = SUM(DAILY_REVENUE FOR MONTH)
MONTHLY_AI_COST = SUM(DAILY_AI_COST FOR MONTH)
MONTHLY_PROFIT = MONTHLY_REVENUE - MONTHLY_AI_COST - MONTHLY_PAYMENT_FEE
```

## 모델별 수익성 분석

### 유저당 평균 비용
```typescript
AVG_COST_PER_USER = TOTAL_AI_COST / TOTAL_USERS
```

### 유저당 평균 수익
```typescript
AVG_REVENUE_PER_USER = NET_REVENUE / PAYING_USERS
```

### 모델별 수익성
```typescript
MODEL_PROFITABILITY = {
  model: string
  totalCost: number
  totalRevenue: number // 해당 모델을 사용한 유저의 결제 금액
  profit: number
  marginRate: number
}
```

## 가격 정책 결정 지원

### 1. 손익분기점 계산
```typescript
// 목표 마진율 달성을 위한 최소 가격
BREAK_EVEN_PRICE = (AVG_COST_PER_USER + FIXED_COST_PER_USER) / (1 - TARGET_MARGIN_RATE)
```

### 2. 가격 민감도 분석
```typescript
// 가격 변경 시 예상 수익 변화
PRICE_ELASTICITY = (REVENUE_CHANGE_PERCENT / PRICE_CHANGE_PERCENT)
```

### 3. 패키지별 수익성
```typescript
PACKAGE_PROFITABILITY = {
  packageId: string
  price: number
  avgAiCostPerUser: number
  paymentFee: number
  profit: number
  marginRate: number
}
```

## 구현 구조

### 1. 설정 파일
```typescript
// src/features/admin/config/payment-fees.ts
export const PAYMENT_FEE_RATES: Record<PaymentProvider, {
  rate: number
  fixedFee?: number
  minFee?: number
}> = {
  tosspay: { rate: 0.033 },
  toss: { rate: 0.033 },
  polar: { rate: 0.029 },
  'toss-app': { rate: 0.033 },
}
```

### 2. 비용 계산 서비스
```typescript
// src/features/admin/services/cost-calculation.service.ts
export class CostCalculationService {
  calculatePaymentFee(amount: number, provider: PaymentProvider): number
  calculateAICost(tokens: TokenUsage, model: string): number
  calculateTotalCost(breakdown: CostBreakdown): number
  calculateProfit(revenue: number, cost: number): number
  calculateMarginRate(profit: number, revenue: number): number
}
```

### 3. 집계 서비스
```typescript
// src/features/admin/services/profitability.service.ts
export class ProfitabilityService {
  getDailyBreakdown(date: Date): ProfitabilityBreakdown
  getMonthlyBreakdown(month: Date): ProfitabilityBreakdown
  getModelProfitability(period: Period): ModelProfitability[]
  getPackageProfitability(): PackageProfitability[]
}
```

## 데이터 소스

### Firestore 컬렉션
- `payments`: 결제 내역 (금액, 수수료, 환불 정보)
- `ai_api_logs`: AI 호출 로그 (토큰, 비용)
- `tarot_profiles`: 유저 정보 (가입일, 결제 여부)

### 계산 방식
1. **실시간 계산**: API 호출 시 즉시 계산
2. **배치 집계**: 주기적으로 집계하여 캐시 (성능 최적화)
3. **히스토리컬 데이터**: 과거 데이터는 별도 컬렉션에 저장

## 차트 및 시각화

### 1. 수익/비용 추이
- 일별/주별/월별 수익/비용 라인 차트
- 마진율 추이

### 2. 비용 구성
- AI 비용 vs 결제 수수료 vs 인프라 비용
- 파이 차트 또는 스택 바 차트

### 3. 모델별 수익성
- 모델별 비용 vs 수익
- 수익성 순위

### 4. 패키지별 수익성
- 패키지별 마진율
- 인기 패키지 vs 수익성 높은 패키지

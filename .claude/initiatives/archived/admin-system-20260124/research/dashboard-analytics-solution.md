# 대시보드 고도화 솔루션 제안

## 요구사항 재정리

### 핵심 니즈
1. **유저 통계**: 전체/신규/증가 추이
2. **결제 유저 비율**: 결제 이력 있는 유저 비율
3. **모델별 토큰 사용량**: 유저당 모델별 사용량
4. **예상 비용**: 토큰 기반 비용 계산

## 솔루션 아키텍처

### 1. 데이터 수집 계층

#### 1.1 AI API 호출 로깅
**목표**: 모든 AI API 호출의 토큰 사용량을 Firestore에 저장

**구현 방식**:
- **옵션 A (권장)**: AI Provider 래퍼 생성
  - `AILoggingProvider` 클래스 생성
  - 기존 Provider를 감싸서 자동 로깅
  - 모든 AI 호출에 투명하게 적용
  
- **옵션 B**: 각 API 엔드포인트에서 직접 로깅
  - `/api/tarot/interpretation`
  - `/api/tarot/follow-up`
  - `/api/tarot/refine-question`
  - 각 엔드포인트에서 `usage` 정보 추출하여 로깅

**선택**: 옵션 B (단계적 적용, 기존 코드 영향 최소화)

**Firestore 구조**:
```typescript
// Collection: ai_api_logs
{
  id: string
  user_id: string
  session_id?: string
  endpoint: 'interpretation' | 'follow-up' | 'refine-question'
  provider: 'gemini' | 'anthropic' | 'openai'
  model: string
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
  estimated_cost_usd: number
  created_at: Timestamp
  metadata?: {
    question?: string
    card_count?: number
    spread_id?: string
  }
}
```

#### 1.2 유저 통계 수집
**목표**: Firestore에서 실시간 계산

**데이터 소스**:
- `tarot_profiles`: 전체 유저, 생성일
- `payments`: 결제 이력 (결제 유저 식별)

**계산 로직**:
```typescript
// 전체 유저 수
const totalUsers = await profilesRepository.count()

// 신규 유저 (오늘)
const today = new Date()
today.setHours(0, 0, 0, 0)
const newUsersToday = await profilesRepository.count({
  where: [{ field: 'created_at', operator: '>=', value: today }]
})

// 결제 유저 수
const payingUserIds = await paymentsRepository.findMany({
  where: [{ field: 'status', operator: '==', value: 'completed' }]
})
const uniquePayingUsers = new Set(payingUserIds.map(p => p.user_id))
const payingUsers = uniquePayingUsers.size
const payingUserRatio = payingUsers / totalUsers
```

### 2. 비용 계산 계층

#### 2.1 모델별 가격 정보
**구조**:
```typescript
// src/features/admin/config/model-pricing.ts
export const MODEL_PRICING: Record<string, {
  inputPricePer1M: number // USD per 1M input tokens
  outputPricePer1M: number // USD per 1M output tokens
  source: string // 가격 출처 URL
  lastUpdated: string
}> = {
  'gemini-2.0-flash-exp': {
    inputPricePer1M: 0.075,
    outputPricePer1M: 0.30,
    source: 'https://ai.google.dev/pricing',
    lastUpdated: '2025-01-24',
  },
  'gemini-1.5-flash': {
    inputPricePer1M: 0.075,
    outputPricePer1M: 0.30,
    source: 'https://ai.google.dev/pricing',
    lastUpdated: '2025-01-24',
  },
  'gemini-1.5-pro': {
    inputPricePer1M: 1.25,
    outputPricePer1M: 5.00,
    source: 'https://ai.google.dev/pricing',
    lastUpdated: '2025-01-24',
  },
  'claude-sonnet-4-20250514': {
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
    source: 'https://www.anthropic.com/pricing',
    lastUpdated: '2025-01-24',
  },
}
```

**비용 계산 함수**:
```typescript
export function calculateAICost(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  const pricing = MODEL_PRICING[model]
  if (!pricing) {
    console.warn(`[Cost Calculation] Unknown model: ${model}`)
    return 0
  }
  
  const inputCost = (promptTokens / 1_000_000) * pricing.inputPricePer1M
  const outputCost = (completionTokens / 1_000_000) * pricing.outputPricePer1M
  
  return inputCost + outputCost
}
```

### 3. 통계 서비스 계층

#### 3.1 AdminAnalyticsService
**위치**: `src/features/admin/services/admin-analytics.service.ts`

**메서드**:
```typescript
class AdminAnalyticsService {
  // 유저 통계
  async getUserStats(period: 'day' | 'week' | 'month'): Promise<UserStats>
  
  // 유저 증가 추이
  async getUserGrowthTrend(period: 'day' | 'week' | 'month'): Promise<GrowthTrend[]>
  
  // 토큰 사용량 통계
  async getTokenUsageStats(options: {
    period: 'day' | 'week' | 'month'
    groupBy: 'user' | 'model' | 'endpoint'
  }): Promise<TokenUsageStats>
  
  // 비용 통계
  async getCostStats(period: 'day' | 'week' | 'month'): Promise<CostStats>
  
  // 유저당 평균 통계
  async getPerUserStats(limit?: number): Promise<PerUserStat[]>
}
```

### 4. API 계층

#### 4.1 엔드포인트 구조
```
GET /api/admin/analytics/users
  - 전체 유저 수
  - 신규 유저 수 (오늘/이번주/이번달)
  - 결제 유저 비율

GET /api/admin/analytics/users/trend
  - 유저 증가 추이 (일별/주별/월별)

GET /api/admin/analytics/tokens
  - 모델별 토큰 사용량
  - 유저별 토큰 사용량
  - 엔드포인트별 토큰 사용량

GET /api/admin/analytics/costs
  - 총 비용
  - 모델별 비용
  - 기간별 비용 추이

GET /api/admin/analytics/per-user
  - 유저당 평균 통계
```

### 5. UI 계층

#### 5.1 차트 라이브러리 선택
**Recharts (권장)**
- React 전용
- TypeScript 지원
- 가볍고 유연함
- 설치: `npm install recharts @types/recharts`

#### 5.2 컴포넌트 구조
```
src/app/(admin)/admin/_components/
├── charts/
│   ├── line-chart.tsx      # 유저 증가 추이
│   ├── bar-chart.tsx       # 모델별 토큰 사용량
│   ├── pie-chart.tsx       # 결제 유저 비율
│   └── index.ts
├── stats/
│   ├── user-stats-cards.tsx
│   ├── cost-stats-cards.tsx
│   └── index.ts
└── tables/
    └── per-user-stats-table.tsx
```

#### 5.3 대시보드 레이아웃
```
┌─────────────────────────────────────────────┐
│  유저 통계 카드 (4개)                        │
│  [전체 유저] [신규 유저] [증가율] [결제비율] │
├─────────────────────────────────────────────┤
│  유저 증가 추이 (Line Chart)                │
│  [일별/주별/월별 토글]                       │
├─────────────────────────────────────────────┤
│  모델별 토큰 사용량 (Bar Chart)             │
│  [기간 선택: 오늘/이번주/이번달]            │
├─────────────────────────────────────────────┤
│  비용 통계 카드 (3개)                        │
│  [총 비용] [모델별 비용] [유저당 평균]      │
├─────────────────────────────────────────────┤
│  유저당 상세 통계 (Table)                    │
│  [유저ID] [모델] [토큰] [비용] [결제여부]   │
└─────────────────────────────────────────────┘
```

## 구현 단계

### Step 1: 데이터 수집 인프라
1. ✅ AI API 로깅 Repository 생성
2. ✅ 각 AI API 엔드포인트에 로깅 추가
3. ✅ 모델 가격표 설정 파일 생성
4. ✅ 비용 계산 함수 구현

### Step 2: 통계 서비스
1. ✅ AdminAnalyticsService 구현
2. ✅ 유저 통계 메서드
3. ✅ 토큰/비용 통계 메서드

### Step 3: API 엔드포인트
1. ✅ `/api/admin/analytics/*` 엔드포인트 구현
2. ✅ 기존 `/api/admin/stats` 통합 또는 확장

### Step 4: UI 구현
1. ✅ Recharts 설치
2. ✅ 차트 컴포넌트 생성
3. ✅ 대시보드 페이지 업데이트
4. ✅ 필터/기간 선택 UI

## 기술 결정

### 차트 라이브러리: Recharts
- 이유: React 친화적, TypeScript 지원, 커스터마이징 쉬움
- 대안: Chart.js (더 무거움), Tailwind만 (제한적)

### 컴포넌트: Tailwind + 재사용 가능한 구조
- 기존 StatCard 재사용
- 필요시 shadcn/ui 단계적 도입 (예: Select, DatePicker)

## 다음 액션

1. 리서치 문서 승인
2. AI 로깅 시스템 구현
3. 통계 서비스 구현
4. API 구현
5. UI 구현

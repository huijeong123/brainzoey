# 대시보드 분석 기능 리서치

## 요구사항 정리

### 1. 유저 통계
- **전체 유저 수**: `tarot_profiles` 컬렉션 총 개수
- **신규 유저 수**: 특정 기간 내 생성된 유저 (예: 오늘, 이번 주, 이번 달)
- **유저 증가 추이**: 시간대별 유저 증가 그래프 (일별, 주별, 월별)

### 2. 결제/비용 분석
- **결제 유저 비율**: 결제 이력이 있는 유저 / 전체 유저
- **유저당 모델별 토큰 사용량**: 
  - 유저별로 어떤 모델을 얼마나 사용했는지
  - 모델: gemini-2.0-flash, gemini-1.5-flash, gemini-1.5-pro, claude-sonnet-4 등
- **예상 비용**: 토큰 사용량 기반 비용 계산

### 3. 데이터 소스
- **API 호출 정보 활용**: 
  - 현재 AI API 호출 시 `usage` 정보를 받고 있음 (`AIResponse.usage`)
  - 하지만 로깅/저장은 안 되고 있음
- **Gemini 추가 API**: 
  - Gemini API에서 직접 사용량 조회 가능한지 확인 필요
  - Google Cloud Console API 사용량 대시보드 활용 가능

## 현재 상태 분석

### AI API 호출 지점
1. `/api/tarot/interpretation` - 초기 해석
   - Gemini 사용 (`gemini-2.0-flash-exp`)
   - `usage` 정보 반환됨
   
2. `/api/tarot/follow-up` - 후속 질문
   - Anthropic Claude 사용 (`claude-sonnet-4-20250514`)
   - 스트리밍 방식이라 토큰 사용량 추적 어려움
   
3. `/api/tarot/refine-question` - 질문 정제
   - Gemini 사용 가능
   - `usage` 정보 확인 필요

### 토큰 사용량 추적 현황
- ✅ `AIResponse.usage` 인터페이스 존재
- ✅ Gemini Provider: `usageMetadata`에서 토큰 추출
- ✅ OpenAI Provider: `usage`에서 토큰 추출
- ❌ **로깅/저장 시스템 없음**
- ❌ **비용 계산 로직 없음**

### 결제 시스템
- Luna 기반 가상 화폐
- TossPay 연동
- 결제 내역: `payments` 컬렉션 (추정)

## 솔루션 제안

### Phase 1: 데이터 수집 인프라 구축

#### 1.1 AI API 호출 로깅 시스템
**목적**: 모든 AI API 호출의 토큰 사용량을 Firestore에 저장

**구조**:
```typescript
// Firestore Collection: ai_api_logs
interface AIApiLog {
  id: string
  userId: string
  sessionId?: string
  endpoint: string // 'interpretation' | 'follow-up' | 'refine-question'
  provider: 'gemini' | 'openai' | 'anthropic'
  model: string // 'gemini-2.0-flash-exp', 'claude-sonnet-4-20250514' 등
  usage: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
  estimatedCost: number // USD
  timestamp: Date
  metadata?: {
    question?: string
    cardCount?: number
    spreadId?: string
  }
}
```

**구현 방법**:
1. AI Provider 래퍼 생성 (`AILoggingProvider`)
2. 모든 AI API 호출을 래퍼로 감싸서 자동 로깅
3. 또는 각 API 엔드포인트에서 직접 로깅

**장점**:
- 모든 AI 호출 추적 가능
- 유저별, 모델별 집계 가능
- 비용 계산 기반 데이터 확보

#### 1.2 유저 통계 수집
**목적**: Firestore에서 유저 통계 실시간 계산

**구조**:
```typescript
interface UserStats {
  totalUsers: number
  newUsersToday: number
  newUsersThisWeek: number
  newUsersThisMonth: number
  growthTrend: {
    date: string
    count: number
  }[] // 일별 증가 추이
  payingUsers: number
  payingUserRatio: number // 0-1
}
```

**구현 방법**:
- `tarot_profiles` 컬렉션 쿼리
- `createdAt` 필드 기반 날짜별 집계
- `payments` 컬렉션과 조인하여 결제 유저 수 계산

### Phase 2: 비용 계산 시스템

#### 2.1 모델별 가격 정보
**목적**: 토큰 사용량을 실제 비용으로 변환

**가격표** (2025년 1월 기준, 확인 필요):
```typescript
const MODEL_PRICING: Record<string, {
  inputPricePer1M: number // USD per 1M input tokens
  outputPricePer1M: number // USD per 1M output tokens
}> = {
  'gemini-2.0-flash-exp': {
    inputPricePer1M: 0.075, // 예시
    outputPricePer1M: 0.30,
  },
  'gemini-1.5-flash': {
    inputPricePer1M: 0.075,
    outputPricePer1M: 0.30,
  },
  'gemini-1.5-pro': {
    inputPricePer1M: 1.25,
    outputPricePer1M: 5.00,
  },
  'claude-sonnet-4-20250514': {
    inputPricePer1M: 3.00,
    outputPricePer1M: 15.00,
  },
  // ... 기타 모델
}
```

**구현 방법**:
1. 가격표를 코드에 하드코딩 (간단)
2. Firestore에 저장하여 동적 업데이트 가능 (유연)
3. 주기적으로 공식 문서 확인하여 업데이트

#### 2.2 비용 계산 로직
```typescript
function calculateCost(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  const pricing = MODEL_PRICING[model]
  if (!pricing) return 0
  
  const inputCost = (promptTokens / 1_000_000) * pricing.inputPricePer1M
  const outputCost = (completionTokens / 1_000_000) * pricing.outputPricePer1M
  
  return inputCost + outputCost
}
```

### Phase 3: 집계 및 통계 API

#### 3.1 통계 서비스
```typescript
class AdminAnalyticsService {
  // 유저 통계
  async getUserStats(period: 'day' | 'week' | 'month'): Promise<UserStats>
  
  // 토큰 사용량 통계
  async getTokenUsageStats(options: {
    period: 'day' | 'week' | 'month'
    groupBy: 'user' | 'model' | 'endpoint'
  }): Promise<TokenUsageStats>
  
  // 비용 통계
  async getCostStats(period: 'day' | 'week' | 'month'): Promise<CostStats>
  
  // 유저당 평균 통계
  async getPerUserStats(): Promise<PerUserStats>
}
```

#### 3.2 API 엔드포인트
- `GET /api/admin/analytics/users` - 유저 통계
- `GET /api/admin/analytics/tokens` - 토큰 사용량
- `GET /api/admin/analytics/costs` - 비용 통계
- `GET /api/admin/analytics/trends` - 추이 데이터

### Phase 4: 대시보드 UI

#### 4.1 차트 컴포넌트
**옵션 1: Recharts (권장)**
- React 전용, 가볍고 유연함
- TypeScript 지원
- 커스터마이징 쉬움

**옵션 2: Chart.js + react-chartjs-2**
- 널리 사용됨
- 다양한 차트 타입

**옵션 3: Tailwind CSS 기반 간단한 차트**
- 외부 라이브러리 없이 구현
- 복잡한 차트는 어려움

**권장**: Recharts 사용 (단계적으로 도입)

#### 4.2 대시보드 레이아웃
```
┌─────────────────────────────────────────┐
│  유저 통계 카드 (4개)                    │
│  [전체] [신규] [증가율] [결제비율]       │
├─────────────────────────────────────────┤
│  유저 증가 추이 (Line Chart)            │
├─────────────────────────────────────────┤
│  모델별 토큰 사용량 (Bar Chart)         │
├─────────────────────────────────────────┤
│  유저당 평균 통계 (Table)                │
│  [유저ID] [모델] [토큰] [비용]           │
└─────────────────────────────────────────┘
```

## 구현 우선순위

### High Priority
1. ✅ AI API 호출 로깅 시스템
2. ✅ 유저 통계 수집 (Firestore 쿼리)
3. ✅ 비용 계산 로직
4. ✅ 통계 API 엔드포인트

### Medium Priority
5. ✅ 대시보드 UI (차트 포함)
6. ✅ 실시간 업데이트 (선택)

### Low Priority
7. Gemini API 직접 조회 (추가 검증용)
8. 비용 예측 모델

## 기술 스택 결정

### 차트 라이브러리
- **Recharts**: React 친화적, TypeScript 지원, 커스터마이징 쉬움
- 설치: `npm install recharts`

### 컴포넌트 구조
- Admin 전용 차트 컴포넌트: `src/app/(admin)/admin/_components/charts/`
- 재사용 가능한 StatCard는 이미 존재
- 필요시 shadcn/ui 컴포넌트 단계적 도입

## 다음 단계

1. 리서치 문서 승인
2. AI 로깅 시스템 구현
3. 통계 서비스 구현
4. API 엔드포인트 구현
5. 대시보드 UI 구현

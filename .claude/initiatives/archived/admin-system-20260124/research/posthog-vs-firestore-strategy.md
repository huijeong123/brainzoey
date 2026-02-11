# PostHog vs Firestore 전략

## 역할 분담 원칙

### PostHog: 사용자 행동 분석
- **목적**: 사용자 여정 분석, 퍼널 분석, A/B 테스트
- **특징**: 실시간, 클라이언트 사이드 중심
- **제한**: 쿼리 제한, 데이터 보관 기간 제한

### Firestore: 비즈니스 메트릭 저장
- **목적**: Admin 대시보드, 비용 계산, 정확한 집계
- **특징**: 장기 보관, 복잡한 쿼리 가능
- **제한**: 비용 (읽기/쓰기)

## 데이터 분류

### PostHog에 저장 (사용자 행동)

#### 1. 가입/인증 이벤트
```typescript
// 이벤트: user_signed_up
{
  method: 'email' | 'phone' | 'google',
  timestamp: Date,
  userId: string,
}

// 이벤트: user_logged_in
{
  method: 'email' | 'phone' | 'google',
  timestamp: Date,
  userId: string,
}
```

#### 2. 결제 이벤트
```typescript
// 이벤트: payment_started
{
  packageId: string,
  amount: number,
  provider: PaymentProvider,
  userId: string,
}

// 이벤트: payment_completed
{
  packageId: string,
  amount: number,
  provider: PaymentProvider,
  userId: string,
  lunaAmount: number,
}

// 이벤트: payment_failed
{
  packageId: string,
  amount: number,
  provider: PaymentProvider,
  userId: string,
  error: string,
}
```

#### 3. 타로 리딩 이벤트
```typescript
// 이벤트: spread_selected
{
  spreadId: string,
  spreadName: string,
  userId: string,
}

// 이벤트: reading_started
{
  sessionId: string,
  spreadId: string,
  question: string,
  userId: string,
}

// 이벤트: reading_completed
{
  sessionId: string,
  spreadId: string,
  cardCount: number,
  lunaSpent: number,
  duration: number, // 초
  userId: string,
}

// 이벤트: reading_abandoned
{
  sessionId: string,
  stage: 'question' | 'spread_selection' | 'card_draw' | 'interpretation',
  userId: string,
}
```

#### 4. AI 상호작용 이벤트
```typescript
// 이벤트: ai_call_made
{
  endpoint: 'interpretation' | 'follow-up' | 'refine-question',
  model: string,
  success: boolean,
  duration: number,
  userId: string,
}
```

### Firestore에 저장 (비즈니스 메트릭)

#### 1. AI API 로그
```typescript
// Collection: ai_api_logs
{
  userId: string,
  sessionId?: string,
  endpoint: string,
  provider: string,
  model: string,
  promptTokens: number,
  completionTokens: number,
  totalTokens: number,
  estimatedCostUSD: number,
  createdAt: Date,
}
```

#### 2. 결제 내역
```typescript
// Collection: payments
{
  userId: string,
  amount: number,
  fee: number, // 결제 수수료
  netAmount: number, // 실제 수익
  provider: PaymentProvider,
  status: PaymentStatus,
  createdAt: Date,
}
```

#### 3. 유저 통계 (집계)
```typescript
// Collection: user_stats_daily (선택적, 성능 최적화용)
{
  date: string, // YYYY-MM-DD
  totalUsers: number,
  newUsers: number,
  payingUsers: number,
  activeUsers: number,
}
```

## 통합 전략

### 옵션 A: 이중 로깅 (권장) ⭐

**PostHog**: 클라이언트 사이드 이벤트
- 사용자 행동 추적
- 실시간 분석
- 퍼널 분석

**Firestore**: 서버 사이드 메트릭
- 비즈니스 메트릭
- 비용 계산
- Admin 대시보드

**구현**:
```typescript
// 클라이언트 사이드
posthog.track('reading_started', { sessionId, spreadId, ... })

// 서버 사이드
await logAIApiCall({ userId, usage, cost, ... })
```

### 옵션 B: PostHog만 사용

**장점**:
- 단일 소스
- 실시간 분석 강력

**단점**:
- 비용 계산 복잡
- 쿼리 제한
- 데이터 보관 기간 제한

### 옵션 C: Firestore만 사용

**장점**:
- 완전한 제어
- 무제한 쿼리

**단점**:
- 실시간 분석 기능 부족
- 퍼널 분석 어려움
- A/B 테스트 지원 없음

## 권장 전략: 이중 로깅

### 클라이언트 사이드 (PostHog)
```typescript
// useTarotAnalytics 훅 사용
const { track } = useTarotAnalytics()

track('reading_started', {
  sessionId,
  spreadId,
  question,
})
```

### 서버 사이드 (Firestore)
```typescript
// AI API 호출 시
await logAIApiCall({
  userId,
  endpoint: 'interpretation',
  provider: 'gemini',
  model: 'gemini-2.0-flash-exp',
  usage: { promptTokens, completionTokens, totalTokens },
})
```

## 메트릭별 저장소 결정

| 메트릭 | PostHog | Firestore | 이유 |
|--------|---------|-----------|------|
| 가입자 수 | ✅ | ✅ | PostHog: 실시간, Firestore: 정확한 집계 |
| 결제자 수 | ✅ | ✅ | PostHog: 이벤트 추적, Firestore: 상세 내역 |
| 스프레드 활용 수 | ✅ | ❌ | PostHog: 사용자 행동 분석 |
| AI 비용 | ❌ | ✅ | Firestore: 정확한 계산 필요 |
| 결제 수수료 | ❌ | ✅ | Firestore: 비즈니스 메트릭 |
| 유저 증가 추이 | ✅ | ✅ | PostHog: 시각화, Firestore: 정확한 데이터 |
| 페이지뷰 | ✅ | ❌ | PostHog: 웹 분석 |
| 클릭 이벤트 | ✅ | ❌ | PostHog: 사용자 행동 |

## 구현 가이드

### 1. PostHog 이벤트 추가
```typescript
// src/app/tarot/_lib/analytics/hooks/use-tarot-analytics.ts
// 이미 구현되어 있음, 추가 이벤트만 정의
```

### 2. Firestore 로깅 추가
```typescript
// AI API 호출 시
import { logAIApiCall } from '@/features/admin/utils/ai-logging'

await logAIApiCall({ ... })
```

### 3. Admin 대시보드에서 조회
```typescript
// PostHog 데이터는 PostHog 대시보드에서 확인
// Firestore 데이터는 Admin 대시보드에서 확인
```

## 비용 고려사항

### PostHog
- 무료 플랜: 월 1M 이벤트
- 유료 플랜: 이벤트 수에 따라 과금
- **전략**: 중요한 이벤트만 추적

### Firestore
- 읽기: $0.06 per 100K
- 쓰기: $0.18 per 100K
- **전략**: 집계 데이터 캐싱, 배치 처리

## 결론

**권장 전략**: 이중 로깅
- PostHog: 사용자 행동 분석 (클라이언트 이벤트)
- Firestore: 비즈니스 메트릭 (서버 사이드 로깅)
- 각각의 목적에 맞게 사용하여 최적의 분석 환경 구축

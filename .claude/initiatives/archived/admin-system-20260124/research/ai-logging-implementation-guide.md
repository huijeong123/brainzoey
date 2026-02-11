# AI 로깅 구현 가이드

## 현재 상황

### 기존 AI 호출 방식
1. **interpretation**: Gemini SDK 직접 사용 (`getModel()`)
2. **follow-up**: Anthropic SDK 직접 사용 (`anthropic.messages.stream()`)
3. **refine-question**: Gemini SDK 직접 사용 (`getModel()`)

### 문제점
- AIServiceFactory를 사용하지 않음
- usage 정보 추출이 Provider마다 다름
- 로깅 코드 중복 가능성

## 해결 방안

### 옵션 A: 각 엔드포인트에 직접 로깅 추가 (단기) ⭐

**장점**:
- 빠른 구현
- 기존 코드 변경 최소화
- 각 엔드포인트 특성에 맞게 커스터마이징 가능

**단점**:
- 코드 중복 가능
- 새로운 엔드포인트 추가 시 수동으로 로깅 추가 필요

**구현 예시**:
```typescript
// interpretation 엔드포인트
const model = getModel()
const result = await model.generateContent(prompt)

// usage 정보 추출 (Gemini SDK)
const usage = {
  promptTokens: result.response.usageMetadata?.promptTokenCount || 0,
  completionTokens: result.response.usageMetadata?.candidatesTokenCount || 0,
  totalTokens: result.response.usageMetadata?.totalTokenCount || 0,
}

// 로깅
if (session?.user?.id && usage.totalTokens > 0) {
  await logAIResponse(
    session.user.id,
    'interpretation',
    'gemini',
    GEMINI_MODEL,
    usage,
    {
      sessionId: sessionId,
      question: question,
      cardCount: cards.length,
      spreadId: spread.id,
    }
  )
}
```

### 옵션 B: AI Provider 래퍼로 전환 (장기) ⭐⭐

**장점**:
- 자동 로깅
- 코드 중복 제거
- 확장성 좋음

**단점**:
- 기존 코드 대규모 변경 필요
- Gemini SDK → AIServiceFactory 전환 필요
- Anthropic 스트리밍 처리 복잡

**구현 단계**:
1. Anthropic Provider 추가 (`src/shared/libs/ai/providers/anthropic.ts`)
2. Gemini Provider를 AIServiceFactory에 통합
3. 각 엔드포인트를 AIServiceFactory 사용으로 전환
4. 로깅은 자동으로 적용됨

## 권장 전략: 하이브리드

### Phase 1: 직접 로깅 추가 (즉시 적용 가능)
- 각 엔드포인트에 로깅 코드 추가
- usage 정보 추출 로직 구현
- 빠르게 데이터 수집 시작

### Phase 2: Provider 래퍼 전환 (장기)
- 새로운 AI 엔드포인트는 AIServiceFactory 사용
- 기존 엔드포인트는 점진적으로 전환
- 최종적으로 모든 호출이 자동 로깅

## 구현 예시

### interpretation 엔드포인트 로깅 추가

```typescript
// src/app/api/tarot/interpretation/route.ts
import { logAIResponse } from '@/features/admin/utils/ai-logging'

async function handleIndividual(...) {
  // ... 기존 코드 ...
  
  const model = getModel()
  const result = await model.generateContent(prompt)
  
  // usage 정보 추출
  const usageMetadata = result.response.usageMetadata
  const usage = {
    promptTokens: usageMetadata?.promptTokenCount || 0,
    completionTokens: usageMetadata?.candidatesTokenCount || 0,
    totalTokens: usageMetadata?.totalTokenCount || 0,
  }
  
  // 로깅 (비동기, 실패해도 응답에는 영향 없음)
  if (session?.user?.id && usage.totalTokens > 0) {
    logAIResponse(
      session.user.id,
      'interpretation',
      'gemini',
      GEMINI_MODEL,
      usage,
      {
        sessionId: sessionId,
        question: question,
        cardCount: cards.length,
        spreadId: spread.id,
      }
    ).catch(err => {
      console.error('[AI Logging] Failed:', err)
    })
  }
  
  // ... 기존 응답 코드 ...
}
```

### follow-up 엔드포인트 로깅 추가

```typescript
// src/app/api/tarot/follow-up/route.ts
// 스트리밍 응답이므로 최종 이벤트에서 usage 추출
const stream = await anthropic.messages.stream({...})

let finalUsage: { promptTokens: number; completionTokens: number; totalTokens: number } | null = null

// 스트리밍 중 usage 정보 수집
for await (const event of stream) {
  if (event.type === 'message_delta' && event.delta?.usage) {
    finalUsage = {
      promptTokens: event.delta.usage.input_tokens || 0,
      completionTokens: event.delta.usage.output_tokens || 0,
      totalTokens: (event.delta.usage.input_tokens || 0) + (event.delta.usage.output_tokens || 0),
    }
  }
}

// 최종 로깅
if (session?.user?.id && finalUsage) {
  logAIResponse(
    session.user.id,
    'follow-up',
    'anthropic',
    'claude-sonnet-4-20250514',
    finalUsage,
    {
      sessionId: sessionId,
      question: newQuestion,
    }
  ).catch(err => {
    console.error('[AI Logging] Failed:', err)
  })
}
```

## PostHog 통합

### 클라이언트 사이드 이벤트
```typescript
// 이미 useTarotAnalytics 훅에서 처리 중
track('reading_started', { sessionId, spreadId, ... })
```

### 서버 사이드 이벤트 (선택적)
```typescript
// PostHog API 직접 호출 (서버 사이드)
import { PostHog } from 'posthog-node'

const posthog = new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY!)

posthog.capture({
  distinctId: userId,
  event: 'ai_call_made',
  properties: {
    endpoint: 'interpretation',
    model: 'gemini-2.0-flash-exp',
    tokens: totalTokens,
    cost: estimatedCostUSD,
  },
})
```

## 결제 수수료 자동 계산

### Payment 생성 시 수수료 계산
```typescript
// src/app/tarot/_lib/services/payment.service.ts
import { calculatePaymentFee, calculateNetRevenue } from '@/features/admin/config/payment-fees'

async createPayment(params: CreatePaymentParams): Promise<Payment> {
  const fee = calculatePaymentFee(params.amount, params.provider)
  const netAmount = calculateNetRevenue(params.amount, params.provider)
  
  return this.repository.create({
    ...params,
    fee,
    netAmount, // 실제 수익
  })
}
```

## 다음 액션

1. ✅ 설계 문서 완성
2. ⏳ 각 AI 엔드포인트에 로깅 추가 (Phase 1)
3. ⏳ Payment 생성 시 수수료 자동 계산
4. ⏳ 비용 분석 API 확장
5. ⏳ Provider 래퍼 전환 (Phase 2, 선택적)

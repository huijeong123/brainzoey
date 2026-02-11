# AI API 공통 로깅 아키텍처 설계

## 목표

1. **모든 AI API 호출에 자동 로깅 적용**
   - 새로운 AI 엔드포인트 추가 시 자동으로 로깅됨
   - 코드 중복 최소화
   - 일관된 로깅 형식

2. **PostHog vs Firestore 역할 분담**
   - PostHog: 사용자 행동 분석, 이벤트 추적
   - Firestore: 비즈니스 메트릭, 비용 계산, Admin 대시보드용 데이터

3. **비용 계산 공식**
   - 모델별 가격 반영
   - 결제 수수료 반영
   - 이익 계산 지원

## 솔루션 설계

### 1. AI Provider 래퍼 패턴

#### 1.1 LoggingProvider 래퍼 생성

**위치**: `src/shared/libs/ai/providers/logging.provider.ts`

**구조**:
```typescript
export class LoggingAIProvider implements AIProvider {
  constructor(
    private provider: AIProvider,
    private loggingService: AILoggingService
  ) {}

  async generateResponse(
    messages: AIMessage[],
    options?: GenerationOptions
  ): Promise<AIResponse> {
    const startTime = Date.now()
    
    try {
      const response = await this.provider.generateResponse(messages, options)
      
      // 로깅 (비동기, 실패해도 응답에는 영향 없음)
      this.loggingService.log({
        provider: this.provider.name,
        model: options?.model || 'default',
        usage: response.usage,
        success: true,
        duration: Date.now() - startTime,
        metadata: {
          messageCount: messages.length,
          hasSystemMessage: messages.some(m => m.role === 'system'),
        },
      }).catch(err => {
        console.error('[AI Logging] Failed to log:', err)
      })
      
      return response
    } catch (error) {
      // 에러 로깅
      this.loggingService.log({
        provider: this.provider.name,
        model: options?.model || 'default',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        duration: Date.now() - startTime,
      }).catch(err => {
        console.error('[AI Logging] Failed to log error:', err)
      })
      
      throw error
    }
  }
}
```

#### 1.2 Factory 수정

**위치**: `src/shared/libs/ai/factory.ts`

**변경사항**:
```typescript
export class AIServiceFactory {
  // ... 기존 코드 ...
  
  static getProvider(name?: string): AIProvider {
    this.initialize()
    
    const defaultProvider = process.env.DEFAULT_AI_PROVIDER || 'gemini'
    const providerName = name || defaultProvider
    const baseProvider = this.providers.get(providerName)
    
    if (!baseProvider) {
      throw new Error(`AI Provider '${providerName}' not found or not configured`)
    }
    
    // 로깅 래퍼로 감싸기
    const loggingService = getAILoggingService()
    return new LoggingAIProvider(baseProvider, loggingService)
  }
}
```

#### 1.3 AILoggingService

**위치**: `src/shared/libs/ai/services/logging.service.ts`

**역할**:
- Firestore에 로그 저장
- PostHog에 이벤트 전송 (선택적)
- 비용 계산 포함

```typescript
export class AILoggingService {
  async log(data: {
    provider: string
    model: string
    usage?: { promptTokens: number; completionTokens: number; totalTokens: number }
    success: boolean
    duration: number
    error?: string
    metadata?: Record<string, any>
    userId?: string
    sessionId?: string
    endpoint?: string
  }): Promise<void> {
    // Firestore 로깅 (Admin 대시보드용)
    if (data.usage && data.userId) {
      await logAIApiCall({
        userId: data.userId,
        sessionId: data.sessionId,
        endpoint: data.endpoint || 'unknown',
        provider: data.provider as any,
        model: data.model,
        promptTokens: data.usage.promptTokens,
        completionTokens: data.usage.completionTokens,
        totalTokens: data.usage.totalTokens,
        metadata: data.metadata,
      })
    }
    
    // PostHog 이벤트 (사용자 행동 분석용)
    if (typeof window !== 'undefined' && data.userId) {
      // 클라이언트 사이드에서만 PostHog 호출
      // 서버 사이드에서는 PostHog API 직접 호출 고려
    }
  }
}
```

### 2. PostHog vs Firestore 역할 분담

#### 2.1 데이터 분류 기준

| 데이터 타입 | 저장소 | 이유 |
|------------|--------|------|
| **사용자 행동 이벤트** | PostHog | 사용자 여정 분석, 퍼널 분석, A/B 테스트 |
| **비즈니스 메트릭** | Firestore | Admin 대시보드, 비용 계산, 정확한 집계 |
| **실시간 이벤트** | PostHog | 실시간 대시보드, 알림 |
| **히스토리컬 데이터** | Firestore | 장기 보관, 복잡한 쿼리 |

#### 2.2 구체적 분담

**PostHog에 저장:**
- ✅ 가입자 수 (이벤트: `user_signed_up`)
- ✅ 결제자 수 (이벤트: `payment_completed`)
- ✅ 스프레드 활용 수 (이벤트: `spread_selected`, `reading_started`)
- ✅ 페이지뷰, 클릭, 전환율
- ✅ 사용자 세션 정보
- ✅ A/B 테스트 결과

**Firestore에 저장:**
- ✅ AI API 호출 로그 (토큰 사용량, 비용)
- ✅ 결제 내역 (상세 정보, 수수료)
- ✅ 유저 프로필 (역할, 상태)
- ✅ 리뷰/신고 데이터
- ✅ Admin 대시보드용 집계 데이터

#### 2.3 통합 전략

**옵션 A: 이중 로깅 (권장)**
- PostHog: 사용자 행동 추적
- Firestore: 비즈니스 메트릭 저장
- 각각의 목적에 맞게 사용

**옵션 B: PostHog만 사용**
- PostHog의 데이터를 Admin 대시보드에서 조회
- 단점: PostHog 쿼리 제한, 비용 계산 복잡

**옵션 C: Firestore만 사용**
- 모든 데이터를 Firestore에 저장
- 단점: 실시간 분석 기능 부족

**권장: 옵션 A (이중 로깅)**
- PostHog: 사용자 행동 분석 (클라이언트 이벤트)
- Firestore: 비즈니스 메트릭 (서버 사이드 로깅)

### 3. 비용 계산 공식

#### 3.1 AI 비용 계산

```typescript
// 기본 공식
AI_COST = (PROMPT_TOKENS / 1_000_000) * MODEL_INPUT_PRICE 
        + (COMPLETION_TOKENS / 1_000_000) * MODEL_OUTPUT_PRICE
```

#### 3.2 결제 수수료 계산

**결제 수단별 수수료율**:
```typescript
const PAYMENT_FEE_RATES: Record<PaymentProvider, {
  rate: number // 수수료율 (예: 0.033 = 3.3%)
  fixedFee?: number // 고정 수수료 (원)
}> = {
  tosspay: {
    rate: 0.033, // 3.3%
    fixedFee: 0,
  },
  toss: {
    rate: 0.033,
    fixedFee: 0,
  },
  polar: {
    rate: 0.029, // 2.9%
    fixedFee: 0,
  },
  'toss-app': {
    rate: 0.033,
    fixedFee: 0,
  },
}
```

**결제 수수료 계산**:
```typescript
function calculatePaymentFee(
  amount: number,
  provider: PaymentProvider
): number {
  const feeConfig = PAYMENT_FEE_RATES[provider]
  if (!feeConfig) {
    console.warn(`[Payment Fee] Unknown provider: ${provider}`)
    return 0
  }
  
  const variableFee = amount * feeConfig.rate
  const fixedFee = feeConfig.fixedFee || 0
  
  return variableFee + fixedFee
}
```

#### 3.3 이익 계산

```typescript
// 총 수익
REVENUE = SUM(PAYMENT_AMOUNT) - SUM(PAYMENT_FEE)

// 총 비용
COST = AI_COST + INFRASTRUCTURE_COST + OTHER_COSTS

// 순이익
PROFIT = REVENUE - COST

// 마진율
MARGIN_RATE = (PROFIT / REVENUE) * 100
```

#### 3.4 비용 구성 요소

```typescript
interface CostBreakdown {
  // AI 비용
  aiCost: {
    total: number
    byModel: Record<string, number>
  }
  
  // 결제 수수료
  paymentFees: {
    total: number
    byProvider: Record<PaymentProvider, number>
  }
  
  // 인프라 비용 (예: Firebase, Vercel)
  infrastructureCost: number
  
  // 기타 비용
  otherCosts: number
  
  // 총 비용
  totalCost: number
}
```

## 구현 계획

### Phase 1: AI Provider 래퍼 구현
1. `LoggingAIProvider` 클래스 생성
2. `AILoggingService` 구현
3. `AIServiceFactory` 수정하여 자동 래핑
4. 기존 AI 호출 코드는 변경 없음 (투명하게 적용)

### Phase 2: PostHog 통합
1. PostHog 이벤트 타입 정의
2. 클라이언트 사이드 이벤트는 PostHog로
3. 서버 사이드 이벤트는 Firestore + PostHog API (선택)

### Phase 3: 비용 계산 고도화
1. 결제 수수료 설정 파일 생성
2. 비용 계산 공식 구현
3. 이익 계산 로직 추가
4. Admin 대시보드에 비용 분석 추가

## 장점

1. **자동 로깅**: 새로운 AI 엔드포인트 추가 시 자동으로 로깅됨
2. **코드 중복 제거**: 각 엔드포인트에 로깅 코드 추가 불필요
3. **일관성**: 모든 AI 호출이 동일한 형식으로 로깅됨
4. **확장성**: 새로운 Provider 추가 시에도 자동 적용
5. **역할 분담**: PostHog와 Firestore 각각의 목적에 맞게 사용

## 주의사항

1. **성능**: 로깅은 비동기로 처리하여 응답 지연 최소화
2. **에러 처리**: 로깅 실패가 AI 응답에 영향을 주지 않도록
3. **비용**: PostHog 이벤트 수 제한 고려
4. **프라이버시**: 사용자 데이터 로깅 시 개인정보 보호

# Subtopic 4: 추상화 레이어 설계

## 상태: 🟡 설계 중

---

## 목표

1. **MVP에서 토스페이먼츠만 연동**하되
2. **향후 MoR(Polar) 추가 시 코드 변경 최소화**
3. **앱인토스 확장 시에도 동일 인터페이스 사용**
4. **국내/해외/토스앱 결제 통합 인터페이스** 제공

---

## 확장 로드맵

```
Phase 1 (MVP)
└── TossPaymentProvider (웹 결제)

Phase 2 (해외 확장)
└── PolarPaymentProvider (해외 MoR)

Phase 3 (토스 앱)
└── AppInTossPaymentProvider (토스 앱 내 결제)
```

---

## 핵심 인터페이스

```typescript
// ===========================================
// Payment Provider Interface (통합)
// ===========================================

export type ProviderId = 
  | 'toss'           // 토스페이먼츠 (웹)
  | 'toss-app'       // 앱인토스 (토스 앱)
  | 'polar'          // Polar (해외 MoR)
  | 'lemonsqueezy'   // LemonSqueezy (해외 MoR 대안)
  | 'stripe'         // Stripe (미국 법인 후)

export type PaymentContext = 
  | 'web'            // 일반 웹
  | 'toss-app'       // 토스 앱 내
  | 'global'         // 해외

export interface PaymentProvider {
  /** 프로바이더 식별자 */
  readonly providerId: ProviderId
  
  /** 지원 컨텍스트 */
  readonly supportedContexts: PaymentContext[]
  
  /** 결제 생성 */
  createPayment(params: CreatePaymentParams): Promise<PaymentIntent>
  
  /** 결제 확인 (서버사이드) */
  confirmPayment(paymentId: string): Promise<PaymentResult>
  
  /** 환불 */
  refund(paymentId: string, amount?: number): Promise<RefundResult>
  
  /** 웹훅 검증 */
  verifyWebhook(payload: string, signature: string): Promise<WebhookEvent>
  
  /** 프로바이더 초기화 (mTLS 등 특수 설정) */
  initialize?(): Promise<void>
}

// ===========================================
// 공통 타입
// ===========================================

export interface CreatePaymentParams {
  /** 주문 ID (내부 생성) */
  orderId: string
  /** 상품명 */
  productName: string
  /** 금액 */
  amount: number
  /** 통화 */
  currency: 'KRW' | 'USD'
  /** 사용자 ID */
  userId: string
  /** 성공/실패 URL (클라이언트용) */
  successUrl?: string
  failUrl?: string
  /** 메타데이터 */
  metadata?: Record<string, string>
}

export interface PaymentIntent {
  /** 결제 ID (프로바이더 반환) */
  paymentId: string
  /** 내부 주문 ID */
  orderId: string
  /** 결제 URL (리다이렉트용) */
  checkoutUrl?: string
  /** 클라이언트 시크릿 (SDK용) */
  clientSecret?: string
  /** 상태 */
  status: 'pending' | 'processing'
}

export interface PaymentResult {
  paymentId: string
  orderId: string
  status: 'success' | 'failed' | 'cancelled'
  amount: number
  currency: string
  paidAt?: Date
  error?: string
}

export interface RefundResult {
  refundId: string
  paymentId: string
  amount: number
  status: 'success' | 'pending' | 'failed'
}

export interface WebhookEvent {
  type: 'payment.success' | 'payment.failed' | 'refund.success'
  paymentId: string
  orderId: string
  data: Record<string, unknown>
}
```

---

## 프로바이더 구현체

### 1. TossPaymentProvider (MVP)

```typescript
// src/app/tarot/_lib/payment/providers/toss.provider.ts

export class TossPaymentProvider implements PaymentProvider {
  readonly providerId = 'toss' as const
  readonly supportedRegions = ['KR'] as const
  
  private secretKey: string
  
  constructor() {
    this.secretKey = process.env.TOSS_SECRET_KEY!
  }
  
  async createPayment(params: CreatePaymentParams): Promise<PaymentIntent> {
    // 토스페이먼츠 API 호출
    // ...
  }
  
  async confirmPayment(paymentId: string): Promise<PaymentResult> {
    // 토스 결제 승인 API
    const response = await fetch(
      `https://api.tosspayments.com/v1/payments/${paymentId}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Basic ${Buffer.from(this.secretKey + ':').toString('base64')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ paymentKey: paymentId }),
      }
    )
    // ...
  }
  
  async refund(paymentId: string, amount?: number): Promise<RefundResult> {
    // 토스 환불 API
    // ...
  }
  
  async verifyWebhook(payload: string, signature: string): Promise<WebhookEvent> {
    // 토스 웹훅 검증
    // ...
  }
}
```

### 2. PolarPaymentProvider (Phase 2 - 해외)

```typescript
// src/app/tarot/_lib/payment/providers/polar.provider.ts

export class PolarPaymentProvider implements PaymentProvider {
  readonly providerId = 'polar' as const
  readonly supportedContexts = ['global'] as const
  
  async createPayment(params: CreatePaymentParams): Promise<PaymentIntent> {
    // Polar Checkout Session 생성
    // Next.js 어댑터 활용
  }
  
  async confirmPayment(paymentId: string): Promise<PaymentResult> {
    // Polar 결제 확인
  }
  
  async verifyWebhook(payload: string, signature: string): Promise<WebhookEvent> {
    // Standard Webhooks 규격 검증
  }
}
```

### 3. AppInTossPaymentProvider (Phase 3 - 토스 앱)

```typescript
// src/app/tarot/_lib/payment/providers/app-in-toss.provider.ts

import https from 'https'
import fs from 'fs'

export class AppInTossPaymentProvider implements PaymentProvider {
  readonly providerId = 'toss-app' as const
  readonly supportedContexts = ['toss-app'] as const
  
  private httpsAgent: https.Agent | null = null
  private readonly baseUrl = 'https://pay-apps-in-toss-api.toss.im'
  
  /**
   * mTLS 초기화 (필수)
   * 서버 시작 시 한 번만 호출
   */
  async initialize(): Promise<void> {
    // mTLS 인증서 로드
    const cert = fs.readFileSync(process.env.TOSS_APP_MTLS_CERT!)
    const key = fs.readFileSync(process.env.TOSS_APP_MTLS_KEY!)
    
    this.httpsAgent = new https.Agent({
      cert,
      key,
      rejectUnauthorized: true,
    })
  }
  
  async createPayment(params: CreatePaymentParams): Promise<PaymentIntent> {
    if (!this.httpsAgent) {
      throw new Error('AppInTossPaymentProvider not initialized. Call initialize() first.')
    }
    
    // 1단계: 결제 생성
    const response = await fetch(
      `${this.baseUrl}/api-partner/v1/apps-in-toss/pay/make-payment`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNo: params.orderId,
          productDesc: params.productName,
          amount: params.amount,
          amountTaxFree: 0,
          isTestPayment: process.env.NODE_ENV !== 'production',
        }),
        // @ts-ignore - Node.js fetch with agent
        agent: this.httpsAgent,
      }
    )
    
    const data = await response.json()
    
    return {
      paymentId: data.payToken,
      orderId: params.orderId,
      // 앱인토스는 SDK에서 checkoutPayment() 호출
      clientSecret: data.payToken,
      status: 'pending',
    }
  }
  
  async confirmPayment(paymentId: string): Promise<PaymentResult> {
    // 3단계: 결제 실행
    const response = await fetch(
      `${this.baseUrl}/api-partner/v1/apps-in-toss/pay/execute-payment`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payToken: paymentId,
          isTestPayment: process.env.NODE_ENV !== 'production',
        }),
        // @ts-ignore
        agent: this.httpsAgent,
      }
    )
    
    const data = await response.json()
    
    return {
      paymentId,
      orderId: data.orderNo,
      status: data.resultCode === 'SUCCESS' ? 'success' : 'failed',
      amount: data.amount,
      currency: 'KRW',
      paidAt: new Date(),
    }
  }
  
  async refund(paymentId: string, amount?: number): Promise<RefundResult> {
    // 앱인토스 환불 API
    // POST /api-partner/v1/apps-in-toss/pay/cancel
  }
  
  async verifyWebhook(payload: string, signature: string): Promise<WebhookEvent> {
    // 앱인토스 웹훅 검증
  }
}
```

---

## Payment Service (비즈니스 로직)

```typescript
// src/app/tarot/_lib/services/payment.service.ts

export class PaymentService {
  private providers: Map<ProviderId, PaymentProvider>
  private initialized = false
  
  constructor() {
    this.providers = new Map()
  }
  
  /**
   * 서버 시작 시 초기화
   * Phase별로 프로바이더 추가
   */
  async initialize(): Promise<void> {
    if (this.initialized) return
    
    // Phase 1: 토스페이먼츠 (MVP)
    this.providers.set('toss', new TossPaymentProvider())
    
    // Phase 2: Polar (해외)
    // this.providers.set('polar', new PolarPaymentProvider())
    
    // Phase 3: 앱인토스 (토스 앱)
    // const appInToss = new AppInTossPaymentProvider()
    // await appInToss.initialize() // mTLS 초기화
    // this.providers.set('toss-app', appInToss)
    
    this.initialized = true
  }
  
  /**
   * 컨텍스트 기반 프로바이더 선택
   */
  getProvider(context: PaymentContext): PaymentProvider {
    switch (context) {
      case 'web':
        return this.providers.get('toss')!
      case 'global':
        return this.providers.get('polar')!
      case 'toss-app':
        return this.providers.get('toss-app')!
      default:
        throw new Error(`Unknown payment context: ${context}`)
    }
  }
  
  /**
   * 컨텍스트 자동 감지
   */
  detectContext(request: {
    userAgent?: string
    country?: string
    isTossApp?: boolean
  }): PaymentContext {
    // 토스 앱 내 WebView인지 확인
    if (request.isTossApp || request.userAgent?.includes('TossApp')) {
      return 'toss-app'
    }
    
    // 해외 사용자인지 확인
    if (request.country && request.country !== 'KR') {
      return 'global'
    }
    
    // 기본: 국내 웹
    return 'web'
  }
  
  /**
   * Luna 충전 결제 생성
   */
  async createLunaPayment(
    userId: string,
    packageId: string,
    context: PaymentContext
  ): Promise<PaymentIntent> {
    const pkg = LUNA_PACKAGES[packageId]
    const provider = this.getProvider(context)
    
    const orderId = `luna_${Date.now()}_${userId.slice(0, 8)}`
    const isGlobal = context === 'global'
    
    return provider.createPayment({
      orderId,
      productName: `Luna ${pkg.amount}개`,
      amount: isGlobal ? pkg.priceUSD : pkg.priceKRW,
      currency: isGlobal ? 'USD' : 'KRW',
      userId,
      metadata: { 
        packageId, 
        lunaAmount: String(pkg.amount),
        context,
      },
    })
  }
  
  /**
   * 결제 완료 처리 (웹훅 또는 콜백)
   * 모든 프로바이더에서 동일한 로직 사용
   */
  async handlePaymentSuccess(
    providerId: ProviderId,
    paymentId: string
  ): Promise<void> {
    const provider = this.providers.get(providerId)!
    const result = await provider.confirmPayment(paymentId)
    
    if (result.status === 'success') {
      // Luna 지급 (프로바이더 무관하게 동일)
      const { userId, packageId } = await this.getOrderMetadata(result.orderId)
      const pkg = LUNA_PACKAGES[packageId]
      await lunaService.purchase(userId, pkg.amount, result.orderId)
    }
  }
}
```

---

## 디렉토리 구조

```
src/app/tarot/_lib/payment/
├── types.ts                      # 공통 인터페이스 (PaymentProvider, etc.)
├── providers/
│   ├── index.ts                  # 프로바이더 export
│   ├── toss.provider.ts          # Phase 1: 토스페이먼츠
│   ├── polar.provider.ts         # Phase 2: Polar (해외)
│   └── app-in-toss.provider.ts   # Phase 3: 앱인토스
├── payment.service.ts            # 비즈니스 로직 (Luna 지급 등)
└── constants.ts                  # Luna 패키지 정의

src/app/api/tarot/payment/
├── webhook/
│   ├── toss/route.ts             # 토스페이먼츠 웹훅
│   ├── polar/route.ts            # Polar 웹훅
│   └── app-in-toss/route.ts      # 앱인토스 웹훅
├── create/route.ts               # 결제 생성 API
└── confirm/route.ts              # 결제 확인 API
```

---

## 프로바이더별 특이사항

### 토스페이먼츠 (Phase 1)
```typescript
// 표준 API Key 인증
const response = await fetch(url, {
  headers: {
    Authorization: `Basic ${Buffer.from(secretKey + ':').toString('base64')}`,
  },
})
```
- **인증**: API Key (간단)
- **SDK**: `@tosspayments/sdk`
- **웹훅**: HMAC 서명 검증

### Polar (Phase 2)
```typescript
// Next.js 어댑터 활용
import { Polar } from '@polar-sh/nextjs'

const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN,
})
```
- **인증**: Access Token
- **SDK**: `@polar-sh/nextjs`
- **웹훅**: Standard Webhooks 규격

### 앱인토스 (Phase 3)
```typescript
// mTLS 인증서 필수
const httpsAgent = new https.Agent({
  cert: fs.readFileSync(certPath),
  key: fs.readFileSync(keyPath),
})
```
- **인증**: mTLS 인증서 (복잡)
- **SDK**: 앱인토스 SDK
- **웹훅**: 별도 규격
- **주의**: `initialize()` 필수 호출

### 공통점
- `PaymentProvider` 인터페이스 동일
- Luna 지급 로직 공유
- DB 저장 로직 공유

---

## 구현 로드맵

### Phase 1 (MVP) - 토스페이먼츠
- [x] `PaymentProvider` 인터페이스 정의
- [x] `PaymentContext` 타입 정의 (web, global, toss-app)
- [ ] `TossPaymentProvider` 구현
- [ ] `PaymentService` 기본 로직
- [ ] 웹훅 엔드포인트 (`/api/tarot/payment/webhook/toss`)
- [ ] Luna 패키지 정의
- [ ] 결제 UI 컴포넌트 (충전 모달)

### Phase 2 (해외 확장) - Polar
- [ ] `PolarPaymentProvider` 구현
- [ ] 지역 감지 로직 (`detectContext`)
- [ ] 웹훅 엔드포인트 (`/api/tarot/payment/webhook/polar`)
- [ ] 해외 가격표 (USD)

### Phase 3 (토스 앱) - 앱인토스
- [ ] mTLS 인증서 설정
- [ ] `AppInTossPaymentProvider` 구현
- [ ] `initialize()` 호출 로직 (서버 시작 시)
- [ ] 웹훅 엔드포인트 (`/api/tarot/payment/webhook/app-in-toss`)
- [ ] 토스 앱 WebView 감지 로직

---

## 환경변수

```env
# Phase 1: 토스페이먼츠
TOSS_CLIENT_KEY=test_ck_xxx
TOSS_SECRET_KEY=test_sk_xxx

# Phase 2: Polar
POLAR_ACCESS_TOKEN=xxx

# Phase 3: 앱인토스
TOSS_APP_MTLS_CERT=/path/to/cert.pem
TOSS_APP_MTLS_KEY=/path/to/key.pem
```

---

## 다음 단계

1. ✅ MoR 선택 확정 (Polar)
2. 🔲 DB 스키마 설계 (Subtopic 5)
3. 🔲 MVP 구현 시작 (토스페이먼츠)

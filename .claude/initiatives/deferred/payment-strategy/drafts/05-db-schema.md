# Subtopic 5: DB 스키마 설계

## 상태: 🟡 설계 중

---

## 목표

1. **다중 프로바이더 지원**: 토스, Polar, 앱인토스
2. **결제/환불 추적**: 모든 결제 흐름 기록
3. **Luna 정합성**: 결제 완료 → Luna 지급 연결

---

## 컬렉션 구조

```
Firestore Collections
├── payments          # 결제 내역
├── refunds           # 환불 내역
├── luna_transactions # Luna 거래 내역 (기존)
└── tarot_profiles    # 사용자 Luna 잔액 (기존)
```

---

## Payment (결제)

### 스키마

```typescript
interface Payment {
  // === 식별자 ===
  id: string                    // Firestore 문서 ID
  userId: string                // 사용자 ID
  orderId: string               // 내부 주문 ID (luna_1234567890_abc123)
  
  // === 프로바이더 정보 ===
  provider: PaymentProvider     // 'toss' | 'polar' | 'toss-app'
  providerPaymentId: string | null  // 프로바이더 결제 ID (paymentKey, checkout.id 등)
  context: PaymentContext       // 'web' | 'global' | 'toss-app'
  
  // === 금액 ===
  amount: number                // 결제 금액
  currency: 'KRW' | 'USD'       // 통화
  lunaAmount: number            // 지급할 Luna 수량
  
  // === 상태 ===
  status: PaymentStatus         // pending → completed | failed | cancelled | refunded
  
  // === 메타데이터 ===
  packageId: string             // Luna 패키지 ID
  metadata?: Record<string, string>  // 추가 정보
  
  // === 시간 ===
  createdAt: Date
  completedAt: Date | null
  
  // === 환불 (역정규화) ===
  refundedAmount: number        // 환불된 총액 (부분환불 지원)
  refundedLuna: number          // 회수된 Luna
}
```

### 상태 흐름

```
pending ─┬→ completed ─→ refunded (부분/전체)
         │
         ├→ failed
         │
         └→ cancelled
```

### 인덱스

```
payments
├── (userId, createdAt DESC)     # 사용자별 결제 내역
├── (status, createdAt DESC)     # 상태별 조회
└── (orderId) UNIQUE             # 주문 ID로 조회
```

---

## Refund (환불)

### 스키마

```typescript
interface Refund {
  // === 식별자 ===
  id: string                    // Firestore 문서 ID
  paymentId: string             // 원결제 ID
  userId: string                // 사용자 ID
  
  // === 프로바이더 정보 ===
  provider: PaymentProvider     // 원결제와 동일
  providerRefundId: string | null  // 프로바이더 환불 ID
  
  // === 금액 ===
  amount: number                // 환불 금액
  currency: 'KRW' | 'USD'
  lunaAmount: number            // 회수할 Luna
  
  // === 상태 ===
  status: RefundStatus          // pending → completed | failed
  
  // === 사유 ===
  reason: string                // 환불 사유
  requestedBy: 'user' | 'admin' | 'system'
  
  // === 시간 ===
  createdAt: Date
  completedAt: Date | null
}
```

### 상태 흐름

```
pending ─┬→ completed
         │
         └→ failed
```

---

## Luna Transaction 연동

### 결제 완료 시

```typescript
// 1. Payment 상태 업데이트
payment.status = 'completed'
payment.completedAt = new Date()

// 2. Luna 지급 (LunaTransaction 생성)
await lunaService.purchase(userId, lunaAmount, orderId)
// → LunaTransaction { type: 'purchase', reason: 'Luna 충전 (orderId)' }
```

### 환불 완료 시

```typescript
// 1. Refund 상태 업데이트
refund.status = 'completed'
refund.completedAt = new Date()

// 2. Payment 환불액 업데이트
payment.refundedAmount += refund.amount
payment.refundedLuna += refund.lunaAmount

// 3. Luna 회수 (음수 거래)
await lunaService.spend(userId, lunaAmount, `환불 (${refundId})`)
// → LunaTransaction { type: 'spend', amount: -lunaAmount }
```

---

## Luna Package (상수)

```typescript
// src/app/tarot/_lib/payment/constants.ts

export const LUNA_PACKAGES = {
  'luna-10': {
    id: 'luna-10',
    amount: 10,
    priceKRW: 5000,
    priceUSD: 5,
    bonusPercent: 0,
  },
  'luna-50': {
    id: 'luna-50',
    amount: 55,  // 10% 보너스
    priceKRW: 20000,
    priceUSD: 20,
    bonusPercent: 10,
  },
  'luna-100': {
    id: 'luna-100',
    amount: 120,  // 20% 보너스
    priceKRW: 50000,
    priceUSD: 50,
    bonusPercent: 20,
  },
} as const

export type LunaPackageId = keyof typeof LUNA_PACKAGES
```

---

## 타입 정의 업데이트

```typescript
// src/app/tarot/_lib/types/db/payment.ts

export type PaymentProvider = 'toss' | 'polar' | 'toss-app'
export type PaymentContext = 'web' | 'global' | 'toss-app'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'cancelled' | 'refunded'
export type RefundStatus = 'pending' | 'completed' | 'failed'

export interface Payment {
  id: string
  userId: string
  orderId: string
  
  provider: PaymentProvider
  providerPaymentId: string | null
  context: PaymentContext
  
  amount: number
  currency: 'KRW' | 'USD'
  lunaAmount: number
  
  status: PaymentStatus
  
  packageId: string
  metadata?: Record<string, string>
  
  createdAt: Date
  completedAt: Date | null
  
  refundedAmount: number
  refundedLuna: number
}

export interface Refund {
  id: string
  paymentId: string
  userId: string
  
  provider: PaymentProvider
  providerRefundId: string | null
  
  amount: number
  currency: 'KRW' | 'USD'
  lunaAmount: number
  
  status: RefundStatus
  
  reason: string
  requestedBy: 'user' | 'admin' | 'system'
  
  createdAt: Date
  completedAt: Date | null
}
```

---

## 프로바이더별 ID 매핑

| Provider | providerPaymentId | 비고 |
|----------|-------------------|------|
| toss | paymentKey | 결제 위젯에서 반환 |
| polar | checkout.id | Checkout Session ID |
| toss-app | payToken | 앱인토스 결제 토큰 |

---

## 다음 단계

- [ ] payment.ts 타입 업데이트
- [ ] refund.ts 타입 생성
- [ ] 컬렉션 이름 추가
- [ ] 가격 정책 설계 (Subtopic 6)

# Subtopic 1: 토스페이먼츠 분석

## 상태: 🟡 리서치 완료, 논의 필요

---

## 요약

### 두 가지 옵션

| 옵션 | 토스페이먼츠 | 앱인토스 |
|------|-------------|----------|
| **타겟** | 일반 웹/앱 서비스 | 토스 앱 내 서비스 |
| **사용자 풀** | 직접 유입 필요 | 토스 3,000만 사용자 노출 |
| **인증** | API Key | mTLS 인증서 |
| **복잡도** | 낮음 | 높음 |
| **웹 독립** | ✅ 가능 | ❌ 토스 앱 전용 |

---

## 토스페이먼츠 JavaScript SDK v2

### 특징
- 공식 문서: https://docs.tosspayments.com/sdk/v2/js
- AI 기반 코드 생성 지원
- React, JavaScript 샘플 코드 제공

### 연동 방식
```typescript
import { TossPayments } from "@tosspayments/sdk"

const tossPayments = await TossPayments(clientKey)

// 결제위젯 초기화
const widgets = tossPayments.widgets({ customerKey })

// 금액 설정
await widgets.setAmount({ currency: "KRW", value: 50000 })

// UI 렌더링
await widgets.renderPaymentMethods({
  selector: "#payment-method",
  variantKey: "DEFAULT"
})

// 결제 요청
await widgets.requestPayment({
  orderId: "order_123",
  orderName: "Luna 350개",
  successUrl: `${window.location.origin}/payment/success`,
  failUrl: `${window.location.origin}/payment/fail`,
})
```

### 주요 메서드
| 메서드 | 설명 |
|--------|------|
| `widgets()` | 결제위젯 초기화 |
| `setAmount()` | 결제 금액 설정 |
| `renderPaymentMethods()` | 결제 UI 렌더링 |
| `requestPayment()` | 결제 요청 |

### 제한사항
- v2는 **웹 전용** (React Native, Flutter 미지원)
- 앱은 v1 SDK 또는 웹뷰 사용 필요

---

## 앱인토스

### 특징
- 토스 앱 내에서 서비스 운영
- 3,000만 토스 사용자 노출
- **mTLS 인증서 필수** (관리 복잡)

### 결제 방식
1. **토스페이 결제**: 일반 결제
2. **인앱 결제 (IAP)**: 앱스토어 우회

### MVP에서 제외하는 이유
1. mTLS 인증서 관리 복잡
2. 토스 앱 전용 (웹 독립 불가)
3. 초기 설정 비용 높음

### 향후 고려
- 토스 앱 출시 시점에 별도 연동
- 3,000만 사용자 노출 가치 있음

---

## MVP 결정

### ✅ 토스페이먼츠 SDK v2 선택

**이유:**
1. 연동 복잡도 낮음 (API Key 방식)
2. 풍부한 문서 및 샘플 코드
3. 웹 우선 개발에 적합
4. 수수료 ~3% (경쟁력 있음)

**구현 범위:**
- 결제위젯 UI 사용
- 웹훅 수신 (결제 완료 처리)
- Luna 지급 로직

---

## 논의 필요 항목

### Q1: 결제위젯 vs 직접 결제창

- **결제위젯**: 토스가 UI 제공, 빠른 연동
- **직접 결제창**: 커스텀 UI, 더 많은 제어

**추천**: 결제위젯 (MVP에서 빠른 연동 우선)

### Q2: 웹훅 vs 폴링

- **웹훅**: 실시간, 서버 구현 필요
- **폴링**: 간단, 실시간성 떨어짐

**추천**: 웹훅 (결제 완료 즉시 Luna 지급)

### Q3: 테스트 환경

- 토스 테스트 모드 사용
- 실결제 전 충분한 테스트 필요

---

## 다음 단계

1. ✅ 토스페이먼츠 선택 확정
2. 🔲 추상화 레이어 설계 (Subtopic 4)
3. 🔲 DB 스키마 설계 (Subtopic 5)
4. 🔲 실제 구현

---

## 참고 자료

- [리서치: 토스페이먼츠](../research/external/toss-payments.md)
- [토스페이먼츠 공식 문서](https://docs.tosspayments.com/)
- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)

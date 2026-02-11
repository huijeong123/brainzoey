# 토스페이먼츠 리서치

## 1. 토스페이먼츠 JavaScript SDK v2

### 개요
- 공식 문서: https://docs.tosspayments.com/sdk/v2/js
- 개발자 센터: https://developers.tosspayments.com/

### SDK 초기화
```javascript
import { TossPayments } from "@tosspayments/sdk"

const tossPayments = await TossPayments(clientKey)
```

### 주요 메서드
| 메서드 | 설명 |
|--------|------|
| `widgets()` | 결제위젯 초기화 |
| `setAmount()` | 결제 금액 설정 |
| `renderPaymentMethods()` | 결제 UI 렌더링 |
| `requestPayment()` | 결제 요청 |
| `destroy()` | 결제 UI 삭제 |

### 특징
- React, JavaScript 샘플 코드 제공
- AI 기반 코드 생성 지원
- v2는 아직 **React Native, Flutter 미지원** (웹만)

---

## 2. 앱인토스 (App in Toss)

### 개요
- 토스 앱 내에서 서비스를 운영하는 플랫폼
- **3,000만 토스 사용자**에게 노출 가능
- 개발자 센터: https://developers-apps-in-toss.toss.im/

### 결제 방식

#### A. 토스페이 결제 (일반 결제)
```
1. 결제 생성
   POST /api-partner/v1/apps-in-toss/pay/make-payment

2. 결제 인증 (SDK)
   checkoutPayment() - 사용자 인증

3. 결제 실행
   POST /api-partner/v1/apps-in-toss/pay/execute-payment
```

#### B. 인앱 결제 (IAP)
- SDK 1.1.3 버전 이상 필수
- 상품 목록 조회, 구매 요청, 주문 복원, 주문 조회
- 구매 복원 기능 필수 (기기 변경 대응)

### API 요구사항
- **mTLS 기반 Server-to-Server 통신 필수**
- mTLS 인증서 콘솔에서 발급
- 인증서 안전 보관 필요

### 2025년 업데이트
- 인앱 결제 등록 플로우 개선 (KYC 제거)
- 성과 대시보드 오픈
- LLMs 기능 지원
- Unity 플러그인 공식 지원
- CI/CD 자동 배포

### 지원 플랫폼
- Web
- React Native
- Unity
- Cocos

---

## 3. 비교: 토스페이먼츠 vs 앱인토스

| 항목 | 토스페이먼츠 | 앱인토스 |
|------|-------------|----------|
| **타겟** | 일반 웹/앱 서비스 | 토스 앱 내 서비스 |
| **사용자 풀** | 직접 유입 필요 | 토스 3,000만 사용자 |
| **인증** | 일반 API Key | mTLS 인증서 |
| **복잡도** | 낮음 | 높음 (mTLS 필수) |
| **플랫폼** | 웹 (v2), 앱 (v1) | 웹, RN, Unity, Cocos |

---

## 4. 🚨 핵심 질문: 토스페이먼츠 + 앱인토스 동시 사용

### Q1: 같이 사용할 수 있나?
**A: 예, 하지만 완전히 별도 연동이 필요합니다.**

| 항목 | 토스페이먼츠 | 앱인토스 |
|------|-------------|----------|
| API 도메인 | `api.tosspayments.com` | `pay-apps-in-toss-api.toss.im` |
| 인증 | API Key (Basic Auth) | **mTLS 인증서** |
| SDK | `@tosspayments/sdk` | 별도 SDK |
| 가입 | 온라인 | 파트너 신청 |

### Q2: 토스페이먼츠 셋업하면 앱인토스도 되나?
**A: 아니요, 완전히 별도입니다.**

- 다른 개발자 콘솔
- 다른 API 키/인증서
- 다른 웹훅 엔드포인트
- 다른 정산 체계

### Q3: 코드 공유 가능?
**A: 비즈니스 로직만 공유 가능**

```typescript
// 공유 가능 (추상화 레이어 위)
- Luna 지급 로직
- 결제 내역 저장
- 사용자 알림

// 별도 구현 필요
- API 호출 (다른 엔드포인트)
- 인증 처리 (API Key vs mTLS)
- 웹훅 검증 (다른 시그니처)
```

### Q4: 앱인토스 추가 셋업 비용?
**A: 상당히 높음**

| 항목 | 추가 작업 |
|------|----------|
| 서버 | mTLS 설정 (인증서 관리) |
| API | 별도 엔드포인트 구현 |
| SDK | 앱인토스 SDK 연동 |
| 웹훅 | 별도 핸들러 구현 |
| 테스트 | 토스 앱 환경 필요 |

### 결론

> **토스페이먼츠로 시작 → 앱인토스는 나중에 별도 연동**
> - 토스페이먼츠 연동이 앱인토스 연동을 대체하지 않음
> - 두 시스템은 독립적으로 운영
> - 추상화 레이어(PaymentProvider)로 비즈니스 로직 공유 가능

---

## 5. MVP 결정 포인트

### 토스페이먼츠 선택 시
- ✅ 빠른 연동 (표준 API Key)
- ✅ 풍부한 문서/샘플 코드
- ✅ 웹 우선이면 충분
- ❌ 토스 앱 내 노출 불가

### 앱인토스 선택 시
- ✅ 토스 3,000만 사용자 노출
- ✅ 인앱 결제 지원
- ❌ mTLS 인증서 관리 필요
- ❌ 초기 설정 복잡
- ❌ 토스 앱 전용 (웹 독립 불가)

### 추천
**MVP는 토스페이먼츠**로 시작:
1. 연동 복잡도 낮음
2. 웹 우선 개발에 적합
3. 나중에 앱인토스 추가 가능

앱인토스는 **토스 앱 출시 시점**에 별도 연동

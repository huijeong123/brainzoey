# 알림 채널 비교 리서치

> 리서치 일자: 2026-01-24

---

## 1. 채널별 파이프라인 개요

```mermaid
flowchart TB
    subgraph APP["Zenga App Server"]
        TRIGGER[알림 트리거]
        ROUTER[채널 라우터]
    end

    subgraph KOREA["국내 채널"]
        subgraph KAKAO["카카오톡"]
            AT[알림톡<br/>정보성 메시지]
            FT[친구톡<br/>마케팅 메시지]
        end
        subgraph SMS["문자"]
            SMS_MSG[SMS/LMS/MMS]
        end
    end

    subgraph GLOBAL["글로벌 채널"]
        subgraph EMAIL["이메일"]
            RESEND[Resend]
            SENDGRID[SendGrid]
            MAILCHIMP[Mailchimp<br/>Transactional]
            AWS_SES[AWS SES]
        end
        subgraph PUSH["웹 푸시"]
            FCM[Firebase FCM]
            ONESIGNAL[OneSignal]
        end
    end

    subgraph USER["사용자"]
        KAKAOTALK_APP[카카오톡 앱]
        PHONE[휴대폰]
        EMAIL_CLIENT[이메일 클라이언트]
        BROWSER[브라우저]
    end

    TRIGGER --> ROUTER
    ROUTER --> AT
    ROUTER --> FT
    ROUTER --> SMS_MSG
    ROUTER --> RESEND
    ROUTER --> SENDGRID
    ROUTER --> MAILCHIMP
    ROUTER --> AWS_SES
    ROUTER --> FCM
    ROUTER --> ONESIGNAL

    AT --> KAKAOTALK_APP
    FT --> KAKAOTALK_APP
    SMS_MSG --> PHONE
    RESEND --> EMAIL_CLIENT
    SENDGRID --> EMAIL_CLIENT
    MAILCHIMP --> EMAIL_CLIENT
    AWS_SES --> EMAIL_CLIENT
    FCM --> BROWSER
    ONESIGNAL --> BROWSER
```

---

## 2. 국내 채널 상세

### 2.1 카카오톡 메시지

#### 알림톡 vs 친구톡 비교

| 구분 | 알림톡 | 친구톡 |
|------|--------|--------|
| **용도** | 정보성 메시지 (주문, 결제, 배송 등) | 마케팅/광고성 메시지 |
| **수신 대상** | 채널 추가 불필요 | 채널 추가 필수 |
| **템플릿 심사** | 필수 (1-3일 소요) | 불필요 |
| **광고 포함** | 불가 | 가능 |
| **발송 제한** | 트랜잭션 기반 | 채널 친구에게만 |

#### 카카오톡 API 제공업체 가격 비교

| 업체 | 알림톡 단가 | 친구톡 단가 | 월 기본료 | 특징 |
|------|------------|------------|----------|------|
| **솔라피 (Solapi)** | 7~13원 | - | 무료 | 볼륨 할인 (100만건 이상 6.5원) |
| **다이렉트센드** | 7.5원~ | 13.5원~ | 무료 | 대체 문자 지원 |
| **알리고** | 8원~ | 15원~ | 무료 | 간편한 UI |
| **바로빌** | 9원~ | 15원~ | 무료 | 세금계산서 연동 |
| **카카오 공식** | 15원 (일반) | 20원 (타겟) | - | 직접 연동 필요 |

> 💡 **추천**: 솔라피 또는 다이렉트센드 (가격 경쟁력 + API 문서화)

#### 카카오 알림톡 연동 요구사항

```mermaid
flowchart LR
    subgraph SETUP["사전 준비 (1-2주)"]
        A[카카오 비즈니스<br/>채널 개설] --> B[발신 프로필<br/>등록]
        B --> C[API 제공업체<br/>계약]
        C --> D[템플릿 등록<br/>및 검수]
    end

    subgraph DEV["개발 (1-2주)"]
        E[API 연동<br/>개발] --> F[테스트<br/>발송]
        F --> G[운영<br/>배포]
    end

    D --> E
```

**템플릿 예시**:
```
[Zenga Tarot] 결제 완료

안녕하세요, #{고객명}님!
Luna #{금액}개 충전이 완료되었습니다.

결제금액: #{결제금액}원
결제일시: #{결제일시}

감사합니다.
```

---

### 2.2 SMS/LMS/MMS

| 구분 | SMS | LMS | MMS |
|------|-----|-----|-----|
| **글자 수** | 90bytes (한글 45자) | 2,000bytes (한글 1,000자) | 2,000bytes + 이미지 |
| **이미지** | 불가 | 불가 | 최대 3개 (합산 800KB) |
| **해외 발송** | 가능 | 불가 | 불가 |
| **단가 (NHN Cloud)** | ~9원 | ~30원 | ~100원 |

> ⚠️ **참고**: SMS는 카카오톡 대비 도달률은 높으나, 비용이 높고 사용자 경험이 떨어짐. 알림톡 실패 시 대체 발송용으로 적합.

---

## 3. 글로벌 이메일 서비스

### 3.1 Transactional Email 서비스 비교

| 서비스 | 무료 티어 | 유료 시작가 | 10만건 비용 | 특징 |
|--------|----------|------------|------------|------|
| **Resend** | 3,000건/월 (100건/일) | $20/월 (5만건) | ~$90 | React Email 지원, 개발자 친화적 |
| **SendGrid** | 100건/일 (~3,000/월) | $19.95/월 (10만건) | ~$19.95 | Twilio 인수, 안정적 |
| **Mailchimp Transactional** | 500건 (1회) | $20/월 (2.5만건) | ~$80 | 마케팅 통합, Mandrill 기반 |
| **AWS SES** | 3,000건/월 (12개월) | $0.10/1,000건 | ~$10 | 최저가, 설정 복잡 |

#### 서비스별 상세 비교

```mermaid
quadrantChart
    title 이메일 서비스 포지셔닝
    x-axis 저렴함 --> 고가
    y-axis 복잡함 --> 간편함
    quadrant-1 "추천 영역"
    quadrant-2 "고급 사용자"
    quadrant-3 "비추천"
    quadrant-4 "엔터프라이즈"

    Resend: [0.35, 0.85]
    SendGrid: [0.45, 0.70]
    AWS_SES: [0.15, 0.25]
    Mailchimp: [0.65, 0.60]
```

### 3.2 개발자 경험 (DX) 비교

| 서비스 | SDK 언어 | React Email | SMTP 지원 | 웹훅 | 문서 품질 |
|--------|---------|-------------|----------|------|----------|
| **Resend** | Node, Python, Go, Ruby, PHP, Elixir, Rust | ✅ 네이티브 | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| **SendGrid** | Node, Python, Go, Ruby, PHP, Java, C# | ❌ | ✅ | ✅ | ⭐⭐⭐⭐ |
| **Mailchimp** | Node, Python, PHP, Ruby | ❌ | ✅ | ✅ | ⭐⭐⭐ |
| **AWS SES** | AWS SDK (모든 언어) | ❌ | ✅ | ✅ (SNS) | ⭐⭐⭐ |

### 3.3 Resend 코드 예시

```typescript
import { Resend } from 'resend'
import { PaymentConfirmEmail } from '@/emails/payment-confirm'

const resend = new Resend(process.env.RESEND_API_KEY)

// React Email 컴포넌트로 발송
await resend.emails.send({
  from: 'Zenga Tarot <noreply@zenga.app>',
  to: user.email,
  subject: 'Luna 충전 완료',
  react: PaymentConfirmEmail({
    userName: user.name,
    amount: 350,
    price: 5000,
  }),
})
```

---

## 4. 웹 푸시 서비스

### 4.1 웹 푸시 서비스 비교

| 서비스 | 무료 티어 | 유료 시작가 | 특징 |
|--------|----------|------------|------|
| **Firebase FCM** | **무제한** | 무료 | Google 인프라, 설정 필요 |
| **OneSignal** | 10,000 구독자 | $19/월 + 사용량 | 올인원, 세그먼트 기능 |
| **Pusher Beams** | 1,000 구독자 | $29/월 | 실시간 특화 |

### 4.2 FCM vs OneSignal

| 구분 | Firebase FCM | OneSignal |
|------|-------------|-----------|
| **가격** | 완전 무료 | 무료 (10K 구독자) → 유료 |
| **설정 난이도** | 중간 | 쉬움 |
| **세그먼트** | 직접 구현 | 내장 |
| **A/B 테스트** | 직접 구현 | 내장 |
| **분석** | Firebase Analytics 연동 | 내장 |
| **이메일 통합** | ❌ | ✅ |

> 💡 **추천**: FCM (비용 0원, 이미 Firebase 사용 중)

---

## 5. 비용 시뮬레이션

### 5.1 시나리오별 월간 비용 예측

| 시나리오 | 월 발송량 | 알림톡 | 이메일 | 웹 푸시 | **총 비용** |
|----------|----------|--------|--------|---------|------------|
| **초기** (100 DAU) | 1,000건 | ₩10,000 | $0 (무료) | $0 (FCM) | **~₩10,000** |
| **성장기** (1,000 DAU) | 10,000건 | ₩100,000 | $0 (무료) | $0 (FCM) | **~₩100,000** |
| **안정기** (5,000 DAU) | 50,000건 | ₩400,000 | $20 (Resend Pro) | $0 (FCM) | **~₩430,000** |
| **성숙기** (10,000 DAU) | 100,000건 | ₩650,000 | $90 (Resend Scale) | $0 (FCM) | **~₩770,000** |

> 알림톡 단가: 솔라피 기준 (볼륨 할인 적용)

### 5.2 채널별 ROI 분석

```mermaid
xychart-beta
    title "채널별 비용 vs 도달률"
    x-axis ["알림톡", "SMS", "이메일", "웹 푸시"]
    y-axis "점수 (높을수록 좋음)" 0 --> 100
    bar [95, 70, 40, 60]
    line [20, 50, 90, 100]
```

| 채널 | 도달률 | 열람률 | 클릭률 | 건당 비용 | **ROI 점수** |
|------|--------|--------|--------|----------|-------------|
| 카카오 알림톡 | 98% | 80%+ | 15-30% | 7-13원 | ⭐⭐⭐⭐⭐ |
| SMS | 95% | 60% | 5-10% | 9-30원 | ⭐⭐⭐ |
| 이메일 | 95% | 20-30% | 2-5% | ~0원 | ⭐⭐⭐⭐ |
| 웹 푸시 | 70% | 10-20% | 5-15% | 0원 | ⭐⭐⭐⭐ |

---

## 6. 알림 유형별 채널 매핑

### 6.1 트랜잭션 알림

| 알림 유형 | 1순위 | 2순위 (대체) | 우선순위 |
|----------|-------|-------------|----------|
| 결제 완료 | 알림톡 | 이메일 | P0 (필수) |
| 환불 완료 | 알림톡 | 이메일 | P0 (필수) |
| 비밀번호 재설정 | 이메일 | - | P0 (필수) |
| 이메일 인증 | 이메일 | - | P0 (필수) |

### 6.2 서비스 알림

| 알림 유형 | 1순위 | 2순위 (대체) | 우선순위 |
|----------|-------|-------------|----------|
| 리딩 완료 | 웹 푸시 | 알림톡 | P1 (권장) |
| 저장된 리딩 리마인더 | 웹 푸시 | - | P2 (선택) |
| 무료 리딩 리셋 알림 | 웹 푸시 | - | P2 (선택) |

### 6.3 마케팅 알림

| 알림 유형 | 1순위 | 2순위 | 우선순위 |
|----------|-------|-------|----------|
| 프로모션/이벤트 | 친구톡 | 이메일 | P2 (선택) |
| 뉴스레터 | 이메일 | - | P3 (향후) |
| 새 기능 안내 | 웹 푸시 | 이메일 | P2 (선택) |

---

## 7. 권장 아키텍처

### 7.1 알림 파이프라인

```mermaid
flowchart TB
    subgraph TRIGGER["트리거"]
        API[API 호출]
        CRON[스케줄러]
        EVENT[이벤트 발생]
    end

    subgraph QUEUE["메시지 큐"]
        BULL[BullMQ / Redis]
    end

    subgraph ROUTER["채널 라우터"]
        PREF[사용자 선호 확인]
        FALLBACK[대체 채널 로직]
    end

    subgraph PROVIDERS["Provider 어댑터"]
        SOLAPI[Solapi<br/>알림톡/친구톡]
        RESEND_P[Resend<br/>이메일]
        FCM_P[FCM<br/>웹 푸시]
    end

    subgraph LOG["발송 로그"]
        DB[(Firestore)]
        RETRY[재시도 로직]
    end

    API --> QUEUE
    CRON --> QUEUE
    EVENT --> QUEUE

    QUEUE --> ROUTER
    PREF --> FALLBACK
    ROUTER --> PREF

    FALLBACK --> SOLAPI
    FALLBACK --> RESEND_P
    FALLBACK --> FCM_P

    SOLAPI --> DB
    RESEND_P --> DB
    FCM_P --> DB

    DB --> RETRY
    RETRY --> QUEUE
```

### 7.2 추천 기술 스택

| 계층 | 추천 | 대안 |
|------|------|------|
| **메시지 큐** | BullMQ (Redis) | Upstash QStash |
| **알림톡** | Solapi | 다이렉트센드 |
| **이메일** | Resend | SendGrid |
| **웹 푸시** | Firebase FCM | OneSignal |
| **템플릿** | React Email | MJML |
| **발송 로그** | Firestore | PostgreSQL |

---

## 8. 구현 우선순위

### Phase 1: MVP (필수)
1. ✅ 알림톡 연동 (결제/환불)
2. ✅ 이메일 연동 (비밀번호 재설정)
3. ✅ 발송 로그 저장

### Phase 2: 서비스 알림
4. 웹 푸시 연동 (FCM)
5. 리딩 완료 알림

### Phase 3: 마케팅
6. 친구톡 연동
7. 이메일 마케팅 (뉴스레터)
8. 사용자 알림 설정 UI

---

## 9. 참고 자료

### 국내 서비스
- [솔라피 가격 정책](https://solapi.dev/pricing/)
- [다이렉트센드 카카오 서비스](https://directsend.co.kr/index.php/kakao/message_service)
- [NHN Cloud SMS 요금](https://www.nhncloud.com/kr/pricing?c=Notification&s=SMS)
- [카카오 비즈니스 알림톡 가이드](https://kakaobusiness.gitbook.io/main/ad/infotalk)

### 글로벌 서비스
- [Resend Pricing](https://resend.com/pricing)
- [SendGrid Pricing](https://sendgrid.com/en-us/pricing)
- [Mailchimp Transactional Pricing](https://mailchimp.com/pricing/transactional-email/)
- [AWS SES Pricing](https://aws.amazon.com/ses/pricing/)
- [Firebase FCM](https://firebase.google.com/products/cloud-messaging)
- [OneSignal Pricing](https://onesignal.com/pricing)

# Payment Strategy Discussion

결제 시스템 확장 전략 및 MVP 설계 논의

---

## 문제 정의

타로 앱의 Luna 충전을 위한 결제 시스템이 필요하다. 현재는 MVP 단계로 빠른 출시가 중요하지만, 향후 해외 진출과 다양한 결제 수단 확장을 고려한 설계가 필요하다.

### 현재 상황
- Luna 충전 기능 미구현
- 결제 시스템 없음
- 타겟: 국내 사용자 우선, 향후 해외 확장

### 해결해야 할 질문
1. MVP에서 어떤 결제 시스템을 사용할 것인가?
2. 어떤 순서와 시점에 결제 시스템을 확장할 것인가?
3. 확장을 고려한 추상화 레이어를 어떻게 설계할 것인가?

---

## 목표

1. **MVP 빠른 출시**: 최소한의 개발 비용으로 결제 기능 구현
2. **확장성 확보**: 향후 다양한 결제 수단 추가 용이
3. **코드 재사용성**: 결제 시스템 변경 시 비즈니스 로직 영향 최소화
4. **비용 최적화**: 각 단계별 적절한 수수료 구조

---

## 로드맵 (확정)

```
Phase 1 (MVP) - 국내 웹
└── 토스페이먼츠 SDK v2
    └── 웹 결제 (결제위젯)
    └── 수수료: ~3%

Phase 2 (Growth) - 해외 확장
└── 이원화 전략
    ├── 국내: 토스페이먼츠 유지
    └── 해외: Polar (MoR)
        └── 수수료: 4% + $0.40
        └── 세금/환불/차지백 자동 처리

Phase 3 (토스 앱) - 앱인토스
└── 토스 앱 내 서비스 확장 시
    ├── 별도 mTLS 셋업
    ├── AppInTossPaymentProvider 구현
    └── 3,000만 토스 사용자 접근

Phase 4 (Scale) - 비용 최적화
└── 미국 법인 설립 후
    └── Stripe 직접 연동
    └── 수수료: 2.9% + $0.30
```

### 핵심 설계 원칙
- **PaymentProvider 추상화**: 모든 결제 시스템 동일 인터페이스
- **PaymentContext**: web / global / toss-app 컨텍스트 기반 라우팅
- **비즈니스 로직 공유**: Luna 지급, DB 저장은 프로바이더 무관

---

## Subtopics

| ID | Subtopic | Category | Status | Description |
|----|----------|----------|--------|-------------|
| 1 | [토스페이먼츠 분석](drafts/01-toss-payments.md) | implementation | ✅ done | 토스 결제 SDK v2 선택, App-in-Toss는 향후 |
| 2 | [이원화 전략](drafts/02-dual-strategy.md) | architecture | pending | 국내(토스) + 해외(MoR) 이원화 설계 |
| 3 | [MoR 선택](drafts/03-mor-selection.md) | architecture | 🟡 논의 중 | Polar 추천, AI/사람 관점 비교 완료 |
| 4 | [추상화 레이어 설계](drafts/04-abstraction-layer.md) | architecture | 🟡 설계 중 | PaymentProvider 인터페이스 설계 완료 |
| 5 | [DB 스키마 설계](drafts/05-db-schema.md) | implementation | pending | 결제/환불/크레딧 테이블 설계 |
| 6 | [가격 정책](drafts/06-pricing.md) | experience | pending | 크레딧 패키지, 지역별 가격 차별화 |

---

## 핵심 고려사항

### 토스페이먼츠 선택 이유 (MVP)
- [ ] 국내 시장 점유율
- [ ] 개발 편의성 (SDK 품질)
- [ ] App-in-Toss 시너지 가능성
- [ ] 수수료: ~3%

### MoR 선택 기준 (해외)
- [ ] 수수료 비교 (Paddle 5%, Polar 4%)
- [ ] API/웹훅 품질
- [ ] 한국 원화 정산 지원
- [ ] 구독 vs 일회성 결제 강점

### 이원화 시점
- [ ] 해외 사용자 비율 몇 % 이상일 때?
- [ ] 초기부터 MoR 연동 vs 나중에 추가?

### 추상화 수준
- [ ] PaymentProvider 인터페이스 (국내/해외 통합)
- [ ] 공통 결제 상태 관리
- [ ] 웹훅 핸들링 통합
- [ ] 크레딧 시스템과 결제 분리

---

## 수익화 모델

### 크레딧 기반이 유리한 이유

1. **일회성 결제** → MoR 5% 부담이 구독보다 가벼움
2. **이탈 리스크 감소** → 유저 이탈해도 이미 매출 확보
3. **글로벌 가격 차별화** 용이

### 가격 티어 (초안)

| 상품 | 한국 | 글로벌 | Luna |
|------|------|--------|------|
| 무료 | - | - | 일 2회 무료 리딩 |
| 패키지 1 | ₩1,100 | $0.99 | 50 Luna |
| 패키지 2 | ₩5,500 | $4.99 | 350 Luna |
| 패키지 3 | ₩11,000 | $9.99 | 800 Luna |
| 패키지 4 | ₩22,000 | $19.99 | 1800 Luna |

*기존 Luna spec 기준, 가격 정책은 별도 논의 필요*

---

## 결정 사항

| 날짜 | 결정 | 근거 | 관련 Subtopic |
|------|------|------|---------------|
| - | - | - | - |

---

## 다음 단계

1. **Subtopic 1: 토스페이먼츠 분석** 시작
   - 토스 결제 SDK/API 문서 리서치
   - App-in-Toss 결제 기능 확인
   
2. 리서치 후 각 Subtopic 논의 진행

---

## 참고 자료

### 내부 문서
- [Luna System Spec](../../../src/app/tarot/_docs/03-features/luna/spec.md)
- [Payment Flow](../../../src/app/tarot/_docs/03-features/luna/payment.md)

### 리서치 완료
- [MoR 개요](research/external/mor-overview.md) - MoR 개념, 이원화 전략
- [토스페이먼츠 분석](research/external/toss-payments.md) - SDK v2, App-in-Toss 비교
- [MoR 비교](research/external/mor-comparison.md) - Paddle vs LemonSqueezy vs Polar
- [Polar 한국 우려사항](research/external/polar-korea-concerns.md) - 한국 지원, 문제 사례 분석

### 외부 링크
- [토스페이먼츠 공식 문서](https://docs.tosspayments.com/)
- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)
- [Polar](https://polar.sh) | [LemonSqueezy](https://lemonsqueezy.com) | [Paddle](https://paddle.com)

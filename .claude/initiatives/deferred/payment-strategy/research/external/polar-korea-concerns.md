# Polar 한국 적용 우려사항 리서치

## 리서치 일자: 2026-01-22

---

## 1. 한국 지원 현황 ✅

### 공식 지원 확인됨
> "Korean founders can now accept global payments and receive payouts directly to Korean bank accounts"
> — [Sabo Blog](https://getsabo.com/blog/polar-payments-korea)

| 항목 | 지원 여부 |
|------|----------|
| 한국 판매자 등록 | ✅ 지원 |
| 한국 은행 계좌 정산 | ✅ 지원 |
| KRW 정산 | ✅ 지원 |
| 최소 정산 금액 | $40 USD 상당 |

### 왜 의미있나?
- **Stripe는 한국 판매자 미지원** → Polar가 대안
- Polar는 Stripe Connect Express 기반이지만, MoR로서 한국 판매자 지원

---

## 2. 정산 프로세스

### 구조
```
구매자 결제 → Polar (MoR) → Polar Balance → 수동 출금 요청 → Stripe Connect → 한국 은행
```

### 수수료 구조
| 항목 | 수수료 |
|------|--------|
| Polar 수수료 | 4% + $0.40 |
| 해외 카드 추가 | +1.5% |
| 구독 추가 | +0.5% |
| Stripe 정산 수수료 | $2/월 + 0.25% + $0.25/건 |

### 정산 최소 금액
| 통화 | 최소 금액 |
|------|----------|
| USD | $10 |
| EUR | $13 |
| KRW | $40 상당 |

---

## 3. 알려진 문제점

### A. 계정 검토 지연
- **첫 정산 전 KYC 필수** (평균 1주 소요)
- 주말/공휴일 시 지연 가능

### B. 환불 정책 주의
> "Polar reserves the right to issue refunds within 60 days of purchase at their discretion to reduce chargebacks"

- **60일 이내 임의 환불 가능** (차지백 방지 목적)
- 판매자의 "no refund" 정책 무시될 수 있음

### C. 차지백 비용
- **$15/건** (카드사 수수료, 결과와 무관)
- 차지백율 0.7% 초과 시 계정 정지 가능

### D. PayPal 제한
- Polar는 Stripe 기반
- **PayPal 지원은 EU/스위스/UK만**
- 한국 고객은 카드 결제만 가능

---

## 4. 경쟁사 문제 사례 비교

### LemonSqueezy 문제 (2024년)
> 태국 사업자 검증 문제: 사업자 ID가 계속 거부됨, 10월까지 해결 안 됨

- **비영어권 사업자 검증 지연** 사례 존재
- Stripe 인수 이후에도 개선 안 됨

### Polar 관련
- 현재까지 **심각한 문제 사례 검색 안 됨**
- 상대적으로 신생 서비스라 사례 자체가 적음
- Trustpilot 리뷰 3개 (3.5점) - 샘플 부족

---

## 5. 리스크 평가

### 🟢 낮은 리스크
| 항목 | 이유 |
|------|------|
| 한국 지원 | 공식 지원 확인됨 |
| 기술 품질 | TypeScript-first, 좋은 문서 |
| 비용 | 경쟁사 대비 20% 저렴 |

### 🟡 중간 리스크
| 항목 | 이유 |
|------|------|
| 서비스 성숙도 | 2024년 펀딩, 상대적 신생 |
| 한국어 지원 | 없음 (영어만) |
| 첫 정산 지연 | KYC 1주 소요 |

### 🟠 주의 필요
| 항목 | 이유 |
|------|------|
| 60일 환불 정책 | 임의 환불 가능 |
| 차지백 정책 | $15/건, 0.7% 초과 시 정지 |
| PayPal 미지원 | 한국은 카드만 |

---

## 6. 한국 적용 시 우려사항 정리

### Q: 정산이 안 될 수 있나?
**A: 낮은 가능성**
- 한국 은행 계좌 정산 공식 지원
- Stripe Connect Express 통해 처리

### Q: 계정이 갑자기 정지될 수 있나?
**A: 중간 가능성**
- 차지백율 0.7% 초과 시 가능
- 고객 불만 관리 중요

### Q: 환불 분쟁 시 불리할 수 있나?
**A: 높은 가능성**
- MoR 특성상 Polar가 최종 결정권
- 60일 이내 임의 환불 가능

### Q: 고객 지원이 느릴 수 있나?
**A: 중간 가능성**
- 영어 지원만
- 시차 문제 (한국 낮 = 미국/EU 밤)

---

## 7. 결론 및 추천

### Polar 선택 시 주의사항

1. **초기 KYC 1주 여유** 두고 가입
2. **환불 정책 명확히 공지** (60일 정책 고려)
3. **차지백 관리 철저** (고객 문의 빠른 대응)
4. **정산 주기 모니터링** (첫 정산 확인)

### 대안 검토가 필요한 경우

- PayPal 결제 필수 시 → **LemonSqueezy/Paddle**
- 한국어 지원 필수 시 → **국내 PG만 사용**
- 리스크 회피 중시 시 → **LemonSqueezy** (더 검증됨)

### 최종 의견

> **Polar는 한국에서 사용 가능하며, 현재까지 심각한 문제 사례는 발견되지 않음.**
> 다만 신생 서비스이므로 소액 테스트 후 확장 권장.

---

## 참고 링크

- [Polar 지원 국가](https://polar.sh/docs/merchant-of-record/supported-countries)
- [Polar 정산 문서](https://polar.sh/docs/features/finance/payouts)
- [Sabo - Polar 한국 지원 발표](https://getsabo.com/blog/polar-payments-korea)

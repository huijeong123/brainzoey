# MoR 서비스 비교: Paddle vs LemonSqueezy vs Polar

## 요약 비교표

| 항목 | Paddle | LemonSqueezy | Polar |
|------|--------|--------------|-------|
| **수수료** | 5% + $0.50 | 5% + $0.50 | **4% + $0.40** |
| **API 품질** | 우수 | 기본 | **최고** |
| **웹훅** | 우수 | 제한적 | **우수** |
| **개발자 경험** | 좋음 | 심플 | **최고** |
| **오픈소스** | ❌ | ❌ | **✅** |
| **타겟** | Enterprise | SMB | Developer-first |

---

## Polar (추천)

### 장점
- **20% 저렴**: 4% + $0.40 (vs 5% + $0.50)
- **6줄 통합**: 최소 코드로 연동
- **TypeScript-first**: 타입 안전성
- **오픈소스**: 코드 투명성, 커스터마이징 가능
- **API-first 플랫폼**: 커스텀 경험 구축 용이
- **Standard Webhooks 규격**: 서명 검증, 타입 페이로드
- **프레임워크 어댑터**: Next.js, BetterAuth, Laravel

### 웹훅
- Standard Webhooks 스펙 준수
- 빌트인 서명 검증
- Fully typed payloads
- Slack/Discord 포맷 지원
- 자동 재시도

### 적합 대상
- 개발자 중심 팀
- 커스텀 빌링 경험 필요
- 비용 민감

---

## LemonSqueezy

### 장점
- 심플한 설정
- 빠른 시작
- 디지털 상품 특화
- 깔끔한 UI/UX

### 단점
- 제한적 프로그래매틱 컨트롤
- 기본적인 웹훅 (이벤트 타입 제한)
- 구독 유연성 낮음

### SDK 지원
- JavaScript (공식)
- Laravel (공식)
- Go, Ruby, Rust, Swift, Python, PHP, Elixir, Java (커뮤니티)

### Rate Limit
- 300 API calls/분

### 적합 대상
- 빠른 MVP
- 비개발자 팀
- 단순한 디지털 상품

---

## Paddle

### 장점
- MoR 분야 리더
- 포괄적인 문서
- 200개국 세금 처리
- 구독 빌링 강점
- Enterprise 지원

### 단점
- 설정 복잡
- 비용 높음 (소규모에 불리)

### 웹훅
- 상세한 문서
- 구독 라이프사이클 이벤트 가이드
- 서명 검증 지원

### 적합 대상
- Enterprise 규모
- 복잡한 구독 모델
- 글로벌 세금 규정 중요

---

## 추천: Polar

### 이유
1. **비용 효율**: 20% 저렴
2. **개발자 경험**: TypeScript-first, Next.js 어댑터
3. **오픈소스**: 투명성, 벤더 락인 낮음
4. **API 품질**: 풍부한 API, 표준 웹훅
5. **확장성**: Enterprise까지 스케일

### 고려사항
- 상대적으로 신생 (vs Paddle/LemonSqueezy)
- 한국어 문서 없음 (영어만)
- 한국 원화 정산 확인 필요

---

## 참고 링크

- Polar: https://polar.sh
- LemonSqueezy: https://lemonsqueezy.com
- Paddle: https://paddle.com

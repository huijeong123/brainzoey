# AI 로깅 및 비용 계산 설계 요약

## 완료된 설계 문서

### 1. AI 로깅 아키텍처
**파일**: `research/ai-logging-architecture.md`

**핵심 내용**:
- LoggingAIProvider 래퍼 패턴
- AIServiceFactory 수정으로 자동 로깅
- 모든 AI 호출에 투명하게 적용

**구현 상태**: ✅ 완료
- `LoggingAIProvider` 클래스 생성
- `AIServiceFactory.getProvider()` 수정
- 컨텍스트 전달 지원

### 2. PostHog vs Firestore 전략
**파일**: `research/posthog-vs-firestore-strategy.md`

**핵심 내용**:
- **PostHog**: 사용자 행동 분석 (클라이언트 이벤트)
- **Firestore**: 비즈니스 메트릭 (서버 사이드 로깅)
- 이중 로깅 전략

**데이터 분류**:
- PostHog: 가입, 결제, 스프레드 활용, 페이지뷰
- Firestore: AI 비용, 결제 수수료, 유저 통계, 리뷰/신고

### 3. 비용 계산 공식
**파일**: `research/cost-calculation-formula.md`

**핵심 내용**:
- AI 비용: 모델별 가격 × 토큰 수
- 결제 수수료: 결제 금액 × 수수료율
- 총 비용 = AI 비용 + 결제 수수료 + 인프라 비용
- 순이익 = 수익 - 총 비용
- 마진율 = (순이익 / 수익) × 100

**구현 상태**: ✅ 완료
- `PAYMENT_FEE_RATES` 설정 파일
- `CostCalculationService` 구현
- 손익분기점 계산 함수

### 4. 구현 가이드
**파일**: `research/ai-logging-implementation-guide.md`

**핵심 내용**:
- 현재 상황 분석
- 옵션 A: 직접 로깅 추가 (단기)
- 옵션 B: Provider 래퍼 전환 (장기)
- 권장: 하이브리드 접근

## 구현 완료 항목

### ✅ 완료
1. **LoggingAIProvider** - AI Provider 래퍼
2. **AIServiceFactory 수정** - 자동 로깅 적용
3. **결제 수수료 설정** - `payment-fees.ts`
4. **비용 계산 서비스** - `CostCalculationService`
5. **Payment 타입 확장** - `fee`, `netAmount` 필드 추가
6. **Payment 서비스 수정** - 결제 생성 시 수수료 자동 계산
7. **Payment Repository 확장** - `findPayingUserIds()` 메서드
8. **AdminAnalyticsService 개선** - 결제 유저 수 계산

### ⏳ 진행 중
1. **기존 AI 엔드포인트 로깅 추가**
   - interpretation: Gemini SDK → usage 추출 후 로깅
   - follow-up: Anthropic 스트리밍 → usage 추출 후 로깅
   - refine-question: Gemini SDK → usage 추출 후 로깅

## 다음 단계

### 즉시 적용 가능
1. 각 AI 엔드포인트에 로깅 코드 추가
2. Payment 생성 시 수수료 자동 계산 (이미 적용됨)

### 장기 개선
1. 모든 AI 호출을 AIServiceFactory로 전환
2. Anthropic Provider 추가
3. 스트리밍 응답에서 usage 정보 추출 개선

## 참고 문서
- `research/ai-logging-architecture.md` - 아키텍처 설계
- `research/posthog-vs-firestore-strategy.md` - 데이터 분담 전략
- `research/cost-calculation-formula.md` - 비용 계산 공식
- `research/ai-logging-implementation-guide.md` - 구현 가이드
- `research/implementation-plan.md` - 구현 계획

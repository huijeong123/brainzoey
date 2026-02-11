# AI 로깅 및 비용 계산 구현 계획

## 완료된 설계

### 1. AI 공통 로깅 아키텍처 ✅
- **문서**: `research/ai-logging-architecture.md`
- **핵심**: LoggingAIProvider 래퍼 패턴
- **장점**: 새로운 AI 엔드포인트 추가 시 자동 로깅

### 2. PostHog vs Firestore 전략 ✅
- **문서**: `research/posthog-vs-firestore-strategy.md`
- **핵심**: 이중 로깅 (PostHog: 사용자 행동, Firestore: 비즈니스 메트릭)

### 3. 비용 계산 공식 ✅
- **문서**: `research/cost-calculation-formula.md`
- **핵심**: AI 비용 + 결제 수수료 + 인프라 비용 = 총 비용

## 구현 상태

### ✅ 완료
1. **LoggingAIProvider** (`src/shared/libs/ai/providers/logging.provider.ts`)
   - AI Provider 래퍼 구현
   - 자동 로깅 기능

2. **AIServiceFactory 수정** (`src/shared/libs/ai/factory.ts`)
   - `getProvider()` 메서드에 로깅 래퍼 적용
   - 컨텍스트 전달 지원

3. **결제 수수료 설정** (`src/features/admin/config/payment-fees.ts`)
   - 결제 수단별 수수료율
   - 수수료 계산 함수

4. **비용 계산 서비스** (`src/features/admin/services/cost-calculation.service.ts`)
   - AI 비용 계산
   - 결제 수수료 계산
   - 비용 구성 분석
   - 수익성 분석
   - 손익분기점 계산

### 🔄 진행 중
1. **기존 AI 호출 코드 마이그레이션**
   - 현재: `getModel()` 직접 사용 (Gemini SDK)
   - 목표: AIServiceFactory 사용으로 전환

### 📋 TODO
1. **interpretation 엔드포인트 마이그레이션**
   - Gemini SDK 직접 사용 → AIServiceFactory 사용
   - 로깅 컨텍스트 전달

2. **follow-up 엔드포인트 마이그레이션**
   - Anthropic SDK 직접 사용 → AIServiceFactory 사용
   - 스트리밍 응답에서 usage 정보 추출

3. **refine-question 엔드포인트 마이그레이션**
   - Gemini SDK 직접 사용 → AIServiceFactory 사용

4. **결제 수수료 자동 계산**
   - Payment 생성 시 수수료 자동 계산
   - `netAmount` 필드 자동 설정

5. **비용 분석 API 확장**
   - 수익성 분석 엔드포인트
   - 손익분기점 계산 API

## 마이그레이션 전략

### 옵션 A: 점진적 마이그레이션 (권장)
1. 새로운 AI 호출은 AIServiceFactory 사용
2. 기존 엔드포인트는 점진적으로 마이그레이션
3. 로깅은 선택적으로 추가

### 옵션 B: 전체 마이그레이션
1. 모든 AI 호출을 AIServiceFactory로 전환
2. 한 번에 모든 엔드포인트 수정
3. 테스트 후 배포

**권장: 옵션 A (점진적)**

## 다음 단계

1. **Anthropic Provider 추가** (필요 시)
   - `src/shared/libs/ai/providers/anthropic.ts`
   - AIServiceFactory에 등록

2. **기존 엔드포인트 마이그레이션**
   - interpretation: Gemini SDK → AIServiceFactory
   - follow-up: Anthropic SDK → AIServiceFactory
   - refine-question: Gemini SDK → AIServiceFactory

3. **로깅 컨텍스트 전달**
   - 각 API 엔드포인트에서 userId, sessionId 추출
   - AIServiceFactory.getProvider() 호출 시 전달

4. **비용 분석 대시보드 확장**
   - 수익성 차트 추가
   - 손익분기점 표시
   - 모델별 수익성 비교

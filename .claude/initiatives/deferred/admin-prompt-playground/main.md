# Admin Prompt Playground

## 문제 정의

타로 리딩 V2의 AI 프롬프트를 개선하려면 현재 다음과 같은 문제가 있음:

1. **테스트 어려움**: 실제 리딩 flow를 거쳐야만 프롬프트 결과를 볼 수 있음
2. **반복 비용**: 매번 결제/카드 선택 등 전체 flow를 거쳐야 함
3. **비교 불가**: 프롬프트 변경 전후 결과를 비교하기 어려움
4. **템플릿 수정 어려움**: 코드를 직접 수정해야 템플릿 변경 가능
5. **추출 불가**: 테스트 결과를 구조화된 형태로 내보낼 수 없음
6. **파라미터 조정 불가**: 모델, temperature 등을 변경하며 테스트하기 어려움

## 목표

Admin에서 타로 리딩 프롬프트를 **빠르게 테스트하고 개선**할 수 있는 Playground 기능 구현

### 핵심 기능 (MVP)

1. **입력 시뮬레이션**: 질문, 스프레드, 카드, 상담사를 직접 선택
2. **AI 설정 조정**: 모델 선택, temperature, max_tokens 등 파라미터 수정
3. **템플릿 편집**: 프롬프트 템플릿을 UI에서 직접 수정 (버전 관리)
4. **실제 리딩 경험**: 선택 후 실제 유저와 동일한 채팅 해석 경험
5. **결과 추출**: 입력/설정/응답/비용을 순서 보존 JSON으로 추출
6. **비교 기능**: 이전 테스트 불러와서 결과 비교

## Subtopics

| # | Subtopic | Category | Owner | Status | 설명 |
|---|----------|----------|-------|--------|------|
| 01 | 현재 AI 아키텍처 분석 | research | ai | **done** | reading v2의 AI 통합 구조, 프롬프트 템플릿 위치, 토큰 계산 방식 파악 |
| 02 | 테스트 입력 UI 설계 | architecture | ai | pending | 질문/스프레드/카드/상담사 선택 + 정보 조회 UI |
| 03 | AI 설정 및 파라미터 | architecture | ai | pending | 모델 선택, temperature, max_tokens 등 조정 UI 및 API 연동 |
| 04 | 프롬프트 템플릿 관리 | architecture | ai+human | pending | 템플릿 저장/편집/버전관리 방식 결정 |
| 05 | 리딩 시뮬레이션 구현 | implementation | ai | pending | 실제 리딩 flow 재사용, Admin 모드 (결제 스킵) |
| 06 | 결과 추출 및 비용 산정 | implementation | ai | pending | JSON 추출, 토큰/비용 계산, 내보내기 |
| 07 | 비교 및 히스토리 | experience | ai | pending | 이전 테스트 불러오기, 동일 입력 재실행, 결과 비교 |
| 08 | 공통 인프라 인터페이스 | architecture | ai | pending | CLI Agent에서도 소비 가능한 API 설계 (→ [별도 initiative](../ai-agent-prompt-workflow/main.md)) |

## 세부 기능 정의

### 결과 추출 JSON 구조 (예시)
```json
{
  "id": "test-xxx",
  "createdAt": "2025-01-28T...",
  "input": {
    "question": "...",
    "spread": { "id": "...", "name": "...", "cardCount": 3 },
    "cards": [
      { "position": 0, "cardId": "...", "name": "...", "isReversed": false }
    ],
    "counselor": { "id": "...", "name": "...", "style": "..." }
  },
  "aiConfig": {
    "model": "claude-3-5-sonnet-20241022",
    "temperature": 0.7,
    "maxTokens": 4096,
    "templateVersion": "v1.2.0",
    "templateSnapshot": "..."
  },
  "messages": [
    { "order": 1, "type": "card_reveal", "cardIndex": 0, ... },
    { "order": 2, "type": "ai_interpretation", "content": "...", ... },
    { "order": 3, "type": "user_question", "content": "...", ... }
  ],
  "cost": {
    "inputTokens": 1234,
    "outputTokens": 5678,
    "totalTokens": 6912,
    "estimatedCostUSD": 0.0123
  }
}
```

### 비교 기능
- 이전 테스트 결과 목록 표시
- "동일 입력으로 재실행" 버튼
- 두 결과를 나란히 비교 (side-by-side)
- 토큰/비용 차이 하이라이트

## 결정 필요 사항

1. **템플릿 저장 위치**: DB vs 파일 시스템? 버전 관리?
2. **테스트 결과 저장**: Firestore 별도 컬렉션? 로컬 스토리지?
3. **권한 관리**: 어떤 Admin 사용자가 접근 가능?

## 향후 확장 (참고용)

> 아래 내용은 MVP 이후 확장 시 참고. 현재 스코프 아님.

### LLM-as-a-Judge 평가 시스템
- AI가 출력 품질을 자동 평가 (G-Eval 방식)
- 타로 도메인 특화 메트릭: 관련성, 공감, 카드 정확성, 톤 일관성
- 참고: [LLM Evaluation Metrics](https://www.confident-ai.com/blog/llm-evaluation-metrics-everything-you-need-for-llm-evaluation)

### A/B 테스트 프레임워크
- 동시 실행으로 모델 변경 영향 최소화
- 통계적 유의성 계산
- 참고: [Langfuse A/B Testing](https://langfuse.com/docs/prompt-management/features/a-b-testing)

### 테스트 셋 관리
- 표준 입력 조합 저장
- 회귀 테스트 자동화

## 관련 문서

### 내부 코드
- Reading V2 Machine: `src/features/tarot-reading/machine/reading.machine.ts`
- AI Interpretation API: `src/app/api/tarot/interpretation/route.ts`
- Admin 기존 구조: `src/app/(admin)/admin/`
- AI Factory: `src/shared/libs/ai/factory.ts`

### 연구 문서
- [LLM 테스트 방법론 연구](./research/study/01-llm-testing-methodology.md)

## 진행 상태

- **Phase**: initiate
- **Created**: 2025-01-28
- **Updated**: 2025-01-28

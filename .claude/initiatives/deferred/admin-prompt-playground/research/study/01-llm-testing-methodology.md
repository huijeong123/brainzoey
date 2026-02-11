# LLM 프롬프트 테스트 방법론 연구

## 조사일: 2025-01-28

---

## 1. LLM 평가 핵심 접근법

### 1.1 LLM-as-a-Judge
다른 LLM(또는 동일 모델)을 사용하여 출력 품질을 평가하는 방식.
- **G-Eval**: 대표적인 프레임워크, Chain-of-thought 기반 평가
- 장점: 인간 판단과 높은 상관관계, 자동화 가능
- 단점: 평가 모델의 편향 가능성, 비용 추가

> 💡 **적용 아이디어**: 테스트 결과에 "AI 품질 점수" 자동 부여 기능

### 1.2 핵심 평가 메트릭

| 카테고리 | 메트릭 | 설명 |
|----------|--------|------|
| **정확성** | Precision, Recall, F1 | 정답 대비 정확도 |
| **유사성** | BLEU, ROUGE | 참조 텍스트와 단어 중복도 |
| **관련성** | Relevance Score | 질문에 적절한 응답인지 |
| **CCR** | Correction-to-Completion Ratio | 수정 필요 없이 완료된 비율 |

> 💡 **적용 아이디어**: 타로 해석에서는 "관련성"과 "톤 일관성"이 핵심

### 1.3 Dynamic Prompt Testing
실제 사용자 상호작용을 모방한 진화하는 시나리오로 테스트.
- 복잡한 다층 쿼리 대응력 평가
- 모호한 프롬프트 처리 능력

> 💡 **적용 아이디어**: 다양한 질문 유형별 테스트 셋 구성

---

## 2. A/B 테스트 프레임워크

### 2.1 주요 도구 비교

| 도구 | 특징 | 비용 |
|------|------|------|
| **[Langfuse](https://langfuse.com/docs/prompt-management/features/a-b-testing)** | 버전 라벨링, 성능 메트릭 자동 추적 | 오픈소스/유료 |
| **[Braintrust](https://www.braintrust.dev/articles/ab-testing-llm-prompts)** | CI/CD 통합, GitHub Action 지원 | 유료 |
| **[Promptfoo](https://github.com/promptfoo/promptfoo)** | CLI 기반, Red teaming, 선언적 설정 | 오픈소스 |
| **[PostHog](https://posthog.com/tutorials/llm-ab-tests)** | 제품 분석 통합, Feature Flag | 오픈소스/유료 |
| **[PromptLayer](https://www.promptlayer.com/)** | 비개발자 친화적, 히스토리 기반 평가 | 유료 |

### 2.2 A/B 테스트 핵심 고려사항

1. **High Variance 문제**
   - LLM 출력은 분산이 큼
   - 통계적 유의성 확보를 위해 예상보다 큰 샘플 필요
   - Power Analysis로 필요 샘플 사이즈 사전 계산

2. **모델 변경 문제**
   - API 뒤의 모델 가중치가 변경될 수 있음
   - 테스트 중 컨트롤 그룹 성능이 변하면 비교 무효

3. **권장 워크플로우**
   ```
   Log → Experiment → Evaluate → Deploy
   ```

> 💡 **적용 아이디어**: 동일 입력 비교 시 "동시 실행" 옵션으로 모델 변경 영향 최소화

---

## 3. 대화형 AI 특화 평가

### 3.1 대화형 AI의 어려움
- 컨파운딩 변수가 많음
- 명확한 input-output 관계 없음
- 턴이 증가할수록 복잡도 기하급수적 증가

### 3.2 핵심 메트릭

| 메트릭 | 설명 |
|--------|------|
| **Success Rate** | 대화 목표 달성 비율 |
| **Failure Patterns** | AI가 일관되게 실패하는 지점 |
| **Edge Case Handling** | 어려운 페르소나/상황 처리 능력 |
| **Turn-level Quality** | 각 턴별 응답 품질 |

> 💡 **적용 아이디어**: 타로 채팅에서 "카드별 해석 품질", "종합 해석 연결성" 평가

### 3.3 시스템 프롬프트 설계 원칙

1. **역할 정의**: AI의 페르소나와 목표 명확히
2. **단계별 지침**: 특정 태스크의 step-by-step 가이드
3. **가드레일**: 하지 말아야 할 것들 명시
4. **도구 허용**: 사용 가능한 기능/정보 정의

---

## 4. Prompt Playground 설계 패턴

### 4.1 OpenAI Playground 패턴
- **System/User 분리**: 톤/역할은 System, 태스크는 User
- **Placeholder 사용**: `{user_goal}` 같은 변수로 동적 입력 분리
- **버전 관리**: Prompt ID로 최신 버전 자동 참조, 특정 버전 고정 가능
- **시각적 비교**: 두 버전 출력을 나란히 비교

### 4.2 Few-shot 구성
```yaml
examples:
  - input: "..."
    output: "..."
  - input: "..."
    output: "..."
```
- YAML/Bulleted 형식으로 스캔/업데이트 용이하게

### 4.3 UX 디자인 패턴
| 패턴 | 설명 |
|------|------|
| **Style Galleries** | 다양한 스타일 예시 제공 |
| **Prompt Rewrite** | AI가 프롬프트 개선 제안 |
| **Related Prompts** | 유사 프롬프트 추천 |
| **Prompt Builders** | 단계별 프롬프트 구성 UI |
| **Parametrization** | 슬라이더/옵션으로 파라미터 조정 |

---

## 5. 우리 프로젝트 적용 제안

### 5.1 추가해야 할 기능

| 우선순위 | 기능 | 근거 |
|----------|------|------|
| **P0** | 프롬프트 버전 관리 | 모든 도구에서 필수 기능 |
| **P0** | 동일 입력 재실행 | A/B 테스트의 기본 |
| **P1** | LLM-as-a-Judge | 자동 품질 평가로 반복 효율화 |
| **P1** | 턴별 메트릭 | 대화형 AI 특화 평가 |
| **P2** | 통계적 유의성 표시 | 신뢰할 수 있는 비교 |
| **P2** | 테스트 셋 관리 | 재현 가능한 평가 |

### 5.2 변경 권장 사항

1. **결과 JSON에 추가 필드**
   - `evaluationScores`: LLM-as-a-Judge 점수
   - `turnMetrics`: 턴별 품질 메트릭
   - `statisticalInfo`: 샘플 수, 분산 등

2. **비교 테스트 강화**
   - "동시 실행" 옵션 (동일 시점에 두 버전 테스트)
   - 시각적 diff 뷰에 점수 비교 추가

3. **평가 기준 커스터마이징**
   - 타로 도메인 특화 평가 기준 정의
   - 예: "공감적 톤", "카드 의미 정확성", "질문 연관성"

---

## Sources

- [LLM Evaluation Metrics Guide - Confident AI](https://www.confident-ai.com/blog/llm-evaluation-metrics-everything-you-need-for-llm-evaluation)
- [DeepEval - LLM Evaluation Framework](https://github.com/confident-ai/deepeval)
- [LLM Evaluation Guide 2025 - XByte Solutions](https://www.xbytesolutions.com/llm-evaluation-metrics-framework-best-practices/)
- [4 Main Approaches to LLM Evaluation - Sebastian Raschka](https://magazine.sebastianraschka.com/p/llm-evaluation-4-approaches)
- [A/B Testing of LLM Prompts - Langfuse](https://langfuse.com/docs/prompt-management/features/a-b-testing)
- [A/B Testing Prompts Guide - Braintrust](https://www.braintrust.dev/articles/ab-testing-llm-prompts)
- [Promptfoo - GitHub](https://github.com/promptfoo/promptfoo)
- [How to A/B Test LLM Models - PostHog](https://posthog.com/tutorials/llm-ab-tests)
- [Evaluating Conversational AI - PromptLayer](https://blog.promptlayer.com/best-practi-to-evaluate-back-and-forth-conversational-ai-in-promptlayer/)
- [Prompt Management in Playground - OpenAI](https://help.openai.com/en/articles/9824968-prompt-management-in-playground)
- [Conversation Design - PatternFly](https://www.patternfly.org/patternfly-ai/conversation-design/)

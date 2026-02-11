# Feature: Depth Controller

> **ID**: feat-006
> **Category**: intelligence
> **Status**: backlog
> **Priority**: P1
> **MoSCoW**: Should
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 질문의 깊이에 상관없이 동일한 해석 깊이를 제공합니다:
- 가벼운 질문에 과도하게 심층적인 해석 → 부담스러움
- 심층적 질문에 가벼운 해석 → 불만족
- 해석 깊이와 질문 의도의 미스매치

**User Pain Points**:
- "너무 무거운 해석이에요" (가벼운 질문에)
- "더 깊이 있는 통찰이 필요해요" (심층 질문에)
- "내 질문 수준에 맞는 답변이 아니에요"

---

## Proposal

**깊이 조절기 (Depth Controller)** 구현:

### 질문 깊이 레벨

| 깊이 | 특징 | 예시 질문 | 해석 스타일 |
|------|------|----------|------------|
| **표면적 (Light)** | 일상, 가벼운 호기심 | "오늘 운세는?", "재미로 해봐요" | 짧고 밝은 톤, 구체적 액션 1-2개 |
| **중간 (Balanced)** | 실제 고민, 일반적 결정 | "이 선택이 맞을까요?" | 균형 잡힌 해석, 여러 관점 제시 |
| **심층적 (Deep)** | 인생 방향, 실존적 고민 | "인생의 방향을 모르겠어요" | 깊이 있는 통찰, 성찰 질문, 장기적 관점 |

### 깊이 감지 신호

**표면적 신호**:
- 시간 한정: "오늘", "이번 주"
- 가벼운 표현: "재미로", "궁금해서"
- 단순 질문: "어때요?", "괜찮을까요?"

**심층적 신호**:
- 실존적 키워드: "인생", "방향", "의미", "진정한"
- 고민 표현: "모르겠어요", "길을 잃은 것 같아요"
- 장기 관점: "앞으로", "미래", "언젠가"

### 해석 깊이 조절

```typescript
interface DepthControllerResult {
  depthLevel: 'light' | 'balanced' | 'deep'
  confidence: number // 0-1
  signals: string[]
  interpretationGuidelines: InterpretationGuidelines
}

interface InterpretationGuidelines {
  length: 'short' | 'medium' | 'long'
  symbolExplanation: 'minimal' | 'standard' | 'detailed'
  reflectionQuestions: number // 0, 1, or 2-3
  actionItems: number // 1-2, 2-3, or 3-5
  philosophicalDepth: 'low' | 'medium' | 'high'
  futurePerspective: 'immediate' | 'medium-term' | 'long-term'
}
```

### 깊이별 해석 예시

**Light (오늘 운세)**:
```
오늘은 '태양' 카드처럼 밝은 에너지가 넘치는 날!
작은 행운이 찾아올 수 있으니, 열린 마음으로 하루를 시작해보세요!
오늘의 액션: 평소 안 하던 새로운 시도 하나!
```

**Deep (인생의 방향)**:
```
인생의 방향을 찾는 것은 마치 안개 속을 걷는 것과 같아요.
'은둔자' 카드는 내면의 빛을 따르라고 말합니다.

지금 당신에게 필요한 것은 외부의 조언이 아니라,
자신만의 리듬을 찾는 시간일지도 몰라요.

성찰해볼 질문:
1. 무엇을 할 때 시간 가는 줄 모르나요?
2. 5년 후 어떤 모습이고 싶으신가요?
3. 지금 당장 가능한 작은 변화는 무엇일까요?

천천히, 하지만 꾸준히 걸어가세요.
길은 걷는 자에게 열립니다.
```

---

## User Value

1. **적절한 해석 경험**: 질문 무게에 맞는 해석
2. **시간 효율성**: 가벼운 질문은 빠르게, 심층 질문은 충분히
3. **만족도 향상**: 기대와 결과의 매칭
4. **자연스러운 UX**: "내 질문을 이해하는" 느낌

**예상 효과**:
- 통찰력 점수 +15% 향상
- 사용자 만족도 +10% 향상

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Medium | 깊이 감지 + 프롬프트 조절 |
| 데이터 요구사항 | Low | 키워드 사전 |
| API 비용 | Low | 프롬프트 길이 변화 |
| 개발 시간 | 4 days | 감지기 + 프롬프트 템플릿 |
| 테스트 가능성 | Medium | 주관적 깊이 판단 |

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 10,000 | 표면/심층 질문 비율에 따라 |
| **Impact** | 2 (Medium) | 해석 품질 향상 |
| **Confidence** | 60% | 깊이 판단 기준 불확실 |
| **Effort** | 4 days | 감지기 + 프롬프트 |

**Total**: (10,000 x 2 x 0.6) / 4 = **3,000**

---

## Dependencies

### Prerequisite
- **feat-002**: Question Type Classifier (질문 유형과 깊이 상관관계)

### Synergy
- **feat-001**: Emotion Classifier (감정 + 깊이 조합)

---

## Acceptance Criteria

- [ ] 3개 깊이 레벨 감지 정확도 70% 이상
- [ ] 깊이별 해석 길이 차별화 (Light < Balanced < Deep)
- [ ] 심층 질문에 성찰 질문 2개 이상 포함
- [ ] 가벼운 질문에 성찰 질문 0-1개
- [ ] 통찰력 점수 10% 이상 향상

---

## Implementation Plan

### Phase 1: Depth Detector (Week 1)
- [ ] 깊이 신호 정의
- [ ] 키워드 사전 구축
- [ ] 깊이 판단 로직

### Phase 2: Prompt Templates (Week 2)
- [ ] 깊이별 프롬프트 템플릿 작성
- [ ] 해석 생성 파이프라인 통합
- [ ] 길이/깊이 조절 검증

### Phase 3: Validation (Week 3)
- [ ] 시뮬레이션 테스트
- [ ] 통찰력 점수 비교
- [ ] 피드백 반영

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 깊이 오판단 | Medium | Balanced를 기본값으로 |
| 사용자 기대 불일치 | Low | 수동 깊이 선택 옵션 제공 |
| 과도한 심층 해석 | Low | 최대 길이 제한 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Accept (P1 - Should Have)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - Depth Control

---

**Last Updated**: 2026-02-04

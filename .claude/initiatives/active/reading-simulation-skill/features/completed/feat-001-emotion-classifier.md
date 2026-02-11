# Feature: Emotion Classifier

> **ID**: feat-001
> **Category**: intelligence
> **Status**: backlog
> **Priority**: P1
> **MoSCoW**: Should
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 사용자의 감정 상태를 파악하지 못합니다:
- 불안한 사용자에게 안정감 제공이 필요한데, 모든 사용자에게 동일한 톤 사용
- 기대에 찬 사용자에게는 동기부여가 효과적인데, 일관된 접근 방식 사용
- 절박한 사용자에게는 구체적 조언이 필요한데, 추상적 해석만 제공

**User Pain Points**:
- "너무 일반적인 답변 같아요"
- "제 상황을 이해하지 못하는 것 같아요"
- "더 따뜻한 위로가 필요했어요"

---

## Proposal

**감정 분류기 (Emotion Classifier)** 구현:

### 감정 카테고리

| 감정 상태 | 특징 | 대응 전략 |
|----------|------|----------|
| **불안형** | "이 관계가 끝날까요?", "실패하면 어떡해요?" | 안정감 제공, 불확실성 인정, 희망 제시 |
| **기대형** | "새 일이 성공할까요?", "좋은 소식이 있을까요?" | 동기부여 중심, 긍정 에너지, 구체적 액션 |
| **절박형** | "어떻게 해야 하나요?", "제발 알려주세요" | 구체적 조언 필요, 실행 가능한 첫 단계, 공감 우선 |
| **탐색형** | "그냥 궁금해서요", "재미로 해봐요" | 가벼운 톤, 흥미로운 인사이트, 깊이보다 재미 |
| **성찰형** | "내가 뭘 잘못한 걸까요?", "돌아보고 싶어요" | 판단 없는 수용, 깊이 있는 성찰 질문, 성장 관점 |

### 구현 방식

```typescript
interface EmotionClassifierResult {
  primaryEmotion: 'anxious' | 'hopeful' | 'desperate' | 'curious' | 'reflective'
  confidence: number // 0-1
  signals: string[] // 감지된 신호 (키워드, 문장 패턴)
  suggestedTone: ToneAdjustment
}

interface ToneAdjustment {
  empathyLevel: 'high' | 'medium' | 'low'
  directnessLevel: 'high' | 'medium' | 'low'
  adviceSpecificity: 'concrete' | 'balanced' | 'abstract'
  reassuranceNeeded: boolean
}
```

### 감지 신호

**불안형 신호**:
- 부정적 가정 ("끝날까요?", "실패하면")
- 불확실성 키워드 ("모르겠어요", "걱정돼요")
- 반복 질문 패턴

**기대형 신호**:
- 긍정적 가정 ("성공할까요?", "잘 될까요?")
- 미래 지향 언어 ("새로운", "시작", "기회")
- 에너지 넘치는 표현

**절박형 신호**:
- 간청 표현 ("제발", "꼭")
- 당장 답 필요 ("어떻게 해야", "빨리")
- 극단적 상황 언급

---

## User Value

1. **공감도 향상**: 사용자 감정 상태에 맞는 톤으로 더 깊은 공감
2. **만족도 증가**: "나를 이해하는 느낌" 제공
3. **리딩 품질 개선**: 감정에 맞는 조언으로 실행 가능성 증가
4. **재방문율 향상**: 개인화된 경험으로 충성도 증가

**예상 효과**:
- 공감도 점수 +15% 향상
- 사용자 만족도 +10% 향상

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Medium | 한국어 NLP + 패턴 매칭 |
| 데이터 요구사항 | Low | 기존 질문 데이터로 학습 가능 |
| API 비용 | Low | 분류는 로컬 또는 가벼운 LLM 호출 |
| 개발 시간 | 3 days | 분류기 + 톤 조정 로직 |
| 테스트 가능성 | High | A/B 테스트로 검증 가능 |

### 구현 옵션

**Option A: Rule-based (권장 - Phase 1)**
- 키워드 + 패턴 매칭
- 빠른 구현, 낮은 비용
- 정확도 ~70%

**Option B: LLM-based (Phase 2)**
- Claude API로 감정 분류
- 높은 정확도 ~90%
- API 비용 증가

**Option C: Hybrid (Phase 3)**
- Rule-based 1차 분류
- 불확실한 경우 LLM fallback
- 비용/정확도 균형

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 12,000 | 월간 리딩의 80% (대부분 감정적 질문) |
| **Impact** | 2 (Medium) | 공감도 향상, 하지만 핵심 기능은 아님 |
| **Confidence** | 60% | 감정 분류 정확도 불확실 |
| **Effort** | 3 days | 분류기 + 톤 조정 |

**Total**: (12,000 x 2 x 0.6) / 3 = **4,800**

---

## Dependencies

### Prerequisite
- **feat-008**: Multi-dimensional Quality Metrics (공감도 메트릭 정의 필요)

### Synergy
- **feat-005**: Persona Matcher (감정 + 페르소나 조합 최적화)
- **feat-006**: Depth Controller (감정에 따른 해석 깊이 조절)

---

## Acceptance Criteria

- [ ] 5개 감정 카테고리 분류 정확도 70% 이상
- [ ] 톤 조정이 해석 결과에 반영됨
- [ ] 공감도 점수 10% 이상 향상 (A/B 테스트)
- [ ] 분류 결과 로깅 및 분석 가능
- [ ] 분류 지연 시간 < 100ms

---

## Implementation Plan

### Phase 1: Rule-based Classifier (Week 1)
- [ ] 키워드 사전 구축 (감정별 50개)
- [ ] 패턴 매칭 로직 구현
- [ ] 분류 결과 로깅

### Phase 2: Tone Adjustment (Week 2)
- [ ] 감정별 톤 조정 프롬프트 작성
- [ ] 해석 생성 파이프라인 통합
- [ ] A/B 테스트 설정

### Phase 3: Validation (Week 3)
- [ ] 50회 시뮬레이션
- [ ] 공감도 점수 비교
- [ ] 정확도 분석 및 개선

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 감정 오분류 | Medium | 불확실한 경우 중립 톤 사용 |
| 과도한 공감 | Low | 공감 레벨 상한선 설정 |
| 한국어 특수성 | Medium | 한국어 전용 키워드 사전 구축 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Accept (P1 - Should Have)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - Context Enrichment Layer
- [personas.ts](../../../../src/app/tarot/_lib/constants/personas.ts) - 페르소나별 톤

---

**Last Updated**: 2026-02-04

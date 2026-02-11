# Feature: Persona Matcher

> **ID**: feat-005
> **Category**: ux
> **Status**: backlog
> **Priority**: P1
> **MoSCoW**: Should
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 페르소나 선택은 사용자의 수동 선택에 의존합니다:
- 사용자가 어떤 페르소나가 자신에게 맞는지 모름
- 질문 톤과 페르소나 스타일이 미스매치 발생
- 최적의 페르소나를 찾기 위해 여러 번 시도 필요

**User Pain Points**:
- "어떤 상담사를 골라야 할지 모르겠어요"
- "이 상담사가 제 스타일이 아닌 것 같아요"
- "다른 상담사로 다시 해보고 싶어요"

---

## Proposal

**페르소나 매처 (Persona Matcher)** 구현:

### 페르소나 특성 매핑

| 페르소나 | 톤 특성 | 적합한 질문 톤 | 적합한 상황 |
|---------|--------|--------------|------------|
| **문채원** | 따뜻한 공감 | "제발 알려주세요...", 슬픔, 불안 | 위로 필요, 감정적 지지 |
| **강하율** | 직설적 추진 | "빨리 결정해야 해", 에너지, 급함 | 동기부여, 액션 필요 |
| **박도현** | 논리적 분석 | "객관적으로 어때요?", 이성적 | 분석, 장단점 비교 |
| **윤시하** | 시적 해석 | "이런 느낌이 드는데...", 감성적 | 영감, 창의적 해석 |
| **이서윤** | 신비로운 전달 | "별들이 뭐라 하나요?", 호기심 | 신비로움, 타로 경험 |

### 매칭 로직

```typescript
interface PersonaMatcherResult {
  recommendedPersona: PersonaId
  confidence: number // 0-1
  matchReasons: string[]
  alternativePersonas: AlternativeRecommendation[]
}

interface AlternativeRecommendation {
  persona: PersonaId
  confidence: number
  reason: string
}
```

### 매칭 신호

**문채원 (공감형)**:
- 감정 표현: "슬퍼요", "힘들어요", "외로워요"
- 간청: "제발", "도와주세요"
- 불안 키워드: "걱정", "두려워요"

**강하율 (추진형)**:
- 시간 압박: "빨리", "지금 당장"
- 결단 필요: "결정해야 해", "해야 할지"
- 에너지 키워드: "열정", "도전", "성공"

**박도현 (분석형)**:
- 객관성 요청: "객관적으로", "냉정하게"
- 비교 질문: "A vs B", "장단점"
- 논리 키워드: "이유", "왜", "어떻게"

**윤시하 (시적형)**:
- 감성 표현: "느낌이", "마음이"
- 열린 질문: "어떻게 생각해요?"
- 추상적 표현: "영혼", "마음", "느낌"

**이서윤 (신비형)**:
- 타로 용어: "카드", "운명", "별"
- 신비 키워드: "우주", "에너지"
- 호기심: "궁금해요", "알고 싶어요"

---

## User Value

1. **최적 경험**: 질문 톤에 맞는 페르소나로 만족도 향상
2. **선택 피로 감소**: 자동 추천으로 결정 부담 감소
3. **재방문 동기**: "나를 아는" 서비스 경험
4. **페르소나 발견**: 새로운 페르소나 탐색 기회

**예상 효과**:
- 페르소나 만족도 +20%
- 재선택 비율 -30%

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Medium | 다중 신호 분석 |
| 데이터 요구사항 | Low | 키워드 사전만 필요 |
| API 비용 | None | 로컬 처리 |
| 개발 시간 | 5 days | 매칭 로직 + UI + A/B 테스트 |
| 테스트 가능성 | High | A/B 테스트로 검증 가능 |

### 구현 옵션

**Option A: Keyword-based (권장 - Phase 1)**
- 키워드 매칭 + 점수 계산
- 빠른 구현, 무비용
- 정확도 ~70%

**Option B: LLM-based (Phase 2)**
- Claude로 톤 분석 후 페르소나 추천
- 높은 정확도 ~85%
- API 비용 증가

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 10,000 | 페르소나 사용 리딩 (월간) |
| **Impact** | 2 (Medium) | 만족도 향상, UX 개선 |
| **Confidence** | 70% | A/B 테스트로 검증 가능 |
| **Effort** | 5 days | 매칭 로직 + UI + 테스트 |

**Total**: (10,000 x 2 x 0.7) / 5 = **2,800**

---

## Dependencies

### Prerequisite
- **feat-002**: Question Type Classifier (질문 유형 기반 매칭 향상)

### Synergy
- **feat-001**: Emotion Classifier (감정 + 페르소나 조합 최적화)

### Downstream
- **feat-003**: User Experience Level Estimator (페르소나 선택 후 레벨 조정)

---

## Acceptance Criteria

- [ ] 질문 입력 시 추천 페르소나 표시
- [ ] 추천 이유 설명 제공
- [ ] 대안 페르소나 2개 함께 추천
- [ ] 사용자 선택과 추천 일치율 70% 이상
- [ ] 추천 무시 시 피드백 수집 (선택적)

---

## Implementation Plan

### Phase 1: Keyword Matcher (Week 1)
- [ ] 페르소나별 키워드 사전 구축
- [ ] 점수 계산 로직
- [ ] 추천 API 구현

### Phase 2: UI Integration (Week 2)
- [ ] 추천 UI 디자인 (읽기 페이지)
- [ ] 추천 이유 표시
- [ ] 대안 페르소나 표시

### Phase 3: A/B Test & Validation (Week 3)
- [ ] A/B 테스트 설정
- [ ] 추천 vs 수동 선택 비교
- [ ] 만족도 분석

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 추천 오류 | Medium | 항상 대안 제공, 수동 선택 허용 |
| 다양성 감소 | Low | 때때로 새 페르소나 제안 |
| 사용자 자율성 침해 | Low | 추천은 힌트, 최종 선택은 사용자 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Accept (P1 - Should Have)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - Persona Matching Intelligence
- [personas.ts](../../../../src/app/tarot/_lib/constants/personas.ts) - 5개 페르소나 정의

---

**Last Updated**: 2026-02-04

# Feature: User Experience Level Estimator

> **ID**: feat-003
> **Category**: intelligence
> **Status**: backlog
> **Priority**: P2
> **MoSCoW**: Could
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 사용자의 타로 경험 수준을 고려하지 않습니다:
- 초보자에게 "메이저 아르카나의 상징적 의미"를 설명해도 이해 못함
- 고급 사용자에게 기본 설명은 지루하고 깊이가 부족함
- 모든 사용자에게 동일한 설명 수준 사용

**User Pain Points**:
- 초보: "용어가 어려워요", "무슨 말인지 모르겠어요"
- 고급: "너무 기본적이에요", "더 깊은 해석이 필요해요"

---

## Proposal

**사용자 경험 레벨 추정기 (User Experience Level Estimator)** 구현:

### 경험 레벨 정의

| 레벨 | 특징 | 설명 수준 |
|------|------|----------|
| **초보 (Beginner)** | 타로 처음 접함, 용어 모름 | 쉬운 비유, 일상 언어, 기본 설명 |
| **중급 (Intermediate)** | 기본 의미 알음, 몇 번 해봄 | 상징 설명 가능, 카드 조합 언급 |
| **고급 (Advanced)** | 카드 의미 숙지, 직접 리딩 경험 | 심층 상징, 수비학, 원소 연결 |

### 추정 신호

**초보 신호**:
- 첫 방문 사용자
- 단순한 질문 ("오늘 운세")
- 타로 용어 미사용

**중급 신호**:
- 재방문 사용자 (3회+)
- 스프레드 지정 ("쓰리카드로")
- 기본 용어 사용 ("역방향")

**고급 신호**:
- 빈번한 방문 (10회+)
- 복잡한 스프레드 요청 ("켈틱 크로스")
- 전문 용어 사용 ("메이저 아르카나", "원소", "수비학")

### 구현 방식

```typescript
interface ExperienceLevelResult {
  level: 'beginner' | 'intermediate' | 'advanced'
  confidence: number // 0-1
  signals: Signal[]
  explanationDepth: ExplanationDepth
}

interface ExplanationDepth {
  useAnalogy: boolean // 일상 비유 사용
  symbolExplanation: 'basic' | 'detailed' | 'advanced'
  includeNumerology: boolean
  includeElementalConnections: boolean
  vocabularyLevel: 'simple' | 'standard' | 'technical'
}
```

---

## User Value

1. **이해도 향상**: 수준에 맞는 설명으로 더 잘 이해
2. **만족도 증가**: "나에게 맞는" 해석 경험
3. **학습 경로**: 초보자의 점진적 타로 학습 지원
4. **고급 사용자 유지**: 깊이 있는 해석으로 이탈 방지

**예상 효과**:
- 초보자 이해도 +20%
- 고급 사용자 만족도 +10%

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Medium | 다중 신호 분석 필요 |
| 데이터 요구사항 | Medium | 사용자 히스토리 필요 (선택적) |
| API 비용 | None | 로컬 처리 |
| 개발 시간 | 3 days | 추정기 + 설명 수준 조절 |
| 테스트 가능성 | Medium | 레벨 정의 주관적 |

### 구현 옵션

**Option A: Rule-based (권장 - 히스토리 없이)**
- 질문 텍스트 분석만으로 추정
- 간단하지만 정확도 제한 (~60%)

**Option B: History-based (feat-004 필요)**
- 과거 리딩 히스토리 활용
- 높은 정확도 (~85%)
- feat-004 의존성

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 8,000 | 신규/재방문 사용자 (MAU의 일부) |
| **Impact** | 1 (Low) | Nice-to-have, 핵심 가치 아님 |
| **Confidence** | 50% | 레벨 추정 어려움, 주관적 |
| **Effort** | 3 days | 추정기 + 프롬프트 조절 |

**Total**: (8,000 x 1 x 0.5) / 3 = **1,333**

---

## Dependencies

### Prerequisite
- **feat-005**: Persona Matcher (페르소나 선택 후 레벨 조정이 자연스러움)

### Optional Enhancement
- **feat-004**: Reading History Tracker (히스토리 기반 정확도 향상)

---

## Acceptance Criteria

- [ ] 3개 경험 레벨 추정 가능
- [ ] 레벨에 따른 설명 수준 차별화
- [ ] 초보자 해석에 비유 포함
- [ ] 고급자 해석에 심층 상징 포함
- [ ] 수동 레벨 오버라이드 지원 (선택적)

---

## Implementation Plan

### Phase 1: Rule-based Estimator (Week 1)
- [ ] 신호 정의 (질문 텍스트 기반)
- [ ] 레벨 추정 로직
- [ ] 기본 테스트

### Phase 2: Explanation Adjustment (Week 2)
- [ ] 레벨별 프롬프트 템플릿
- [ ] 설명 깊이 조절 로직
- [ ] 시뮬레이션 테스트

### Phase 3: Validation (Week 3)
- [ ] 사용자 피드백 수집
- [ ] 레벨 정확도 분석
- [ ] 개선 반복

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 레벨 오추정 | Medium | 보수적 추정 (중급 기본) |
| 고급자 기분 상함 | Low | 너무 기본적이면 사과 메시지 |
| 데이터 부족 | Medium | 질문 텍스트만으로 최소 추정 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Defer (P2 - Could Have, feat-005 이후)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - 사용자 타로 경험 레벨

---

**Last Updated**: 2026-02-04

# Feature: Multi-dimensional Quality Metrics

> **ID**: feat-008
> **Category**: quality
> **Status**: backlog
> **Priority**: P0
> **MoSCoW**: Must
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩 품질을 측정할 객관적 기준이 없습니다:
- 개선점 발견이 주관적이고 우연에 의존
- 프롬프트 수정의 효과를 검증할 수 없음
- 품질 편차의 원인 분석 불가
- "좋은 리딩"의 정의가 명확하지 않음

**Agent Core Dependency**:
Reading Quality Agent의 모든 기능은 이 메트릭에 의존합니다.
메트릭 없이는 품질 개선 여부를 판단할 수 없습니다.

---

## Proposal

**5개 차원 품질 메트릭 (Multi-dimensional Quality Metrics)** 구현:

### 메트릭 정의

| 메트릭 | 설명 | 측정 방법 | 가중치 |
|--------|------|----------|-------|
| **구체성** | 모호한 vs 구체적 조언 | 액션 아이템 수, 시간 프레임 유무 | 15% |
| **페르소나 일관성** | 캐릭터 말투 유지 | 대표 표현 사용 빈도, 스타일 일탈 감지 | 15% |
| **액션 지향성** | 실행 가능한 조언 비율 | "~하세요" 형태 권유, 첫 단계 제시 | 15% |
| **공감도** | 감정 인정, 판단 없는 수용 | 감정 표현, 공감 키워드 사용 | **30%** |
| **통찰력** | 새로운 관점, 깊이 있는 해석 | 독특한 카드 조합 해석, 질문 이면 파악 | **25%** |

### 메트릭 계산 로직

```typescript
interface QualityMetrics {
  specificity: MetricScore // 0-100
  personaConsistency: MetricScore
  actionOrientation: MetricScore
  empathy: MetricScore
  insight: MetricScore
  totalScore: number // 가중 평균
  breakdown: MetricBreakdown[]
}

interface MetricScore {
  score: number // 0-100
  confidence: number // 0-1
  signals: Signal[] // 점수 근거
}

interface MetricBreakdown {
  dimension: string
  score: number
  weight: number
  contribution: number // score * weight
  details: string[]
}
```

### 각 메트릭 상세

#### 1. 구체성 점수 (Specificity Score)

**측정 항목**:
- 액션 아이템 유무 (0/1)
- 액션 아이템 개수 (0: 0점, 1-2: 50점, 3+: 100점)
- 시간 프레임 제시 ("오늘", "이번 주", "한 달 내")
- 구체적 상황 언급 vs 모호한 표현

**계산 예시**:
```
"작은 목표부터 설정하세요" → 액션 있음 +30
"오늘 바로 시작하세요" → 시간 프레임 +20
"목록을 작성하세요" → 구체적 방법 +30
총점: 80/100
```

#### 2. 페르소나 일관성 점수 (Persona Consistency Score)

**측정 항목**:
- 대표 표현 사용 빈도 (강하율: "어머, 어머!", "~다니까?!")
- 말투 일관성 (반말/존댓말, 문장 종결)
- 스타일 일탈 감지 (갑자기 톤 변화)
- 페르소나 특유의 어휘 사용

**계산 예시**:
```
강하율 페르소나:
"어머, 어머!" → 대표 표현 +20
"~다니까?!" 3회 사용 → +30
일관된 반말 톤 → +30
갑작스러운 존댓말 → -20
총점: 60/100
```

#### 3. 액션 지향성 점수 (Action Orientation Score)

**측정 항목**:
- "~하세요" 형태 권유 횟수
- 실행 가능한 조언 vs 추상적 조언
- 첫 단계 명확성
- 후속 액션 제안

**계산 예시**:
```
"용기를 내세요" → 추상적 -10
"내일 아침 5분 명상을 시도해보세요" → 구체적 +40
"첫째, 작은 목표 설정 / 둘째, 실행" → 단계별 +30
총점: 60/100
```

#### 4. 공감도 점수 (Empathy Score)

**측정 항목**:
- 감정 인정 표현 ("~하셨군요", "힘드셨겠어요")
- 판단 없는 수용 ("당연해요", "그럴 수 있어요")
- 공감 키워드 사용
- 사용자 상황 반영

**계산 예시**:
```
"많이 힘드셨겠어요" → 감정 인정 +30
"그런 상황에서 그럴 수 있어요" → 수용 +25
사용자 질문 맥락 반영 → +25
총점: 80/100
```

#### 5. 통찰력 점수 (Insight Score)

**측정 항목**:
- 질문 이면의 진짜 고민 파악
- 카드 조합의 독특한 해석
- 새로운 관점 제시
- 성찰 질문 품질

**계산 예시**:
```
"관계 질문이지만 자존감 문제 언급" → 이면 파악 +35
"탑+바보 조합의 독특한 해석" → 카드 조합 +25
"가슴 뛰는 일을 가로막는 두려움은?" → 성찰 질문 +20
총점: 80/100
```

---

## User Value

1. **품질 기준선 확립**: "좋은 리딩"의 객관적 정의
2. **개선 방향 명확화**: 어떤 차원을 개선해야 하는지 파악
3. **A/B 테스트 가능**: 프롬프트 변경 효과 측정
4. **지속적 개선**: 시간에 따른 품질 추이 분석
5. **Agent 핵심 기능**: 품질 분석의 기반

**예상 효과**:
- 품질 개선 사이클 시간 50% 단축
- 개선 방향 정확도 향상

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Medium | 5개 메트릭 각각 로직 필요 |
| 데이터 요구사항 | Low | 해석 텍스트만 분석 |
| API 비용 | Low-Medium | LLM 보조 분석 시 |
| 개발 시간 | 5 days | 5개 메트릭 구현 |
| 테스트 가능성 | **High** | 정량적 측정 가능 |

### 구현 옵션

**Option A: Rule-based (권장 - Phase 1)**
- 키워드 매칭 + 패턴 분석
- 빠른 구현, 무비용
- 정확도 ~70%

**Option B: LLM-assisted (Phase 2)**
- Claude로 각 메트릭 평가
- 높은 정확도 ~90%
- API 비용 증가

**Option C: Hybrid**
- Rule-based 기본 점수
- 불확실한 경우 LLM 보조
- 비용/정확도 균형

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 15,000 | 모든 월간 리딩에 영향 |
| **Impact** | 3 (High) | **핵심 인프라**, 모든 개선의 기반 |
| **Confidence** | 80% | 정량적 측정으로 검증 가능 |
| **Effort** | 5 days | 5개 메트릭 구현 |

**Total**: (15,000 x 3 x 0.8) / 5 = **7,200**

---

## Dependencies

### Prerequisite
- None (기반 인프라)

### Enables (이 기능이 가능하게 하는 것)
- **feat-001**: Emotion Classifier (공감도 메트릭 검증)
- **feat-002**: Question Type Classifier (구체성 메트릭 검증)
- **feat-005**: Persona Matcher (페르소나 일관성 검증)
- **feat-006**: Depth Controller (통찰력 메트릭 검증)
- **Reading Quality Agent**: 전체 품질 분석

---

## Acceptance Criteria

- [ ] 5개 메트릭 모두 0-100 점수 산출
- [ ] 가중 평균 총점 계산
- [ ] 각 메트릭별 점수 근거(signals) 제공
- [ ] 시뮬레이션 결과에 품질 점수 포함
- [ ] 시간에 따른 품질 추이 분석 가능
- [ ] 메트릭별 개선 권장사항 생성

---

## Implementation Plan

### Phase 1: Core Metrics (Week 1)
- [ ] 구체성 메트릭 구현
- [ ] 액션 지향성 메트릭 구현
- [ ] 기본 테스트

### Phase 2: Advanced Metrics (Week 2)
- [ ] 페르소나 일관성 메트릭 구현
- [ ] 공감도 메트릭 구현
- [ ] 통찰력 메트릭 구현

### Phase 3: Integration (Week 3)
- [ ] 가중 평균 계산
- [ ] 시뮬레이션 파이프라인 통합
- [ ] 결과 저장 형식 정의

### Phase 4: Validation (Week 4)
- [ ] 50회 시뮬레이션 실행
- [ ] 점수 분포 분석
- [ ] 메트릭 캘리브레이션

---

## Output Format

### JSON Schema

```json
{
  "qualityMetrics": {
    "totalScore": 75.5,
    "breakdown": [
      {
        "dimension": "specificity",
        "score": 80,
        "weight": 0.15,
        "contribution": 12,
        "details": [
          "액션 아이템 3개 발견",
          "시간 프레임 '오늘' 포함",
          "구체적 방법 제시"
        ]
      },
      {
        "dimension": "personaConsistency",
        "score": 60,
        "weight": 0.15,
        "contribution": 9,
        "details": [
          "대표 표현 '어머, 어머!' 2회 사용",
          "반말 톤 일관성 유지",
          "중간에 갑작스러운 존댓말 1회"
        ]
      },
      {
        "dimension": "actionOrientation",
        "score": 70,
        "weight": 0.15,
        "contribution": 10.5,
        "details": [
          "'~하세요' 형태 5회",
          "첫 단계 명확히 제시",
          "추상적 조언 2회"
        ]
      },
      {
        "dimension": "empathy",
        "score": 85,
        "weight": 0.30,
        "contribution": 25.5,
        "details": [
          "감정 인정 표현 3회",
          "판단 없는 수용적 태도",
          "사용자 상황 맥락 반영"
        ]
      },
      {
        "dimension": "insight",
        "score": 75,
        "weight": 0.25,
        "contribution": 18.75,
        "details": [
          "질문 이면의 고민 파악",
          "카드 조합 독특한 해석",
          "성찰 질문 1개 제시"
        ]
      }
    ],
    "recommendations": [
      "페르소나 대표 표현 사용 빈도 높이기",
      "더 구체적인 첫 단계 제시",
      "성찰 질문 추가로 통찰력 점수 향상 가능"
    ]
  }
}
```

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 주관적 메트릭 정의 | Medium | 명확한 기준 문서화, 캘리브레이션 |
| 과적합 (특정 스타일 선호) | Medium | 다양한 좋은 리딩 샘플로 검증 |
| 계산 비용 | Low | Rule-based 우선, 필요시 LLM |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Accept (P0 - Must Have)

**Rationale**:
1. Reading Quality Agent의 핵심 기반
2. 모든 다른 기능의 효과 측정에 필수
3. 가장 높은 RICE 스코어 (7,200)
4. 다른 모든 개선의 전제 조건

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - Multi-dimensional Quality Metrics
- [visual-system.md](../../design/visual-system.md) - 결과 시각화
- [ux-guidelines.md](../../design/ux-guidelines.md) - 정보 계층 구조

---

**Last Updated**: 2026-02-04

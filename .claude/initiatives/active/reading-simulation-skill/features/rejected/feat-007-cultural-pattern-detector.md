# Feature: Cultural Pattern Detector

> **ID**: feat-007
> **Category**: intelligence
> **Status**: backlog
> **Priority**: P2
> **MoSCoW**: Could
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 한국 문화권 특유의 고민 패턴을 인식하지 못합니다:
- 부모님 기대, 효도 관련 고민에 서양식 "자유로운 선택" 조언
- 직장 내 위계 문화 무시한 "직접 말하세요" 조언
- 결혼/출산 압박에 대한 문화적 맥락 이해 부족
- 체면/눈치 문화를 고려하지 않은 조언

**User Pain Points**:
- "우리 문화를 이해 못하는 것 같아요"
- "현실적으로 그렇게 할 수 없어요"
- "부모님께 그렇게 말할 수 없는데..."

---

## Proposal

**문화 패턴 감지기 (Cultural Pattern Detector)** 구현:

### 한국 문화권 특유 패턴

| 패턴 | 키워드/맥락 | 조언 조정 |
|------|-----------|----------|
| **효/부모 기대** | 부모님, 효도, 기대에 부응, 가족 명예 | 존중 기반 접근, 대화 방법 제안 |
| **직장 위계** | 상사, 선배, 눈치, 회식 | 위계 존중하며 자기표현 방법 |
| **결혼/출산 압박** | 결혼 언제, 애는 언제, 시댁/처가 | 압박 인정, 자기 속도 존중 |
| **학벌/스펙** | 학교, 스펙, 취업, 경쟁 | 현실 인정, 대안 제시 |
| **체면/눈치** | 체면, 눈치, 남들 시선 | 자기 가치 인정, 점진적 변화 |

### 감지 및 조정 로직

```typescript
interface CulturalPatternResult {
  detectedPatterns: CulturalPattern[]
  adjustments: CulturalAdjustment[]
}

interface CulturalPattern {
  type: 'filial_piety' | 'workplace_hierarchy' | 'marriage_pressure' | 'credential_pressure' | 'face_saving'
  confidence: number
  keywords: string[]
}

interface CulturalAdjustment {
  avoidPhrases: string[] // "직접 말하세요", "부모님께 반대하세요"
  preferredApproaches: string[] // "조심스럽게 대화 시도", "점진적 변화"
  culturalContext: string // 해석에 추가할 문화적 맥락
}
```

### 조언 조정 예시

**Before (문화 무감각)**:
```
"부모님의 기대에서 벗어나 자신만의 길을 가세요.
직접 말씀드리고 이해를 구하세요."
```

**After (문화 감수성)**:
```
"부모님의 기대와 사랑은 당신을 향한 것임을 알아요.
동시에 당신만의 행복도 중요해요.

대화를 시도할 때, 부모님의 마음을 먼저 인정하고
당신의 생각을 조심스럽게 전해보세요.
한 번에 모든 것을 바꾸려 하지 않아도 괜찮아요.
작은 변화부터 시작해보는 건 어떨까요?"
```

---

## User Value

1. **문화적 공감**: "나를 이해하는" 서비스 경험
2. **현실적 조언**: 실행 가능한 맥락 고려
3. **정서적 안정**: 압박 인정 + 위로
4. **한국 사용자 만족도**: 문화적 친숙함

**예상 효과**:
- 공감도 점수 +20% (문화 관련 질문)
- 조언 실행 가능성 +15%

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | **High** | 문화 패턴 정의 어려움 |
| 데이터 요구사항 | Medium | 한국 문화 리서치 필요 |
| API 비용 | Low | 프롬프트 조정만 |
| 개발 시간 | **7 days** | 리서치 + 구현 + 검증 |
| 테스트 가능성 | **Low** | 주관적 문화 판단 |

### 리서치 요구사항

- 한국 타로 커뮤니티 고민 글 50개 분석
- 문화 심리학 연구 참조
- 한국 상담사 인터뷰 (선택적)

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 5,000 | 한국 문화 특유 고민 (전체의 ~30%) |
| **Impact** | 2 (Medium) | 문화적 공감 향상 |
| **Confidence** | 40% | 패턴 정의 어려움, 주관적 |
| **Effort** | 7 days | 리서치 + 구현 |

**Total**: (5,000 x 2 x 0.4) / 7 = **571**

---

## Dependencies

### Prerequisite
- **feat-002**: Question Type Classifier (질문 유형별 문화 패턴)

### External Research
- 한국 문화 심리학 연구
- 타로 커뮤니티 고민 분석

---

## Acceptance Criteria

- [ ] 5개 문화 패턴 감지 가능
- [ ] 문화 감수성 조언 생성
- [ ] 문화 무감각 표현 필터링
- [ ] 한국 사용자 만족도 테스트 (정성 평가)
- [ ] 문화적 고정관념 피하기

---

## Implementation Plan

### Phase 1: Research (Week 1-2)
- [ ] 타로 커뮤니티 고민 글 50개 분석
- [ ] 문화 패턴 정의
- [ ] 피해야 할 표현 목록

### Phase 2: Detector (Week 3)
- [ ] 패턴 감지 로직
- [ ] 키워드 사전 구축
- [ ] 조언 조정 프롬프트

### Phase 3: Validation (Week 4)
- [ ] 시뮬레이션 테스트
- [ ] 정성 평가 (5명 인터뷰)
- [ ] 개선 반복

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 문화 고정관념 강화 | **High** | 다양성 존중, 예외 인정 |
| 세대 차이 무시 | Medium | 연령대별 차별화 고려 |
| 과도한 일반화 | Medium | 개인 맥락 우선 |
| 비한국인 사용자 배제 | Low | 문화 패턴 비활성화 옵션 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Defer (P2 - Could Have, 리서치 선행 필요)

**Deferral Reason**:
1. 리서치 비용이 높음 (7 days)
2. 문화 패턴 정의가 주관적
3. 핵심 품질 개선 (feat-008, feat-002) 이후 진행

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - Cultural & Psychological Patterns
- 한국 문화 심리학 연구 (External Research 필요)

---

**Last Updated**: 2026-02-04

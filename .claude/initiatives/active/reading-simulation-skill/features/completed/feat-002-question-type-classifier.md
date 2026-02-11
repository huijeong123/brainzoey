# Feature: Question Type Classifier

> **ID**: feat-002
> **Category**: intelligence
> **Status**: backlog
> **Priority**: P0
> **MoSCoW**: Must
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 질문 유형을 구분하지 않습니다:
- 관계 질문에 재정 관련 조언을 하거나
- 진로 질문에 연애 비유를 사용하는 등
- 카드 해석이 질문 맥락과 어긋나는 경우 발생

**User Pain Points**:
- "질문과 관련 없는 답변 같아요"
- "더 구체적인 조언이 필요해요"
- "제 상황에 맞는 해석인지 모르겠어요"

---

## Proposal

**질문 유형 분류기 (Question Type Classifier)** 구현:

### 질문 카테고리

| 유형 | 하위 분류 | 예시 질문 | 해석 초점 |
|------|----------|----------|----------|
| **관계** | 연애, 가족, 우정, 직장 동료 | "그 사람이 나를 좋아할까요?" | 인간관계 역학, 감정 흐름 |
| **진로** | 이직, 창업, 학업, 승진 | "이 회사를 그만둬야 할까요?" | 기회, 도전, 성장 가능성 |
| **재정** | 투자, 지출, 사업 | "이 투자가 괜찮을까요?" | 리스크, 타이밍, 현실적 조언 |
| **건강** | 신체, 정신, 습관 | "건강이 회복될까요?" | 회복, 균형, 자기 돌봄 |
| **자아 성장** | 방향, 의미, 정체성 | "인생의 방향을 모르겠어요" | 내면 탐색, 가치 발견 |

### 구현 방식

```typescript
interface QuestionClassifierResult {
  primaryType: 'relationship' | 'career' | 'finance' | 'health' | 'growth'
  subType?: string // 예: 'romance', 'family', 'friendship'
  confidence: number // 0-1
  keywords: string[] // 감지된 키워드
  contextHints: ContextHint[] // 해석 가이드
}

interface ContextHint {
  focus: string // "인간관계 역학에 집중"
  avoidTopics: string[] // "재정, 건강 언급 피하기"
  suggestedFraming: string // "감정과 관계 성장 관점으로"
}
```

### 분류 로직

**1단계: 키워드 매칭**
```
관계: 그 사람, 좋아하다, 연락, 결혼, 이별, 친구, 가족, 상사, 동료
진로: 회사, 이직, 창업, 학교, 시험, 승진, 퇴사, 취업
재정: 돈, 투자, 사업, 주식, 부동산, 지출, 수입, 대출
건강: 몸, 아프다, 회복, 병원, 운동, 다이어트, 정신, 스트레스
자아: 방향, 의미, 나, 인생, 행복, 목표, 가치
```

**2단계: 문장 구조 분석**
- "~와의 관계" → 관계
- "~해야 할까요" (회사/학교 맥락) → 진로
- "~에 투자" → 재정

**3단계: 확신도 계산**
- 단일 유형 명확 → 0.9
- 2개 유형 혼합 → 0.6 (primary/secondary)
- 불분명 → 0.4 (일반 해석)

---

## User Value

1. **해석 정확도 향상**: 질문 맥락에 맞는 카드 해석
2. **조언 구체화**: 유형별 맞춤 액션 아이템
3. **사용자 만족도 증가**: "내 상황을 이해하는" 느낌
4. **품질 일관성**: 유형별 해석 품질 표준화

**예상 효과**:
- 구체성 점수 +20% 향상
- 사용자 만족도 +15% 향상

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Low-Medium | 키워드 매칭 + 간단한 NLP |
| 데이터 요구사항 | Low | 키워드 사전만 필요 |
| API 비용 | None | 로컬 처리 가능 |
| 개발 시간 | 3 days | 분류기 + 프롬프트 연동 |
| 테스트 가능성 | High | 명확한 분류 기준 |

### 구현 옵션

**Option A: Keyword-based (권장)**
- 키워드 사전 + 가중치 점수
- 빠른 구현, 무비용
- 정확도 ~80%

**Option B: Embedding-based**
- 질문 임베딩 → 유형 클러스터 매칭
- 더 높은 정확도 ~90%
- 초기 셋업 비용

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 15,000 | 모든 월간 리딩에 영향 |
| **Impact** | 2 (Medium) | 해석 품질 향상, 핵심 기능 |
| **Confidence** | 70% | 한국어 키워드 매칭 정확도 검증 필요 |
| **Effort** | 3 days | 분류기 + 프롬프트 연동 |

**Total**: (15,000 x 2 x 0.7) / 3 = **7,000**

---

## Dependencies

### Prerequisite
- **feat-008**: Multi-dimensional Quality Metrics (구체성 메트릭 정의 필요)

### Downstream (이 기능에 의존)
- **feat-005**: Persona Matcher (질문 유형별 페르소나 추천)
- **feat-006**: Depth Controller (질문 유형별 깊이 조절)
- **feat-007**: Cultural Pattern Detector (유형별 문화 패턴)

---

## Acceptance Criteria

- [ ] 5개 질문 유형 분류 정확도 80% 이상
- [ ] 분류 결과가 해석 프롬프트에 반영됨
- [ ] 유형별 컨텍스트 힌트 제공
- [ ] 구체성 점수 15% 이상 향상 (A/B 테스트)
- [ ] 분류 지연 시간 < 50ms

---

## Implementation Plan

### Phase 1: Keyword Classifier (Week 1)
- [ ] 키워드 사전 구축 (유형별 100개)
- [ ] 가중치 점수 시스템 구현
- [ ] 확신도 계산 로직

### Phase 2: Prompt Integration (Week 2)
- [ ] 유형별 컨텍스트 힌트 작성
- [ ] 해석 생성 프롬프트 수정
- [ ] 분류 결과 로깅

### Phase 3: Validation (Week 3)
- [ ] 100개 질문 수동 검증
- [ ] 정확도 분석
- [ ] A/B 테스트 실행

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 복합 질문 (관계+진로) | Medium | Primary/Secondary 유형 지원 |
| 애매한 질문 | Low | 확신도 낮으면 일반 해석 |
| 키워드 누락 | Low | 지속적 사전 업데이트 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )

**Recommended**: Accept (P0 - Must Have)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - 질문 유형 분류
- 타로 커뮤니티 고민 글 분석 (External Research 필요)

---

**Last Updated**: 2026-02-04

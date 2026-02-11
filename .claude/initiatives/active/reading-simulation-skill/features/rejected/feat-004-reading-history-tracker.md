# Feature: Reading History Tracker

> **ID**: feat-004
> **Category**: infrastructure
> **Status**: backlog
> **Priority**: P3
> **MoSCoW**: Won't (현재 버전)
> **Proposed By**: content-strategist
> **Created**: 2026-02-04

---

## Problem

현재 타로 리딩은 사용자의 과거 리딩을 추적하지 않습니다:
- 같은 질문을 반복해도 감지 못함 (집착 패턴)
- 이전 조언의 이행 여부 확인 불가
- 선호 페르소나 학습 불가
- 개인화된 경험 제공 한계

**User Pain Points**:
- "지난번에 뭐라고 했는지 기억 안 나요"
- "매번 같은 질문하는데 다른 답이 나와요"
- "내 패턴을 알고 싶어요"

---

## Proposal

**리딩 히스토리 트래커 (Reading History Tracker)** 구현:

### 추적 데이터

```typescript
interface ReadingHistory {
  userId: string
  readings: ReadingRecord[]
  patterns: UserPatterns
  preferences: UserPreferences
}

interface ReadingRecord {
  id: string
  timestamp: Date
  question: string
  questionType: QuestionType
  spread: SpreadType
  persona: PersonaId
  cards: DrawnCard[]
  interpretation: string
  userFeedback?: UserFeedback
}

interface UserPatterns {
  repeatQuestions: RepeatQuestionPattern[]
  frequentTopics: TopicFrequency[]
  readingFrequency: FrequencyPattern
  emotionalTrends: EmotionalTrend[]
}

interface UserPreferences {
  preferredPersona: PersonaId | null
  preferredSpread: SpreadType | null
  preferredDepth: 'light' | 'balanced' | 'deep'
  feedbackHistory: FeedbackSummary
}
```

### 핵심 기능

**1. 반복 질문 감지**
```
사용자: "그 사람이 나를 좋아할까요?"
시스템: "최근 2주간 같은 주제로 3번 질문하셨어요.
        이전 리딩에서 '용기를 내서 먼저 다가가보세요'라는
        조언이 있었는데, 시도해보셨나요?"
```

**2. 이전 조언 추적**
```
이전: "작은 목표부터 시작하세요"
현재: "지난번 조언을 실행해보셨나요?
      그 경험을 바탕으로 다음 단계를 알려드릴게요."
```

**3. 선호도 학습**
```
10회 리딩 중 7회 강하율 페르소나 선택
→ "강하율 스타일이 잘 맞으시네요! 오늘도 강하율이 도와드릴까요?"
```

**4. 패턴 분석**
```
최근 한 달 리딩 주제: 관계 60%, 진로 30%, 기타 10%
→ "관계에 대한 고민이 많으시네요.
   전체적인 패턴을 분석해드릴까요?"
```

---

## User Value

1. **개인화된 경험**: 사용자를 "기억하는" 서비스
2. **연속성 제공**: 이전 조언과 현재 상황 연결
3. **패턴 인사이트**: 자신의 고민 패턴 인식
4. **과의존 방지**: 반복 질문 감지로 건강한 사용 유도
5. **만족도 향상**: "나를 아는" 서비스 경험

**예상 효과**:
- 재방문율 +25%
- 사용자 만족도 +20%
- 과의존 사용자 20% 감소

---

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | **High** | DB 스키마, 인덱싱, 프라이버시 |
| 데이터 요구사항 | **High** | 영속 저장소 필요 |
| API 비용 | Low | 조회 비용만 발생 |
| 개발 시간 | **10 days** | 인프라 + 로직 + 프라이버시 |
| 테스트 가능성 | Medium | E2E 테스트 필요 |

### 인프라 요구사항

**Database Schema**:
```sql
-- 리딩 기록 테이블
CREATE TABLE reading_history (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  question TEXT,
  question_type VARCHAR(50),
  spread_type VARCHAR(50),
  persona_id VARCHAR(50),
  cards JSONB,
  interpretation TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_user_readings ON reading_history(user_id, created_at DESC);
CREATE INDEX idx_question_type ON reading_history(question_type);
```

**프라이버시 고려사항**:
- 사용자 동의 필수
- 데이터 보존 기간 설정 (6개월?)
- 삭제 요청 처리
- 익명화 옵션

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 3,000 | 재방문 사용자 (MAU의 60%) |
| **Impact** | 2 (Medium) | 개인화 가치 높지만 핵심 아님 |
| **Confidence** | 50% | 인프라 복잡도, 프라이버시 이슈 |
| **Effort** | 10 days | DB 설계 + 로직 + 프라이버시 |

**Total**: (3,000 x 2 x 0.5) / 10 = **300**

---

## Dependencies

### Blockers
- **DB 스키마 설계**: 리딩 기록 테이블 필요
- **데이터 파이프라인**: 리딩 완료 → 저장 흐름
- **프라이버시 정책**: 사용자 동의 및 데이터 관리

### Enables
- **feat-003**: User Experience Level Estimator (히스토리 기반 정확도 향상)

---

## Acceptance Criteria

- [ ] 리딩 기록이 DB에 저장됨
- [ ] 사용자별 최근 20개 리딩 조회 가능
- [ ] 반복 질문 감지 (유사도 80% 이상)
- [ ] 선호 페르소나 자동 추천
- [ ] 데이터 삭제 요청 처리
- [ ] 사용자 동의 UI

---

## Implementation Plan

### Phase 1: Database Setup (Week 1)
- [ ] 스키마 설계
- [ ] Firestore/PostgreSQL 선택
- [ ] 마이그레이션 스크립트

### Phase 2: Data Pipeline (Week 2)
- [ ] 리딩 완료 이벤트 훅
- [ ] 저장 로직 구현
- [ ] 에러 핸들링

### Phase 3: Query & Analysis (Week 3)
- [ ] 반복 질문 감지 로직
- [ ] 선호도 계산 로직
- [ ] 패턴 분석

### Phase 4: Integration (Week 4)
- [ ] 해석 프롬프트에 히스토리 컨텍스트 추가
- [ ] 프라이버시 UI
- [ ] E2E 테스트

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 프라이버시 이슈 | **High** | GDPR/개인정보보호법 준수 |
| DB 성능 | Medium | 적절한 인덱싱, TTL 설정 |
| 과도한 개인화 | Low | 사용자 설정으로 비활성화 가능 |
| 데이터 오용 | High | 명확한 사용 범위 정의 |

---

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [x] Defer (이유: **인프라 구축 필요, 현재 버전에서는 안 함**)

**Recommended**: Defer (P3 - Won't Have for v1)

**Deferral Reason**:
1. 인프라 구축 비용이 높음 (10 days)
2. 프라이버시 정책 수립 필요
3. 현재는 품질 개선이 우선 (feat-008, feat-002)
4. 사용자 기반 확대 후 진행 (PMF 이후)

---

## References

- [Subtopic 05: Reading Quality Agent](../../subtopics/05-reading-quality-agent.md) - 과거 리딩 히스토리
- 프라이버시 가이드라인 (추후 작성 필요)

---

**Last Updated**: 2026-02-04

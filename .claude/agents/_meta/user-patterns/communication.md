# Communication Patterns

> **User**: sonjunhyek
> **Last Updated**: 2026-02-04
> **Total Patterns**: 3 confirmed, 0 observed

---

## Confirmed Patterns (3+ observations)

_No confirmed patterns yet._

---

## Observed Patterns (< 3 observations)

### 한국어 선호 (Korean Language Preference) ✅

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: 사용자는 한국어로 질문하고 한국어로 답변 받기를 선호함

**Examples**:
- "그럼 현재 initiative는 완전히 마무리 된건가"
- "진행해줘"
- "A 먼저하자 하나씩 처리해볼까?"

**Application**:
- 답변은 한국어 중심으로 작성
- 코드, 기술 용어, 파일명은 영어 유지
- 문서 제목과 설명은 한국어 우선

**Sessions**:
- 2026-02-03: claude-improvements - 간결한 한국어 지시 선호 확인
- 2026-02-03: deferred-index - "스팩 추가하고 싶은데", "context 소비가 너무 큰 것 같다는게 문제인식"
- 2026-02-04: design-system-improvement - 모든 대화 한국어 (3회 확인)

---

### 간결한 지시어 (Concise Commands) ✅

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: "진행해줘", "하나씩 처리" 같은 간결한 지시어 사용

**Examples**:
- "진행해줘" → 설계부터 구현까지 전체 완료 의미
- "하나씩 처리해볼까?" → 순차적 진행 선호

**Application**:
- "진행해줘" = 모든 단계 완료까지 진행
- 중간 확인 질문 최소화
- TodoWrite로 진행 상황만 표시

**Sessions**:
- 2026-02-03: claude-improvements - 전체 프로세스 완료 선호
- 2026-02-03: deferred-index - "스팩 추가하고 싶은데" (문제 제시 → 솔루션 기대)
- 2026-02-04: design-system-improvement - "진행해줘" 2회 사용

---

### 결과 중심 확인 (Result-Focused Verification) ✅

**First Observed**: 2026-02-04 (Initiative: design-system-improvement)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: 과정 설명보다 완료 후 결과물 확인 선호 (CHANGELOG.md, retrospective.md)

**Examples**:
- Subtopic 완료 후 CHANGELOG.md 업데이트 확인
- Initiative 완료 후 retrospective 요청
- Git commit 메시지로 변경 사항 파악

**Application**:
- 진행 중 상세 설명 생략
- 완료 시점에만 요약 제공
- CHANGELOG.md, commit message로 추적 가능하게

**Sessions**:
- 2026-02-04: design-system-improvement - CHANGELOG.md 중심 문서화 (3회 확인)

---

## Observed Patterns (< 3 observations)

_All patterns promoted to Confirmed._

---

## Archived Patterns

### 문제 중심 제시 (Problem-First Approach) → Observation discontinued

**First Observed**: 2026-02-03 (Session: deferred-index)
**Final Observations**: 1 time
**Status**: Archived (not enough recurrence)

**Sessions**:
- 2026-02-03: deferred-index - 문제 정의 후 솔루션은 Agent에게 위임

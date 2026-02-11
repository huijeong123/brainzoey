# Decision Making Patterns

> **User**: sonjunhyek
> **Last Updated**: 2026-02-04
> **Total Patterns**: 3 (2 confirmed, 1 observed)

---

## Confirmed Patterns (3+ observations)

### 다양한 옵션 제시 선호 (Multiple Options) ✅

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: "방법은 다양하게 제안해줘" - 3개 이상 옵션 원함

**Preference**:
- 단일 추천보다 Options + Recommendation
- 각 옵션의 장단점 명확히
- 최소 3개 옵션

**Example**:
- architect-advisor 설계: Option A, B, C+D, D (4개)
- user-patterns 위치: _meta, user/, patterns (3개)
- tarot-monetization: MAU 목표 보수/중간/공격 (3개)

**Application**:
- 항상 3개 이상 옵션 제공
- 각 옵션에 pros/cons
- 추천 옵션 표시 (하지만 강요 안 함)

**Sessions**:
- 2026-02-03: claude-improvements - architect 설계 옵션 다양성
- 2026-02-04: tarot-monetization-strategy - MAU 목표, 패키지 선택

---

### 권장안 빠른 수용 (Quick Recommendation Accept) ✅

**First Observed**: 2026-02-04 (Initiative: tarot-monetization-strategy)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: AskUserQuestion에서 "(Recommended)" 표시된 옵션 선택 경향

**Preference**:
- 권장안이 명확하면 빠르게 수용
- 추가 설명 요청 드뭄
- 효율적 진행 선호

**Example**:
- 패키지 5종 승인: "전체 승인 (Recommended)" 선택
- 6개월 MAU 목표: "1,000 MAU (Recommended)" 선택
- Daily Check-in: "점진적 구조 (권장)" 선택

**Application**:
- 권장안 명확히 표시 (Recommended)
- 권장 이유 간략히 포함
- 선택지 3개 이하로 제한

**Sessions**:
- 2026-02-04: tarot-monetization-strategy - 3회 연속 권장안 선택

---

## Observed Patterns (< 3 observations)

### 신뢰 위임 (Trust Delegation) ✅

**First Observed**: 2026-02-04 (Initiative: design-system-improvement)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: "Hardcoding Removal 진행" → 구체적 방법 지정 안 함, Agent에게 how 위임

**Preference**:
- Agent에게 how 위임, what만 지시
- 중간 승인 불필요, 최종 결과 확인

**Example**:
- "Hardcoding Removal subtopic 진행" → 4개 파일 수정 방법은 Agent 결정
- "진행해줘" → 전체 프로세스 Agent에게 위임
- "/initiative:complete" 실행 여부는 사용자 명시적 요청 대기

**Application**:
- Subtopic 실행 시 상세 방법 묻지 않기
- 완료 후 검증 가능한 결과물 제시 (CHANGELOG, 파일 수정 내역)
- 회고는 항상 사용자 요청 대기 (자동 실행 아님)

**Sessions**:
- 2026-02-04: design-system-improvement - "진행해줘" 2회, "retrospect 안한 것 같은데" 명시적 요청

---

## Observed Patterns (< 3 observations)

### 단계적 의사결정 (Step-by-step Decision)

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 2 times
**Status**: Observed → Need 1 more confirmation

**Pattern**: 복잡한 결정을 한 번에 하기보다 단계적으로 나누어 진행 선호

**Triggers**: "하나씩 처리해볼까?" 같은 표현

**Preference**:
- 4가지 Open Questions → 2개로 나누어 제시
- 질문 1-2개 → 답변 → 다음 질문 1-2개

**Example**:
- 4가지 결정 사항을 2번의 AskUserQuestion으로 분할
- 첫 번째: 구현 옵션 + user-patterns 위치
- 두 번째: 자동 제안 시점 + Clear 전략

**Application**:
- 한 번에 여러 질문 피하기
- 최대 2개 질문으로 제한
- 단계적으로 나누어 진행

**Sessions**:
- 2026-02-03: claude-improvements - "A 먼저하자 하나씩 처리"

---

_Moved to Confirmed section above._

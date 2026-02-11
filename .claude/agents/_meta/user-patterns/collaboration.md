# Collaboration Patterns

> **User**: sonjunhyek
> **Last Updated**: 2026-02-04
> **Total Patterns**: 3 confirmed, 1 observed

---

## Confirmed Patterns (3+ observations)

---

### CHANGELOG.md 중심 문서화 ✅

**First Observed**: 2026-02-04 (Initiative: design-system-improvement)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: 모든 변경 사항 CHANGELOG.md에 기록, 섹션별 분류

**Effectiveness**: 5/5

**Context**: Initiative 완료 시 CHANGELOG.md 업데이트 우선

**Example**:
- Subtopic 07, 08, 09 완료 → 즉시 CHANGELOG.md 업데이트
- Added, Improved, Fixed, Identified 섹션 분류
- 사용자는 CHANGELOG.md로 변경 사항 파악

**Application**:
- 모든 변경 사항 CHANGELOG.md에 기록
- 섹션별 분류 (Added, Improved, Fixed, Identified)
- 단일 진입점으로 변경 이력 파악

**Sessions**:
- 2026-02-04: design-system-improvement - CHANGELOG.md 우선 업데이트 (3회)

---

## Observed Patterns (< 3 observations)

### 전체 프로세스 완료 선호 (End-to-End Completion) ✅

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: 설계 → 구현 → 검증 전체 과정을 한 흐름으로 원함

**Effectiveness**: 5/5

**Context**: "진행해줘" 같은 간결한 지시

**Example**:
- architect-advisor 설계 요청
- 바로 이어서 Open Questions
- 바로 이어서 구현
- 커밋까지 완료

**Application**:
- 중간 확인 질문 최소화
- 설계만 물어봤어도 구현까지 제안
- TodoWrite로 진행만 표시, 중간 보고 안 함

**Sessions**:
- 2026-02-03: claude-improvements - 설계부터 커밋까지 연속
- 2026-02-04: design-system-improvement - 9개 subtopic 연속 완료 (3회 확인)

---

### architect-advisor 활용 패턴

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 2 times
**Status**: Observed

**Pattern**: 복잡한 시스템 설계 시 architect-advisor 먼저 활용

**Effectiveness**: 5/5

**Context**: `/retrospect-and-clear` 같은 새 시스템 설계

**Example**:
- 사용자 아이디어 제시
- Agent가 architect-advisor에게 설계 의뢰
- 고품질 ADR 형식 설계 받음
- Open Questions로 사용자 결정
- 구현

**Application**:
- 복잡도 높은 기능 = architect 먼저
- ADR 형식 설계 문서 생성
- 사용자는 설계 검토 + 결정만

**Sessions**:
- 2026-02-03: claude-improvements - /retrospect-and-clear 설계

---

### TodoWrite 진행 가시화 ✅

**First Observed**: 2026-02-03 (Session: claude-improvements)
**Observations**: 3 times
**Status**: Confirmed

**Pattern**: 다단계 작업 시 TodoWrite로 진행 상황 실시간 표시

**Effectiveness**: 5/5

**Context**: 7단계 구현 작업

**Example**:
- Todo 7개 생성
- 각 단계 완료 시 즉시 업데이트
- in_progress → completed 명확히 표시

**Application**:
- 3단계 이상 작업 = TodoWrite 필수
- 실시간 업데이트
- 완료 시 즉시 마킹

**Sessions**:
- 2026-02-03: claude-improvements - 7단계 Todo 순차 완료
- 2026-02-04: design-system-improvement - (미사용 - Initiative는 TodoWrite 불필요)

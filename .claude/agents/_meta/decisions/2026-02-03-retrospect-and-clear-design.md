# Decision: /retrospect-and-clear Design & Implementation

**Date**: 2026-02-03
**Context**: reading-v2-quality-improvements 회고 기반 시스템 개선
**Participants**: User (sonjunhyek) + Agent (general) + architect-advisor (aff472b)

---

## Background

reading-v2-quality-improvements retrospective에서 5가지 .claude 시스템 개선 제안이 도출됨:
- Priority 1: /initiative:complete 자동화
- Priority 2: Retrospective 자동 트리거
- Priority 3: Draft Subtopic 패턴 문서화
- Priority 4: Subtopic 템플릿
- Priority 5: Commit message 자동화

사용자가 "retrospect & clear" 아이디어 제시:
- 회고 + context clear 통합
- 트리거: Initiative 완료, context 95%, 새 주제, 명시적 호출
- 셀프 개선 의사결정 기록

---

## Options Considered

### Decision 1: 구현 방식

#### Option A: /initiative:complete 확장
**Pros**:
- 단일 진입점
- 기존 플로우 자연스러운 확장

**Cons**:
- Initiative 없는 일반 대화에서 사용 불가

**Effort**: Low

---

#### Option B: 독립 스킬
**Pros**:
- 어디서든 호출 가능
- Initiative 없어도 사용

**Cons**:
- /initiative:complete와 중복 가능성

**Effort**: Medium

---

#### Option C+D: Hybrid + 자동 제안 (선택됨)
**Pros**:
- 독립 호출 + 자동 통합 모두 가능
- 작업 완료 감지 시 자동 제안
- 가장 유연

**Cons**:
- 약간의 조율 로직 필요
- 자동 감지가 주관적일 수 있음

**Effort**: Medium-High

---

### Decision 2: 명령어 이름

#### Option A: /rc (축약)
**Pros**: 타이핑 빠름
**Cons**: 의미 불명확

#### Option B: /retrospect-and-clear (선택됨)
**Pros**: 명확한 의미
**Cons**: 길음

**Rationale**: 사람이 자주 사용하지 않으니 명확성 중요

---

### Decision 3: user-patterns 위치

#### Option A: .claude/agents/_meta/user-patterns/ (선택됨)
**Pros**: agent 관련 메타데이터와 같은 계층
**Cons**: None

#### Option B: .claude/user/sonjunhyek/patterns/
**Pros**: 사용자별 분리, git ignored 가능
**Cons**: 복잡도 증가

---

### Decision 4: 자동 제안 시점

**선택**: All triggers enabled
- ✅ Initiative 완료 시
- ✅ Context **80%** 사용 시
- ✅ 새 주제 감지 (간단한 로직)
- ✅ 명시적 호출

**Rationale**: 모든 트리거 활성화, 유연성 최대화. 기본 권장 75% 이하 유지를 위해 80%로 설정.

---

### Decision 5: Clear 전략

#### Option A: 별도 시스템 (sessions/) (선택됨)
**Pros**: 더 상세하고 맞춤형 요약, 회고 내용 포함
**Cons**: /compact과 중복 가능

#### Option B: /compact 활용
**Pros**: 단순
**Cons**: 커스터마이징 제한

---

## Final Decisions

1. ✅ **구현 방식**: Option C+D (Hybrid + 자동 제안)
2. ✅ **명령어**: `/retrospect-and-clear` (축약 없음)
3. ✅ **user-patterns**: `.claude/agents/_meta/user-patterns/`
4. ✅ **트리거**: All enabled (80% context threshold)
5. ✅ **Clear**: 별도 시스템 (sessions/)

---

## Rationale

**Option C+D 선택 이유**:
- 독립 호출로 유연성 확보
- Initiative 완료 시 자동 통합
- 작업 완료 감지 시 자동 제안
- 사용자가 거부 가능 (강제 아님)

**명령어 전체 이름 사용**:
- 사람이 자주 사용하지 않음
- 명확성이 편의성보다 중요

**Context 80% 기준** (2026-02-03 수정):
- 기본 권장 75% 이하 유지를 위해 80%로 설정
- 여유 있는 시점에 회고하여 효과적인 작업 정리 가능

---

## Pattern Extracted

### Category: architecture

**Rule**: 복잡한 시스템 설계 시 architect-advisor 먼저 활용

**Evidence**: `/retrospect-and-clear` 설계를 architect에게 위임 → 고품질 ADR 문서

**Apply to**:
- 모든 복잡한 기능 설계
- `.claude/agents/_meta/user-patterns/collaboration.md`

---

### Category: decision-making

**Rule**: 복잡한 결정은 Open Questions로 단계적 처리

**Evidence**: 4가지 결정을 2번의 AskUserQuestion으로 분할 → 빠른 결정

**Apply to**:
- `.claude/agents/_meta/user-patterns/decision-making.md`

---

## Status

- [x] Recorded
- [x] Applied to system (구현 완료)
- [ ] Validated in practice (이번 회고가 첫 실전)

---

## Follow-up

1. ✅ `/retrospect-and-clear` 구현 완료
2. 🔄 첫 실전 사용 (이번 회고)
3. ⏳ 사용자 피드백 수집
4. ⏳ 개선사항 반영

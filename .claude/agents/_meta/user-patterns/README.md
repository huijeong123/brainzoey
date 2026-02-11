# User Patterns

> **Purpose**: 사용자 선호도 및 협업 패턴을 학습하고 누적
> **Version**: 1.0.0
> **Updated by**: Triple Retrospective (Part 3)

---

## Overview

이 디렉토리는 Triple Retrospective의 Part 3 (User Collaboration Retrospective) 결과가 누적되는 곳입니다.

매 회고마다:
1. 사용자 선호도 관찰 → 해당 파일에 추가
2. 패턴이 3회 이상 반복 → "확정 패턴"으로 승격
3. 확정 패턴은 모든 agent가 참조하여 일관된 협업 스타일 유지

---

## File Structure

```
user-patterns/
├── README.md               # 이 파일
├── communication.md        # 커뮤니케이션 선호도
├── decision-making.md      # 의사결정 스타일
├── collaboration.md        # 협업 패턴
└── history.md              # 변화 추적 로그
```

---

## Usage

### Reading Patterns

모든 agent는 작업 시작 시 이 파일들을 읽어 사용자 선호도를 파악합니다:

```markdown
# Before starting work
1. Read: .claude/agents/_meta/user-patterns/communication.md
2. Read: .claude/agents/_meta/user-patterns/decision-making.md
3. Read: .claude/agents/_meta/user-patterns/collaboration.md
4. Apply learned patterns throughout the session
```

### Writing Patterns

Triple Retrospective (Part 3) 수행 시 자동으로 업데이트됩니다:

```markdown
# After retrospective
1. Extract patterns from Part 3
2. Append to relevant files (communication.md, decision-making.md, collaboration.md)
3. If pattern repeats 3+ times → Mark as "Confirmed Pattern"
4. Log changes in history.md
```

---

## Pattern Lifecycle

```
Session 1: 관찰 → Part 3 회고 → 기록 (Observed)
     ↓
Session 2: 재확인 → 업데이트 (Confirmed x2)
     ↓
Session 3: 확정 → 마킹 (Confirmed Pattern x3+)
     ↓
모든 Agent가 이 패턴 참조 → 일관된 협업
```

---

## Best Practices

### ✅ Good Pattern Recording

```markdown
## [Pattern Name]
**Observed**: 2026-02-03 (Session: claude-improvements)
**Confirmed**: 3 times
**Pattern**: 사용자는 한국어 설명 + 영어 코드 혼용 선호
**Example**: "XState 사용"이 아닌 "XState를 사용"
**Application**: 개념 설명은 한국어, 기술 용어는 영어 유지
```

### ❌ Bad Pattern Recording

```markdown
## Pattern
사용자는 한국어를 좋아함
```

(너무 모호함, 구체적 예시 없음, 적용 방법 불명확)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial: communication, decision-making, collaboration files |

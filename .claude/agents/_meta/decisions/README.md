# Decision Records

> **Purpose**: 의사결정 과정 및 근거 기록
> **Format**: Individual markdown files per decision
> **Source**: Triple Retrospective Part 2 & Part 3

---

## Overview

이 디렉토리는 주요 의사결정을 기록하여:
1. 결정 근거를 명확히 보존
2. 반복 패턴 발견
3. user-patterns/ 또는 agent prompt에 반영

---

## File Naming Convention

```
{date}-{topic-slug}.md

Examples:
- 2026-02-03-retrospect-and-clear-design.md
- 2026-02-03-initiative-automation.md
```

---

## Decision Record Template

```markdown
# Decision: [Title]

**Date**: YYYY-MM-DD
**Context**: [어떤 대화/Initiative에서]
**Participants**: User + [Agent]

## Background

[의사결정이 필요한 배경]

## Options Considered

### Option A: [Name]
**Pros**:
- [장점 1]
- [장점 2]

**Cons**:
- [단점 1]
- [단점 2]

**Effort**: Low / Medium / High

### Option B: [Name]
[same structure]

## Decision

[선택된 옵션]

## Rationale

[왜 이 옵션을 선택했는지]

## Pattern Extracted

- **Category**: communication / architecture / workflow
- **Rule**: [일반화된 규칙]
- **Apply to**: user-patterns/{category}.md 또는 agent prompt

## Status

- [x] Recorded
- [ ] Applied to system
- [ ] Validated in practice

## Follow-up

[이 결정으로 인한 후속 작업]
```

---

## Lifecycle

```
의사결정 발생
     ↓
Retrospective에서 추출
     ↓
decisions/{date}-{topic}.md 기록
     ↓
패턴 3회 이상 반복
     ↓
user-patterns/ 또는 agent prompt 반영
     ↓
archived/ 이동 (적용 완료)
```

---

## Archive Policy

결정이 시스템에 반영되고 검증된 후:
```bash
mv {date}-{topic}.md archived/{date}-{topic}.md
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial setup |

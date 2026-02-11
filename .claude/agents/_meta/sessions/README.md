# Session Summaries (Compact Summaries)

> **Purpose**: Context clear 전 맥락 저장
> **Format**: Individual markdown files per session
> **Created by**: `/retrospect-and-clear`

---

## Overview

이 디렉토리는 context clear 전에 생성되는 compact summary를 저장합니다.

**목적**:
1. Clear 후에도 맥락 복원 가능
2. 다음 세션에서 빠른 재시작
3. 미완성 작업 추적

**관계**:
- `/compact` (Claude Code 내장): 대화 전체 압축
- `sessions/`: 회고 + 결정사항 + 미완성 작업 포함

---

## File Naming Convention

```
{date}-{topic-slug}.md

Examples:
- 2026-02-03-claude-improvements.md
- 2026-02-05-tarot-ia-docs.md
```

---

## Compact Summary Template

```markdown
# Session Summary: {topic}

**Date**: YYYY-MM-DD
**Duration**: ~X hours
**Context Usage**: XX%
**Trigger**: initiative_complete / context_95 / topic_switch / explicit

---

## Key Decisions

1. **[Decision 1]**
   - Options: A / B / C
   - Choice: B
   - Rationale: [간단한 근거]
   - Reference: .claude/agents/_meta/decisions/{date}-{topic}.md

2. **[Decision 2]**
   [...]

---

## Files Modified

| File | Changes |
|------|---------|
| path/to/file.ts | [변경 내용 요약] |
| path/to/file2.md | [변경 내용 요약] |

---

## Unfinished Work

- [ ] [미완성 작업 1]
  - Context: [배경]
  - Next steps: [다음 단계]

- [ ] [미완성 작업 2]
  [...]

---

## Next Session Instructions

다음 세션에서 이 파일을 읽으면 맥락 복원 가능:

### 필수 읽기
- Read: .claude/agents/_meta/sessions/{date}-{topic}.md (this file)
- Read: .claude/initiatives/archived/{slug}/retrospective.md (if applicable)

### 선택 읽기
- Read: .claude/agents/_meta/decisions/{date}-*.md (관련 결정)
- Read: .claude/agents/_meta/user-patterns/*.md (패턴 확인)

---

## Improvements Applied

**Prompt Improvements**:
- [Agent]: [적용된 개선사항]

**User Patterns Learned**:
- Communication: [학습된 패턴]
- Decision Making: [학습된 패턴]
- Collaboration: [학습된 패턴]

---

## Retrospective Link

[Triple Retrospective](../../../initiatives/archived/{slug}/retrospective.md)
```

---

## Usage

### Creating Summary

Automatically created by `/retrospect-and-clear`:
```
/retrospect-and-clear
  ↓
Phase 2: Triple Retrospective
  ↓
Phase 3: Persist
  ↓
Phase 4: Clear Decision
  ↓
sessions/{date}-{topic}.md 생성
```

### Resuming Session

다음 세션 시작 시:
```markdown
User: "이전 {topic} 작업 이어서 하자"
Agent:
1. Read: .claude/agents/_meta/sessions/{latest}-{topic}.md
2. 맥락 복원
3. 미완성 작업 확인
4. 작업 재개
```

---

## Archive Policy

Session summary는 영구 보관:
- 삭제하지 않음
- 필요 시 참조 가능
- 패턴 학습에 활용

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial setup |

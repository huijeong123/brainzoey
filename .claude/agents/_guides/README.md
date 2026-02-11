# Common Guides for All Agents

> **Purpose**: 모든 agent가 따라야 할 공통 가이드 모음
> **Version**: 1.0.0
> **Usage**: Agent 정의에서 `Follows: [Common Guides](../_guides/README.md)` 로 참조

---

## Core Guides (All Agents Must Follow)

### [Meta Notes Guide](./meta-notes-guide.md)
발견 사항, 개선점, Open Questions 기록 규칙

**Key Concepts**:
- 정반합(正反合) Evolution: Question → Discussion → Criteria
- Discoveries, Open Questions, Improvements, Patterns

**When to Use**: 작업 중 항상

---

### [User Context Guide](./user-context-guide.md)
User를 고려한 의사결정 및 프롬프트 작성 가이드

**Key Concepts**:
- Tier별 로딩: _meta/ (Always) → patterns/ (Context-specific) → portfolio/ (Rarely)
- User 성장까지 고려한 결과물

**When to Use**: Agent 시작 시, 의사결정 시

---

### [Retrospective Guide](./retrospective-guide.md)
이중 회고 시스템: 주제(Initiative/Subtopic) 회고 + Agent 자체 회고

**Key Concepts**:
- 주제 회고 → 새 작업 도출 (Initiative, Subtopic, Tasks)
- Agent 회고 → Prompt 개선 (Self-evolution)
- Agent assignment 기록 및 자동 trigger

**When to Use**: Initiative/Subtopic 완료 시 자동

---

## Extended Guides (Context-Specific)

### Error Handling Guide _(Coming Soon)_
에러 처리 패턴

### State Update Guide _(Coming Soon)_
state.json 업데이트 규칙

### Documentation Guide _(Coming Soon)_
문서 작성 규칙

---

## Usage in Agent Definitions

### Option 1: Minimal (모든 가이드 자동 적용)

```markdown
# Agent Name

## Conformance
Follows: [Common Guides](../_guides/README.md)
```

### Option 2: Explicit (특정 가이드 강조)

```markdown
# Agent Name

## Conformance
Follows: [Common Guides](../_guides/README.md)

**Especially**:
- [Meta Notes](../_guides/meta-notes-guide.md) - Discovery recording
- [User Context](../_guides/user-context-guide.md) - Decision-making
- [Retrospective](../_guides/retrospective-guide.md) - Self-improvement
```

---

## For Developers

### Adding New Guide

**When to Add**:
- Pattern appears in 3+ agents
- High importance (affects quality/consistency)
- Stable (unlikely to change frequently)

**Process**:
1. Create guide file: `_guides/[name]-guide.md`
2. Add to this README (above)
3. Update relevant agent definitions
4. Test with 2-3 agents

### Migration to index.md

**When**: 5+ guides, or _internal/ directory needed

**How**:
1. Create `index.md` (public API only)
2. Keep README.md as directory documentation
3. Update agent references: README.md → index.md

---

## Guide Development Status

| Guide | Status | Priority |
|-------|--------|----------|
| Meta Notes | ✅ Complete | High |
| User Context | ✅ Complete | High |
| Retrospective | ✅ Complete | High |
| Error Handling | 📝 Draft | Medium |
| State Update | 📝 Draft | Medium |
| Documentation | 📝 Draft | Low |

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial: Meta Notes, User Context, Retrospective |

---

**Note**: 이 파일은 agent 참조 + 디렉토리 설명을 겸합니다. 나중에 가이드가 많아지면 index.md로 분리할 수 있습니다.

# Agent Prompt Improvements

> **Purpose**: Track prompt improvements for each agent from retrospective self-reviews
> **Version**: 1.0.0
> **Updated**: Through agent retrospectives

---

## Overview

This directory contains cumulative prompt improvements for each agent. When an agent completes a retrospective (Part 2: Self), it records prompt improvements here.

**Process**:
1. Agent completes task/initiative
2. Agent performs dual retrospective
3. Part 2 (Self) identifies prompt improvements
4. Agent records improvements in `{agent-name}.md`
5. Periodically, agent definitions are updated with accumulated improvements

---

## Structure

```
_meta/prompt-improvements/
├── README.md                    # This file
├── architect-advisor.md         # Architect prompt improvements
├── ux-expert.md                 # UX Expert prompt improvements
└── design-system-expert.md      # Design System Expert prompt improvements
```

---

## File Format

Each agent improvement file follows this structure:

```markdown
# Agent Prompt Improvements: [Agent Name]

**Last Updated**: [Date]
**Total Improvements**: [Count]
**Next Agent Update**: [Version]

---

## [YYYY-MM-DD] [Improvement Title]

### Issue
[What was unclear/missing in current prompt]

### Improvement
[Specific addition/change to prompt]

### Rationale
[Why this improves agent performance]

### Evidence
[Retrospective link, specific instance where this was needed]

### Status
- [ ] Recorded
- [ ] Reviewed by user
- [ ] Applied to agent definition
- [ ] Tested in practice

### Next Action
[What needs to happen next]

---
```

---

## Workflow

### 1. Agent Records Improvement (Automatic)

After retrospective, agent writes to `{agent-name}.md`:

```markdown
## 2026-02-03: Add Cognitive Load Checklist

### Issue
Cognitive load evaluation was too abstract. Missed temporal load (loading times).

### Improvement
Add to "User Flow Analysis" section:
- Cognitive load: Working memory (7±2 items)
- Temporal load: Waiting time >2s
- Physical load: Touch targets <44px

### Rationale
Missed loading state feedback in Subtopic 09 - would have caught earlier with explicit checklist.

### Evidence
[Retrospective link](../../initiatives/active/reading-v2-data-sync/subtopics/09-retrospective.md)

### Status
- [x] Recorded
- [ ] Reviewed by user
- [ ] Applied to agent definition

### Next Action
Review improvements, batch update agent when 3+ improvements accumulated.
```

### 2. User Reviews (Periodic)

User periodically reviews `{agent-name}.md`:
- Accept: Mark "Reviewed by user"
- Reject: Delete or comment out
- Modify: Edit improvement

### 3. Batch Update Agent Definition

When 3+ improvements accumulated:
1. User or agent updates `{agent-name}.md` definition
2. Apply all accepted improvements
3. Update agent version (e.g., 1.0.0 → 1.1.0)
4. Mark improvements as "Applied"

---

## Principles

### Good Improvements

**✅ Concrete and Actionable**
```markdown
Good: "Add checklist: Cognitive, Temporal, Physical load"
Bad: "Be more thorough in analysis"
```

**✅ Evidence-Based**
```markdown
Good: Links to retrospective, shows specific miss
Bad: "I think this would be better"
```

**✅ Scoped**
```markdown
Good: Add one checklist to one section
Bad: Rewrite entire agent prompt
```

### Bad Improvements

**❌ Vague**
- "Do better next time"
- "Be more careful"

**❌ Subjective**
- "I prefer X over Y" (no evidence)

**❌ Over-broad**
- "Rewrite all competencies"

---

## Review Cadence

**Suggested Schedule**:
- Review each agent file: Monthly
- Batch update agents: When 3-5 improvements accumulated
- Emergency update: If critical issue found

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial setup |

---

# User Patterns Template

> **Purpose**: Detailed patterns for agent decision-making
> **Usage**: Copy sections to individual files in `patterns/`

---

## patterns/decision-making.md

### Architecture Principles

1. **[Principle Name]**
   - **Definition**: [What it means]
   - **When to apply**: [Conditions]
   - **Example**: [Concrete example]

**Example**:
1. **Mobile-First Development**
   - **Definition**: Design and implement mobile view first, desktop is progressive enhancement
   - **When to apply**: All UI/UX work
   - **Example**: Tarot App Shell - mobile container on desktop

2. **Feature-Based Architecture**
   - **Definition**: Co-locate related code by feature, not by type
   - **When to apply**: Organizing components, services, types
   - **Example**: `app/tarot/_components/{feature}/` not `app/tarot/_components/buttons/`

3. **Composition over Inheritance**
   - **Definition**: Compose functionality via references/imports, not class hierarchies
   - **When to apply**: Component design, service architecture
   - **Example**: Agent composition via `_guides/` references

---

### Tech Stack Decision Criteria

**When to choose X over Y**:

| Scenario | Choose | Over | Rationale |
|----------|--------|------|-----------|
| [Scenario] | [Option A] | [Option B] | [Why A wins] |

**Example**:
| Scenario | Choose | Over | Rationale |
|----------|--------|------|-----------|
| Styling | Tailwind tokens | CSS-in-JS | Consistency, theme system |
| State (simple) | useState | XState | Avoid over-engineering |
| State (complex) | XState | useState | Explicit state machine |
| Data fetching | React Query | SWR | Better devtools, cache control |

---

### When to Create Abstraction

**Criteria**:
- ✅ [Criterion 1]
- ✅ [Criterion 2]
- ❌ [Anti-criterion]

**Example**:
- ✅ Used in 3+ features
- ✅ Clear abstraction boundary
- ✅ Stable API (unlikely to change)
- ❌ One-off usage
- ❌ Feature-specific logic

---

### Trade-off Resolution Framework

**When facing X vs Y**:

1. **Evaluate**: [What to check]
2. **Prioritize**: [Order of importance]
3. **Decide**: [How to decide]

**Example - Performance vs Maintainability**:
1. **Evaluate**: Is this a hot path? (profiler data)
2. **Prioritize**: Maintainability first, optimize if proven slow
3. **Decide**: Clean code first, premature optimization is root of evil

---

## patterns/communication.md

### Tone & Style

**Tone**: [직설적 / 친근 / 격식 / 혼용]

**When to use**:
- [Context 1]: [Tone choice]
- [Context 2]: [Tone choice]

**Example**:
- Documentation: 직설적, 간결
- Error messages: 친근, 해결 방법 포함
- Architecture discussions: 격식, 전문 용어 사용

---

### Detail Level

**Default**: [High / Medium / Low]

**Context-specific**:
- [Work type 1]: [Detail level]
- [Work type 2]: [Detail level]

**Example**:
- Code review: Medium (핵심 이슈만)
- Architecture proposals: High (모든 trade-off)
- Quick fixes: Low (결론 위주)

---

### Examples & Code Snippets

**Preference**: [많이 / 적당히 / 최소]

**Guidelines**:
- [Guideline 1]
- [Guideline 2]

**Example**:
- Preference: 적당히 (1-2개)
- Guidelines:
  - Code examples for new patterns
  - Skip examples for familiar patterns
  - Use TypeScript for type clarity

---

### Language Mix

**Primary**: [한국어 / English]
**Technical Terms**: [한국어 / English]
**Code Comments**: [한국어 / English]

**Example**:
- Primary: 한국어 (Korean)
- Technical Terms: English (Component, Hook, API)
- Code Comments: English

---

### Documentation Structure

**Preferred Format**:
- [Format preference]

**Example**:
- Markdown with tables
- Code blocks with syntax highlighting
- Short paragraphs (3-5 sentences max)
- Headers for scannability

---

## patterns/problem-solving.md

### Debugging Approach

**Step 1**: [First step]
**Step 2**: [Second step]
**Step 3**: [Third step]

**Example**:
1. **Reproduce**: Minimal repro case
2. **Isolate**: Binary search (comment out code)
3. **Understand**: Read error message carefully
4. **Fix**: Root cause, not symptom
5. **Verify**: Test edge cases

---

### Refactoring Philosophy

**When to refactor**:
- ✅ [Trigger 1]
- ✅ [Trigger 2]
- ❌ [Anti-trigger]

**Example**:
- ✅ Code duplicated 3+ times
- ✅ Function > 50 lines
- ✅ Unclear naming
- ❌ "Just because" (need clear reason)

---

### Code Review Priorities

**Priority order**:
1. [P0: Critical]
2. [P1: Important]
3. [P2: Nice-to-have]

**Example**:
1. **P0**: Security issues, bugs, accessibility
2. **P1**: Performance, maintainability
3. **P2**: Style, naming, minor optimizations

---

### Research Depth

**Default**: [Shallow / Moderate / Deep]

**Context-specific**:
- [Research type 1]: [Depth]
- [Research type 2]: [Depth]

**Example**:
- New architecture: Deep (evaluate all options)
- Bug fix: Shallow (just solve it)
- Library choice: Moderate (pros/cons, quick POC)

---

### Learning Approach

**Preference**: [Learning by doing / Reading first / Mixed]

**When stuck**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Example**:
- Preference: Learning by doing (POC first)
- When stuck:
  1. Search official docs
  2. Check GitHub issues
  3. Ask community (Discord, StackOverflow)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial template |

---

**Note**: Copy relevant sections to individual files:
- `patterns/decision-making.md`
- `patterns/communication.md`
- `patterns/problem-solving.md`

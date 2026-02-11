# Meta Notes Guide

> **Purpose**: Agent가 작업 중 발견, 개선, 질문을 기록하여 정반합(正反合) 진화를 가능하게 하는 공통 규칙
> **Version**: 1.0.0
> **Applies to**: All agents

---

## Philosophy: 정반합(正反合) Evolution

### Phase 1: 반(反) - Question
```
Agent discovers ambiguity
     ↓
Records in meta-notes.md: Open Questions
     ↓
Human reviews
```
**특징**: 느리지만 맥락 구축

### Phase 2: 합(合) - Discussion
```
Human ↔ Agent discussion
     ↓
Decision logged (meetings/, decisions/)
     ↓
Pattern extracted
```
**특징**: 기준 형성

### Phase 3: 정(正) - Autonomy
```
Agent references decision-criteria/
     ↓
Makes autonomous decision
     ↓
Human reviews result only
```
**특징**: 빠르고 일관됨

---

## File Naming Convention

### Location
```
{work_dir}/meta-notes.md
```

### Examples
```
# Initiative research
.claude/initiatives/active/[name]/research/official-practices-meta-notes.md

# Knowledge study
.claude/knowledge/studies/[topic]/meta-notes.md

# Subtopic execution
.claude/initiatives/active/[name]/subtopics/02-architecture-meta-notes.md
```

---

## Document Structure

```markdown
# Meta Notes: [Context]

> Created: [Date]
> Agent: [Agent name]
> Phase: [Question / Discussion / Autonomy]
> Related: [Links to main work]

---

## Discoveries

### [Discovery Title]
- **What**: [무엇을 발견했는가]
- **Context**: [어떤 맥락에서]
- **Significance**: [왜 중요한가]
- **Covered by**: [기존으로 커버? Yes/No]
- **Recommendation**: [새 항목 / 기존 통합 / 참고만]

---

## Open Questions 🔵

> 이 섹션이 핵심: Agent와 User의 대화 시작점

### [Question Title]
- **Question**: [해결되지 않은 질문]
- **Why important**: [왜 중요한가]
- **Ambiguity**: [애매한 포인트 구체적 설명]
- **Options**: [가능한 선택지들]
- **Decision criteria needed**: [결정을 위해 필요한 기준]
- **User context needed**: [User의 어떤 정보/선호가 필요한가]
- **Status**: [open / discussing / resolved]
- **Resolution**: [해결 시 링크 to decisions/]

**Examples:**
- Architecture ambiguity: "Should X be in A or B?"
- Trade-off: "Performance vs Maintainability?"
- User preference: "Do you prefer explicit or implicit?"

---

## Improvements

### [Improvement Title]
- **Current**: [현재 방식]
- **Issue**: [문제점]
- **Proposed**: [개선 방안]
- **Apply to**: [다음 작업]

---

## Patterns

### [Pattern Title]
- **Context**: [상황]
- **Pattern**: [발견한 패턴]
- **Reusable**: [재사용 형태]
- **Extract to**: [decision-criteria/ 또는 knowledge/]
```

---

## Open Questions: 작성 가이드

### ✅ Good Questions

1. **아키텍처 애매성**
   ```markdown
   ### Should meta-notes be per-agent or shared?
   - **Options**:
     1. Each agent writes own meta-notes (독립성)
     2. Shared meta-notes.md (통합성)
   - **Trade-off**: Context efficiency vs Independence
   - **User context needed**: How do you value efficiency vs clarity?
   ```

2. **선호도 불명확**
   ```markdown
   ### Explicit links vs Implicit references?
   - **Options**:
     1. `[guide](path)` - 명시적
     2. "Follows guide X" - 암시적
   - **User context needed**: Your preference on explicitness
   ```

3. **Trade-off 결정**
   ```markdown
   ### Template completeness vs Simplicity?
   - **Context**: Agent template can be very detailed or minimal
   - **Trade-off**:
     - Detailed: 낮은 학습 곡선, 높은 유지보수
     - Minimal: 높은 유연성, 학습 필요
   - **Decision criteria needed**: When to choose which?
   ```

### ❌ Bad Questions

- "이게 맞나요?" (너무 모호)
- "A가 나을까요?" (옵션 없음, trade-off 불명확)
- "더 좋은 방법은?" (기준 불명)

---

## Integration: Question → Decision → Criteria

### 1. Question Phase (meta-notes.md)
```markdown
## Open Questions

### How to structure shared guidelines?
- **Status**: open
```

### 2. Discussion Phase (meetings/ 또는 decisions/discussions/)
```markdown
# Discussion: Shared Guidelines Structure

## Participants
- Human (junhyek)
- Claude (initiative.researcher)

## Question
[From meta-notes]

## Options Explored
1. Inheritance: base-agent.md
2. Composition: _guides/ references
3. Duplication: each agent standalone

## Trade-offs Discussed
[구체적 논의]

## Decision
→ Composition (Explicit references)

## Reasoning
- User values context efficiency
- User prefers explicit over implicit
- DRY principle important to user

## Patterns Learned
- User decision style: Compare options with concrete metrics
- User priority: Efficiency > Simplicity > Explicitness
```

### 3. Criteria Extraction (user/patterns/decision-making.md)
```markdown
# Architecture Decision Criteria

## Learned from
- [Discussion: Shared Guidelines Structure](../../initiatives/.../meetings/01.md)

## Principles
1. **Context Efficiency First**
   - Minimize duplication
   - Reference > Embed

2. **Explicitness Over Implicitness**
   - `[guide](path)` > "follows guide"
   - Markdown links > Text mentions

3. **DRY (Don't Repeat Yourself)**
   - Extract common patterns
   - Composition over inheritance

## When to Create Shared Guide
- ✅ Pattern appears 3+ times
- ✅ High importance (affects multiple agents)
- ✅ Stable (unlikely to change)
- ❌ One-off usage
- ❌ Agent-specific logic
```

### 4. Agent References Criteria (agent definition)
```markdown
# Initiative Researcher Agent

## User Context
This agent follows user's decision criteria:
- [Architecture Criteria](../../user/patterns/decision-making.md)
- [Research Preferences](../../user/patterns/research.md)

## Operation
When encountering ambiguity:
1. Check decision-criteria/ first
2. If covered → autonomous decision
3. If not → Open Question in meta-notes.md
```

---

## Template vs Custom

### Template (공통, git tracked)
```
.claude/agents/_guides/meta-notes-guide.md  ← 이 파일
```

### Custom (개인, git ignored)
```
.claude/user/{user}/patterns/
├── decision-making.md
├── communication.md
└── problem-solving.md
```

**Rule**:
- Template: 구조, 프로세스, 규칙
- Custom: 개인 선호, 결정 기준, 패턴

---

## When to Write

### ✅ Write Open Question When
- 아키텍처 애매성 발견
- Trade-off 결정 필요
- User 선호도 불명확
- 결정 기준 부재

### ✅ Write Discovery When
- 새로운 독립 영역 발견
- 범위 초과 발견
- 재사용 가능한 패턴

### ❌ Don't Write When
- 사소한 메모 (작업 문서에)
- 이미 커버된 내용
- 불확실한 추측

---

## Writing Guidelines

### 1. Open Questions는 구체적으로
❌ "이게 맞나요?"
✅ "Context efficiency vs Independence - which to prioritize?"

### 2. Options 명시
❌ "A가 나을까요?"
✅ "A (장점) vs B (장점) - trade-off: X"

### 3. User context 명시
❌ "결정이 필요합니다"
✅ "User preference needed: explicitness vs simplicity"

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial: 정반합 evolution model (adapted from vatty) |

---

**Note**: 이 가이드도 정반합으로 진화합니다. Open Questions 패턴이 발견되면 이 문서에 추가하세요.

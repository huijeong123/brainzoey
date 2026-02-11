# Decision-Making Patterns: sonjunhyek

> **Tier**: 2 (Context-specific load)
> **When to load**: Architecture decisions, tech stack choices, trade-off evaluations
> **Last updated**: 2026-02-03

---

## Architecture Principles

### 1. Mobile-First Development

- **Definition**: Design and implement mobile view first (320px+), desktop is progressive enhancement
- **When to apply**: All UI/UX work in Tarot project
- **Example**:
  ```tsx
  // Good: Mobile first → Desktop enhancement
  className="p-4 text-base md:p-6 lg:p-8 lg:text-lg"

  // Bad: Desktop first
  className="lg:p-8 lg:text-lg p-4 text-base"
  ```
- **Rationale**: Tarot project App Shell pattern - mobile container even on desktop

### 2. Feature-Based Architecture (Bulletproof)

- **Definition**: Co-locate related code by feature, not by type
- **When to apply**: Organizing components, services, types, repositories
- **Example**:
  ```
  ✅ Good: src/features/admin/
    ├── services/
    ├── repositories/
    ├── components/
    ├── types/
    └── index.ts (public API)

  ❌ Bad: src/
    ├── services/adminService.ts
    ├── components/AdminButton.tsx
    └── types/admin.ts
  ```
- **Rationale**: Admin feature 참고 - 레이어 분리 명확, Public API 정리

### 3. Composition over Inheritance

- **Definition**: Compose functionality via references/imports, not class hierarchies
- **When to apply**: Component design, agent architecture, service patterns
- **Example**:
  ```markdown
  ✅ Good: Agent references _guides/
  Follows: [Common Guides](../_guides/README.md)

  ❌ Bad: Agent extends base-agent
  class UxExpert extends BaseAgent { }
  ```
- **Rationale**: Explicit > Implicit, Context efficiency, DRY

### 4. Progressive Enhancement

- **Definition**: Core experience first, enhancements are optional
- **When to apply**: Feature design, graceful degradation
- **Example**:
  - Core: Mobile portrait (320px+) - must work
  - Enhanced: Tablet landscape (768px+) - larger touch targets
  - Delightful: Desktop (1024px+) - side panels, hover effects

### 5. Long-term Stability over Quick Fixes

- **Definition**: Prioritize root cause solutions over band-aids
- **When to apply**: Bug fixes, refactoring decisions
- **Example**: User ID consistency cleanup (29 files) - took time, but now consistent
- **Rationale**: Technical debt compounds, better to fix fundamentally

---

## Tech Stack Decision Criteria

### When to choose X over Y

| Scenario | Choose | Over | Rationale |
|----------|--------|------|-----------|
| **Styling** | Tailwind tokens | Hardcoded colors | Theme system, consistency |
| **State (simple)** | useState | XState | Avoid over-engineering |
| **State (complex 5+ states)** | XState | useState | Explicit state machine, visualizable |
| **Data fetching** | TanStack Query | SWR | Better devtools, cache control |
| **File naming** | kebab-case | camelCase | Unix-friendly, consistent |
| **Component API** | Compound components | Render props | Composition, intuitive (shadcn/ui style) |
| **Animation** | Framer Motion | CSS transitions | Declarative, gesture support |
| **ID types** | Branded types | Plain string | Type safety (`FirebaseUserId`) |

---

## When to Create Abstraction

### Shared Component

**Criteria**:
- ✅ Used in 3+ features
- ✅ Clear abstraction boundary
- ✅ Stable API (unlikely to change frequently)
- ✅ High importance (affects quality/consistency)

**Anti-criteria**:
- ❌ One-off usage
- ❌ Feature-specific logic
- ❌ Constantly changing requirements

**Example**:
```
✅ Create: TarotCard component (used in reading, collection, discovery)
❌ Don't: ReadingHeaderWithLunaAndBackButton (too specific)
```

### Shared Guide (Agents)

**Criteria**:
- ✅ Pattern appears in 3+ agents
- ✅ High importance
- ✅ Stable (unlikely to change)

**Example**:
```
✅ Created: _guides/retrospective-guide.md (all agents need)
❌ Don't extract: Agent-specific UX patterns (only ux-expert needs)
```

---

## Trade-off Resolution Framework

### Performance vs Maintainability

1. **Evaluate**: Is this a hot path? (profiler data required)
2. **Prioritize**: Maintainability first, optimize only if proven slow
3. **Decide**: Clean code first, premature optimization is root of evil
4. **Measure**: Profile before and after optimization

**Example**: Tarot card animations
- Maintainability: Framer Motion (declarative, readable)
- Performance: GPU-accelerated `transform` only
- Result: Both (Motion is fast when used correctly)

### Simplicity vs Flexibility

1. **Evaluate**: How many variations do we need? (current + near future)
2. **Prioritize**: Start simple, add flexibility when 3rd use case appears
3. **Decide**: YAGNI (You Aren't Gonna Need It) until proven otherwise

**Example**: TarotCard component
- Started: Simple monolith
- 3 variants later: Compound components (Card.Image, Card.Title)

### Speed vs Correctness

1. **Evaluate**: What's the impact of being wrong?
2. **Prioritize**: Correctness for core features, speed for experiments
3. **Decide**: Core (auth, payments) → correctness, Side features → speed

---

## Naming Conventions (Strong Preferences)

### ID Fields (MUST FOLLOW)

**Standard**:
```typescript
userId: FirebaseUserId    // Firebase User ID
readingId: string          // Reading session ID
cardId: string             // Tarot card ID
spreadId: string           // Spread type
orderId: string            // Payment order
```

**NEVER USE**:
```typescript
sessionId // ❌ Banned (conflicts with OAuth, replaced by readingId)
```

### Files & Directories

**Format**: `kebab-case`

```
✅ Good:
  - tarot-card.tsx
  - use-reading-session.ts
  - spread-data.ts
  - _components/navigation/

❌ Bad:
  - TarotCard.tsx (PascalCase)
  - useReadingSession.ts (camelCase)
```

---

## Decision History (Learned Patterns)

### Pattern 1: Initiative System Structure

**Context**: Needed workflow for complex tasks
**Options**: Flat todos vs Hierarchical initiatives
**Decision**: Hierarchical (Initiative → Subtopics → Tasks)
**Rationale**: Subtopics allow focus, status tracking, parallel work
**Learned**: [Initiative workflow guide](.claude/initiatives/README.md)

### Pattern 2: Agent Composition

**Context**: Multiple agents with shared guidelines
**Options**: Inheritance vs Composition (vatty pattern)
**Decision**: Composition (`_guides/` references)
**Rationale**: DRY, explicit, context efficient
**Learned**: [Common Guides](../../agents/_guides/README.md)

### Pattern 3: User ID Consistency

**Context**: `sessionId` vs `readingId` confusion
**Options**: Keep both vs Standardize
**Decision**: Standardize to `readingId` (29 files refactored)
**Rationale**: OAuth sessionId conflict, clearer semantics
**Learned**: [ID Naming Rule](../../CLAUDE.md#id-네이밍-규칙)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial creation from CLAUDE.md + decision history |

---

**Note**: This file evolves through 정반합 (Question → Discussion → Criteria). Agents update this as new patterns emerge.

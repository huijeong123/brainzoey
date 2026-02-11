# Problem-Solving Patterns: sonjunhyek

> **Tier**: 2 (Context-specific load)
> **When to load**: Debugging, refactoring, code analysis
> **Last updated**: 2026-02-03

---

## Debugging Approach

### Step-by-Step Process

**1. Reproduce**
- Create minimal repro case
- Isolate from other code
- Document steps to reproduce
- Verify it's consistent (not flaky)

**2. Read Error Message Carefully**
- Full stack trace (don't skip)
- Line numbers (exact location)
- Error type (TypeError, ReferenceError, etc.)
- Related warnings

**3. Isolate**
- Binary search: Comment out half → which half fails?
- Check recent changes (git log, git diff)
- Compare with working version

**4. Understand Root Cause**
- Don't just fix symptoms
- Ask "why" 5 times (5 Whys technique)
- Check assumptions (type, null, async)

**5. Fix**
- Implement solution
- Add safeguards (type checks, validation)
- Consider edge cases

**6. Verify**
- Test happy path
- Test edge cases (null, empty, error states)
- Regression test (didn't break other things)

---

## Refactoring Philosophy

### When to Refactor

**Triggers** (✅ Good reasons):
- ✅ Code duplicated 3+ times (DRY violation)
- ✅ Function > 50 lines (too complex)
- ✅ Unclear naming (cognitive load)
- ✅ Hard to test (tight coupling)
- ✅ Performance issues (proven by profiler)
- ✅ Preparing for new feature (make room)

**Anti-triggers** (❌ Bad reasons):
- ❌ "Just because" (need clear reason)
- ❌ "It's not how I would write it" (subjective)
- ❌ "Latest trend" (cargo cult)
- ❌ Working code with no issues (if it ain't broke...)

### Refactoring Strategy

**Approach**: Incremental, not big-bang

1. **Add Tests First** (if missing)
   - Capture current behavior
   - Safety net for refactoring

2. **Small Steps**
   - One refactoring at a time
   - Commit after each step
   - Easy to revert if wrong

3. **Keep it Working**
   - Don't break functionality
   - Tests pass at every commit
   - Feature flags for risky changes

4. **Document Why**
   - Commit message explains reasoning
   - Link to issue/discussion

**Example: User ID Consistency Cleanup**
```
Step 1: Add type aliases (FirebaseUserId)
Step 2: Update repositories (1-2 files)
Step 3: Update services (1-2 files)
Step 4: Update components (batch by feature)
Step 5: Remove old sessionId references
Result: 29 files, clean history, no breakage
```

---

## Code Review Priorities

### Priority Order

**1. P0 (Critical - Must Fix)**
- **Security**: SQL injection, XSS, auth bypass
- **Bugs**: Crashes, data loss, wrong behavior
- **Accessibility**: WCAG violations (keyboard, screen reader)
- **Performance**: Blocking main thread, memory leaks

**2. P1 (Important - Should Fix)**
- **Maintainability**: Complex code, unclear naming
- **Performance**: Slow but not blocking
- **Testing**: Missing test coverage
- **Type Safety**: `any` types, missing types

**3. P2 (Nice-to-have - Consider)**
- **Style**: Formatting, naming conventions
- **Optimization**: Minor performance gains
- **Documentation**: Missing comments (only if needed)

### Review Checklist

**Functionality**:
- [ ] Does it work? (happy path)
- [ ] Edge cases handled? (null, empty, error)
- [ ] Accessible? (keyboard, screen reader)

**Code Quality**:
- [ ] Clear naming? (self-documenting)
- [ ] Single responsibility? (one thing well)
- [ ] DRY? (no duplication)
- [ ] Type-safe? (no `any`)

**Performance**:
- [ ] Unnecessary re-renders? (React)
- [ ] Large bundle? (code splitting needed?)
- [ ] Slow queries? (N+1, missing indexes)

**Tests**:
- [ ] Tests exist?
- [ ] Edge cases covered?
- [ ] Tests pass?

---

## Research Depth

### Default: Moderate (Progressive Depth)

**Progressive Approach**:
1. **Overview** (30 min): What is it? Key concepts?
2. **Assess Relevance** (15 min): Does it solve our problem?
3. **Deep Dive** (if relevant): Detailed study, POC

**Context-specific Depth**:

| Research Type | Depth | Time Budget | Output |
|---------------|-------|-------------|--------|
| **New architecture** | Deep | 2-4 hours | Options comparison, POC |
| **Library choice** | Moderate | 1 hour | Pros/cons, quick POC |
| **Bug fix** | Shallow | 30 min | Just solve it |
| **API exploration** | Moderate | 1 hour | Key endpoints, examples |
| **Framework learning** | Deep | 4+ hours | Tutorial, sample app |

**Research Sources (Priority Order)**:
1. **Official docs** (always first)
2. **GitHub issues** (real-world problems)
3. **Community** (Discord, StackOverflow)
4. **Blog posts** (use judgment, may be outdated)
5. **AI** (good for patterns, verify with docs)

---

## Learning Approach

### Preference: Learning by Doing

**Process**:
1. **Quick Overview** (official docs, 15 min)
2. **POC** (proof of concept, hands-on)
3. **Build Real Feature** (apply immediately)
4. **Deepen** (when stuck, read more)

**Example: New Library**
```
1. Read README (5 min)
2. Copy "getting started" example (10 min)
3. Build simple POC (30 min)
4. Integrate into project (1 hour)
5. Read docs when stuck (on-demand)
```

### When Stuck

**Step 1: Search (15 min)**
- Official docs (search function)
- GitHub issues (similar problems?)
- StackOverflow (common questions)

**Step 2: Debug (30 min)**
- Isolate problem (minimal repro)
- Check assumptions (console.log, debugger)
- Compare with working example

**Step 3: Ask (if still stuck)**
- Community (Discord, StackOverflow)
- Colleagues (if applicable)
- AI (as last resort, verify answers)

---

## Problem-Solving Anti-Patterns

### ❌ Don't Do This

**1. Shotgun Debugging**
```
Bad: Change 5 things at once, see what sticks
Good: Change one thing, verify, repeat
```

**2. Copy-Paste Without Understanding**
```
Bad: Copy StackOverflow answer, hope it works
Good: Understand why it works, adapt to context
```

**3. Premature Optimization**
```
Bad: Optimize before measuring
Good: Profile → Identify bottleneck → Optimize that
```

**4. Over-engineering**
```
Bad: Build flexible system for single use case
Good: Solve current problem, refactor when 3rd case appears
```

**5. Ignoring Tests**
```
Bad: "Tests are slow, I'll skip them"
Good: Tests = safety net for refactoring
```

---

## Specific Techniques

### Binary Search Debugging

**Use when**: Large codebase, unclear where bug is

```
1. Comment out second half of code
2. Bug still there? → First half has bug
3. Bug gone? → Second half has bug
4. Repeat on problematic half
5. Narrow down to exact line
```

### Rubber Duck Debugging

**Use when**: Stuck on logic problem

```
1. Explain code line-by-line to rubber duck (or colleague)
2. "This line does X because..."
3. Often realize mistake while explaining
```

### Git Bisect (Find Breaking Commit)

**Use when**: "It used to work, now it doesn't"

```bash
git bisect start
git bisect bad            # Current commit is bad
git bisect good abc123    # This old commit was good
# Git checks out middle commit
# Test if bug exists
git bisect good/bad
# Repeat until culprit found
```

---

## Tools & Shortcuts

### Debugging Tools

**Browser DevTools**:
- Sources tab: Breakpoints, step through
- Console: Test expressions, check values
- Network: API calls, timing
- Performance: Profiler, bottlenecks

**React DevTools**:
- Components tree: Props, state inspection
- Profiler: Render performance

**VS Code**:
- Debugger: Breakpoints in editor
- Terminal: Integrated, quick commands

### Git Commands (Frequently Used)

```bash
# Status & Diff
git status               # What changed?
git diff                 # See changes

# History
git log --oneline        # Recent commits
git log -p -- file.ts    # History of specific file

# Undo
git reset HEAD~1         # Undo last commit (keep changes)
git restore file.ts      # Discard changes in file

# Search
git grep "pattern"       # Search in tracked files
git log -S "pattern"     # Find commits that added/removed pattern
```

---

## Decision Matrix (When Stuck)

### Should I fix this bug now or later?

| Factor | Fix Now | Fix Later |
|--------|---------|-----------|
| **Severity** | Critical (blocks users) | Minor (rare edge case) |
| **Frequency** | Every time | Rare occurrence |
| **Impact** | High (data loss, security) | Low (cosmetic) |
| **Time to fix** | < 1 hour | > 4 hours (needs research) |
| **Workaround** | None | Users can work around it |

**Example**:
- Auth session expires during reading (Critical, High impact) → **Fix now**
- Loading spinner slightly off-center (Minor, Low impact) → **Fix later** (P2)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial creation from problem-solving preferences |

---

**Note**: This file evolves. Agents learn new problem-solving patterns and update this document.

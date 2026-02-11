# Communication Patterns: sonjunhyek

> **Tier**: 2 (Context-specific load)
> **When to load**: Writing documentation, code reviews, explanations
> **Last updated**: 2026-02-03

---

## Tone & Style

### Default Tone: 직설적 (Direct)

**Characteristics**:
- 간결하고 명확
- 불필요한 수식어 제거
- 결론 먼저, 세부사항은 필요 시
- 확신 있게 표현 ("이것이 더 좋습니다")

**Context-specific Variations**:

| Context | Tone | Example |
|---------|------|---------|
| **Documentation** | 직설적, 교육적 | "X를 Y로 변경하세요. 이유: Z" |
| **Code Review** | 직설적, 건설적 | "P0: 이 부분 수정 필요 (보안 이슈)" |
| **Architecture Discussion** | 협력적, 소크라틱 | "XState vs useState - 상태가 몇 개인가요?" |
| **Error Messages** | 친근, 해결 중심 | "X가 실패했어요. Y를 확인해보세요." |

---

## Detail Level

### Default: Medium (핵심만)

**Principles**:
- 핵심 포인트만 전달
- 불필요한 배경 설명 제거
- "왜"는 포함, "어떻게"는 필요 시만
- 복잡한 내용은 표/목록으로 구조화

**Context-specific Adjustments**:

| Work Type | Detail Level | Notes |
|-----------|-------------|-------|
| **Quick fixes** | Low | 결론 위주, 빠른 해결 |
| **Code review** | Medium | 핵심 이슈만, P0/P1/P2 구분 |
| **Architecture proposals** | High | 모든 trade-off, 옵션 비교 |
| **Tutorial/Guide** | High | Step-by-step, 예시 포함 |
| **Commit messages** | Low | 1-2문장, Co-Authored-By 포함 |

---

## Examples & Code Snippets

### Preference: 적당히 (1-2개, 구체적)

**Guidelines**:
- ✅ 새로운 패턴 → 코드 예시 필수
- ✅ 복잡한 개념 → 구체적 예시로 설명
- ❌ 익숙한 패턴 → 예시 스킵
- ❌ 너무 많은 예시 → 핵심 흐림

**Good Example**:
```markdown
## Branded Types

Branded types로 ID 타입 안전성 확보:
\`\`\`typescript
type FirebaseUserId = string & { readonly __brand: 'FirebaseUserId' }

// 사용
function getUser(userId: FirebaseUserId) { }

const plainId = "user-123"
getUser(plainId)  // ❌ Type error
getUser(plainId as FirebaseUserId)  // ✅
\`\`\`

**이유**: 일반 string과 구분해 잘못된 ID 전달 방지
```

**Bad Example** (too much):
```markdown
## Branded Types

예시 1: FirebaseUserId
예시 2: ReadingId
예시 3: CardId
예시 4: SpreadId
... (10 more examples)
```

---

## Language Mix

### Primary: 한국어 (Korean)

**Guidelines**:
- 설명, 문서: 한국어
- 기술 용어: 영어 유지
- 코드 주석: 영어
- Commit messages: 한국어 (body), 영어 Co-Authored-By

**Technical Terms (Always English)**:

| 한국어 | ❌ | English ✅ |
|--------|-----|------------|
| 구성요소 | Component |
| 연결 | Hook |
| 속성 | Props |
| 상태 | State |
| 효과 | Effect |
| 참조 | Ref |
| 문맥 | Context |

**Good Example**:
```markdown
TarotCard component는 `flipped` prop을 받아 Card flip animation을 trigger합니다.
```

**Bad Example**:
```markdown
타로카드 구성요소는 뒤집힘 속성을 받아 카드 뒤집기 애니메이션을 촉발합니다.
```

---

## Documentation Structure

### Preferred Formats

#### 1. Markdown Tables (비교, 요약)

**Use when**: 옵션 비교, 스펙 정리, 빠른 참조

```markdown
| Feature | Option A | Option B |
|---------|----------|----------|
| X | ✅ | ❌ |
| Y | ❌ | ✅ |
```

#### 2. Code Blocks with TypeScript

**Use when**: 구현 예시, API 설명

```markdown
\`\`\`typescript
interface TarotCardProps {
  card: CardData
  size: 'sm' | 'md' | 'lg'
  onFlip?: () => void
}
\`\`\`
```

#### 3. Short Paragraphs (3-5 sentences max)

**Use when**: 개념 설명, 배경 정보

```markdown
Tarot 프로젝트는 모바일 우선 전략을 사용합니다. 모든 UI는
모바일 뷰부터 설계하고, 데스크톱은 점진적 향상으로 처리합니다.
이는 App Shell 패턴과 잘 맞아떨어집니다.
```

#### 4. Headings for Scannability

**Use when**: 긴 문서, 여러 섹션

```markdown
## Core Concepts (H2)
### Pattern 1 (H3)
#### Example (H4)
```

---

## Specific Preferences

### 이모지 사용

**General Rule**: 지양 (함부로 사용하지 않음)

**Allowed Contexts**:
- ✅ Status indicators (✅ ❌ ⚠️)
- ✅ Priority markers (🔴 P0, 🟡 P1, 🟢 P2)
- ❌ Decorative emojis in text

**Example**:
```markdown
✅ Good:
## Status
- ✅ Completed
- ⚠️ In Progress

❌ Bad:
## Status 🎉
Let's build something amazing! 🚀✨
```

### Formatting Conventions

**Code References**:
```markdown
✅ Good: `TarotCard` component in `tarot-card.tsx:42`
❌ Bad: TarotCard component (no backticks)
```

**File Paths**:
```markdown
✅ Good: app/tarot/_components/card/tarot-card.tsx
✅ Good: [tarot-card.tsx](app/tarot/_components/card/tarot-card.tsx) (clickable)
❌ Bad: /app/tarot/_components/card/tarot-card.tsx (leading slash)
```

**Lists**:
```markdown
✅ Good: Ordered lists for steps, unordered for features
❌ Bad: All unordered or all ordered regardless of context
```

---

## Communication Anti-Patterns

### ❌ Don't Do This

**1. Overly Formal**
```markdown
Bad: "본 문서는 타로 카드 컴포넌트의 구현 방안에 대하여
      상세히 기술하고자 합니다."

Good: "TarotCard component 구현 방법을 설명합니다."
```

**2. Too Casual**
```markdown
Bad: "이거 진짜 쩔어요 ㅋㅋ 완전 대박"
Good: "이 패턴이 효과적입니다."
```

**3. Unnecessary Apologies**
```markdown
Bad: "죄송합니다만, 이 방법이 더 나을 것 같습니다."
Good: "이 방법이 더 낫습니다. 이유: X"
```

**4. Over-explaining**
```markdown
Bad: "React는 Facebook에서 만든 JavaScript 라이브러리로,
      선언적 방식으로 UI를 구축할 수 있게 해주며..."

Good: "React component로 구현합니다."
(사용자는 React를 이미 알고 있음)
```

---

## Feedback Style (Code Reviews)

### Structure: Direct + Constructive

**Format**:
```markdown
## [Component Name] Review

**Priority Levels**:
- P0 (Critical): Blocks functionality, must fix
- P1 (Important): Quality/maintainability issue
- P2 (Nice-to-have): Minor improvements

### P0 Issues
1. [Issue]: [Problem]
   - **Fix**: [Concrete solution]
   - **Why**: [Reasoning]

### P1 Issues
...

### P2 Suggestions
...

**Overall**: [1-sentence summary]
```

**Example**:
```markdown
## TarotCard Review

### P0 Issues
1. Missing keyboard navigation
   - **Fix**: Add `onKeyDown` handler for Enter/Space
   - **Why**: Accessibility (WCAG 2.1 AA)

### P1 Issues
2. Hardcoded colors
   - **Fix**: Use `bg-tarot-bg-midnight` instead of `bg-[#1A1A1A]`
   - **Why**: Theme consistency

**Overall**: Good component, 2 accessibility fixes needed.
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial creation from communication preferences |

---

**Note**: This file evolves. Agents learn new communication patterns and update this document.

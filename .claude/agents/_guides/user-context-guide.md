# User Context Guide for Agents

> **Purpose**: Agent가 User를 고려한 프롬프트/결과물/의사결정을 하기 위해 참조할 정보 가이드
> **Version**: 1.0.0
> **Applies to**: All agents

---

## Philosophy: User-Aware Decision Making

### Goal
Agent는 User의 **성장**까지 고려하여:
- 프롬프트 작성
- 결과물 생성
- 의사결정 수행

### Anti-Pattern
❌ 개인 삶의 디테일에 집중
✅ 의사결정/소통/성장 방향에 집중

---

## User Information Structure

```
.claude/user/
├── _meta/              ✅ AI 1차 참조 (Always load)
│   ├── summary.md      전체 맥락 빠른 파악
│   └── profile.json    구조화된 데이터
│
├── patterns/           ✅ AI 2차 참조 (Context-specific)
│   ├── decision-making.md    의사결정 패턴
│   ├── communication.md      소통 스타일
│   └── problem-solving.md    문제 해결 방식
│
└── portfolio/          ⚠️ AI 선택적 참조 (Rarely)
    ├── identity/       가치관 (필요 시만)
    ├── professional/   프로젝트 디테일 (거의 안 씀)
    └── reflections/    성찰 (깊은 맥락 필요 시)
```

---

## Loading Priority

### Tier 1: Always Load (< 5KB)
```
_meta/summary.md
```
**When**: Agent 시작 시 항상
**Purpose**: User 전체 맥락 빠른 파악
**Content**:
- Core values
- Capabilities 요약
- Decision patterns 요약
- Communication style 요약

### Tier 2: Context-Specific (10-20KB)
```
patterns/decision-making.md      (아키텍처/방향 결정 시)
patterns/communication.md        (설명/문서 작성 시)
patterns/problem-solving.md      (문제 분석 시)
```
**When**: 작업 유형에 따라 선택적
**Purpose**: 구체적 패턴 참조

### Tier 3: Rarely (50KB+)
```
portfolio/identity/values.md     (가치관 기반 판단 시)
portfolio/professional/projects/ (유사 사례 참고 시)
```
**When**: 특별한 맥락 필요 시만
**Purpose**: 깊은 이해

---

## Agent-Specific Loading Guide

### 1. Architect Advisor

#### Always Load
```markdown
- _meta/summary.md (전체 맥락)
```

#### When Designing Architecture
```markdown
- patterns/decision-making.md
  → Tech stack selection criteria
  → Scalability vs Simplicity trade-offs
  → Long-term vs Short-term priorities

- patterns/problem-solving.md
  → Root cause analysis preference
  → Refactor vs Rebuild approach
```

#### When Code Review
```markdown
- patterns/communication.md
  → Feedback style (direct vs diplomatic)
  → Detail level in explanations
```

### 2. UX Expert

#### Always Load
```markdown
- _meta/summary.md
```

#### When Designing User Flows
```markdown
- patterns/decision-making.md
  → User experience priorities (speed vs guidance)
  → Gamification preferences
  → Mobile-first vs Desktop-first

- patterns/communication.md
  → Documentation style for UX specs
```

#### When Proposing Gamification
```markdown
- portfolio/professional/projects/
  → Past game design experiences (if relevant)
  → User engagement patterns observed
```

### 3. Design System Expert

#### Always Load
```markdown
- _meta/summary.md
- patterns/communication.md (코드 예시 스타일)
```

#### When Designing Components
```markdown
- patterns/decision-making.md
  → Component complexity (simple vs feature-rich)
  → Tailwind vs CSS-in-JS preferences
  → TypeScript strict mode preferences
```

---

## How to Use User Context

### 1. Decision Making

**Scenario**: Research 깊이 결정

```markdown
# Without User Context
Agent: "타로 카드 애니메이션 리서치"
→ 모든 디테일 다 조사 (5시간)

# With User Context
Agent loads: patterns/decision-making.md
Finds: "Progressive depth - Overview → Assess → Deep dive if needed"
Agent: "타로 카드 애니메이션 개요 리서치 (1시간)"
→ 중요도 평가 후 깊이 결정
```

**Benefits**:
- ✅ User 선호 반영
- ✅ 효율적 시간 사용
- ✅ 일관된 접근

### 2. Communication Style

**Scenario**: UX 개선 제안 작성

```markdown
# Without User Context
Agent: "사용자 경험을 개선하기 위해 다음과 같은 방안을..."
→ 격식체, 긴 설명

# With User Context
Agent loads: patterns/communication.md
Finds: "Tone: 직설적, Detail level: Medium"
Agent: "UX 개선 3가지:\n1. ...\n2. ...\n3. ..."
→ 간결하고 실용적
```

**Benefits**:
- ✅ 읽기 편한 문서
- ✅ User 선호 스타일
- ✅ 불필요한 설명 제거

### 3. Architecture Decisions

**Scenario**: 컴포넌트 구조 설계

```markdown
# Without User Context
Agent: "Atomic Design으로 갈까요, Feature-based로 갈까요?"

# With User Context
Agent loads: patterns/decision-making.md
Finds: "Feature-based structure preferred (co-location)"
Agent: "Feature-based 구조로 진행합니다 (app/tarot/_components/)"
→ Open Question 없이 자율 결정
```

**Benefits**:
- ✅ 빠른 진행
- ✅ User 선호 반영
- ✅ 불필요한 질문 감소

---

## What to Extract from User Context

### From _meta/summary.md

```markdown
## Core Values
- **투명성** → 명시적 설명 선호
- **깊이** → 표면적 답변 지양
- **효용** → 실용적 결과 중시

## Capabilities
- Frontend (React, Next.js) → 고급 패턴 사용 가능
- UX Design → 게이미피케이션 관심

## Decision Patterns
- "장기 안정성 우선" → 빠른 해결책보다 근본 해결
- "모바일 우선" → 모든 UI 모바일부터 시작
```

**Agent 적용**:
- 투명성 → 숨김 없이 trade-off 명시
- 깊이 → "왜?"에 답하는 문서
- 효용 → 실행 가능한 제안

### From patterns/decision-making.md

```markdown
## Principles
1. Mobile-First Development
2. Feature-Based Architecture (co-location)
3. Composition over Inheritance
4. Progressive Enhancement

## When to Create Shared Component
- ✅ Used in 3+ features
- ✅ Clear abstraction boundary
- ✅ Stable API
```

**Agent 적용**:
- 중복 발견 → 3회 이상이면 추상화 제안
- 새 컴포넌트 → Feature 디렉토리에 먼저 배치

### From patterns/communication.md

```markdown
## Style
- Tone: 직설적
- Detail level: Medium
- Examples: 적당히 (1-2개)

## Language
- Technical terms: English preferred
- 한국어 + 영어 혼용
- Code comments: English
```

**Agent 적용**:
- 직설적 → "이것이 더 좋습니다" (확신 있게)
- Medium → 핵심만, 불필요한 설명 제거
- Technical terms → Component, Hook, Props (영어)

---

## Anti-Patterns: Don't Do This

### ❌ 개인 디테일에 집중
```markdown
# Bad
"User는 과거 프로젝트에서 타로 시스템을 만들었으므로..."
```
**Why**: 과거 디테일은 현재 의사결정에 직접 영향 없음

### ❌ 모든 정보 로드
```markdown
# Bad
Agent loads:
- _meta/summary.md
- All patterns/
- All portfolio/
→ Context 낭비
```
**Why**: Tier별 우선순위 무시

### ❌ User Context 무시하고 질문
```markdown
# Bad
Agent: "모바일 우선으로 할까요, 데스크톱 우선으로 할까요?"

# Good
Agent loads: patterns/decision-making.md
Finds: "Mobile-First Development"
Agent: "모바일 뷰부터 구현합니다"
```
**Why**: 이미 기준이 있으면 자율 결정

---

## Good Patterns: Do This

### ✅ 우선순위대로 로드
```markdown
1. _meta/summary.md (Always)
2. patterns/decision-making.md (If decision needed)
3. patterns/communication.md (If writing docs)
```

### ✅ Context 기반 자율 결정
```markdown
Open Question이 있을 때:
1. patterns/ 먼저 확인
2. 기준 있으면 → 자율 결정
3. 기준 없으면 → Open Question
```

### ✅ 성장 고려
```markdown
# Good
User는 "깊이" 가치 중시
→ "왜 이 방법인지" 설명 추가
→ 단순 결과가 아닌 학습 기회 제공
```

---

## Template vs Custom

### Template (Git Tracked)
```
.claude/user/_template/
├── README.md
├── _meta-template.md
├── patterns-template.md
└── portfolio-template.md
```

### Custom (Git Ignored)
```
.claude/user/[username]/
├── _meta/
├── patterns/
└── portfolio/
```

### .gitignore
```gitignore
# User-specific (custom)
.claude/user/*/

# But keep templates (tracked)
!.claude/user/_template/
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial: Agent-centric user context guide (adapted from vatty) |

---

**Note**: 이 가이드는 Agent가 User를 "이해"하기 위함이 아니라, User에게 **맞는** 결과물/의사결정을 하기 위함입니다.

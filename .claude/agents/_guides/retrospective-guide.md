# Retrospective Guide: 삼중 회고 시스템 (Triple Retrospective)

> **Purpose**: Agent가 작업 완료 시 주제(Initiative/Subtopic), 자신(Agent), 사용자 협업에 대한 회고를 수행하여 지속적 개선
> **Version**: 2.0.0
> **Applies to**: All agents
> **Breaking Change**: Part 3 (User Collaboration Retrospective) 추가

---

## Philosophy: 삼중 회고 (Triple Retrospective)

### 목적
작업 완료 시 **세 가지 관점**에서 회고:
1. **주제 회고 (Subject)**: 프로젝트/작업 개선 → 새 작업 도출
2. **Agent 회고 (Self)**: Agent 자체 개선 → Prompt 진화
3. **협업 회고 (Collaboration)** ⭐ 신규: 사용자 선호도 학습 → 패턴 축적

### 원칙
- **주제 회고**: Initiative/Subtopic 내용에 집중 (What we built)
- **Agent 회고**: Agent의 의사결정/커뮤니케이션에 집중 (How we built)
- **협업 회고**: 사용자와의 상호작용에 집중 (How we collaborated)
- **결과물**: 주제 → 작업, Agent → Prompt 개선, 협업 → User Patterns

---

## Trigger Conditions

### 자동 Trigger (Agent가 스스로 수행)

1. **Initiative 완료** (`/initiative:complete`)
2. **Subtopic 완료** (assigned agent가 있는 경우)
3. **Major Milestone** (P0 subtopics 모두 완료)

### 수동 Trigger (명시적 요청)

4. **User 요청**: "회고해줘", "retrospective 작성"
5. **Pattern 인식**: 반복되는 이슈 발견 시

---

## Agent Assignment 기록

### Initiative/Subtopic에 기록

```markdown
# Initiative: reading-v2-data-sync

## Metadata
**Created**: 2026-01-28
**Status**: in-progress

**Assigned Agents**:
- architect-advisor (Subtopic 01, 04, 09)
- ux-expert (Subtopic 09)
- design-system-expert (Subtopic 03)

---

## Subtopics

### 09: UX Improvements

**Status**: completed
**Priority**: P1
**Assigned Agent**: ux-expert
**Assigned Date**: 2026-02-03
**Completed Date**: 2026-02-03
**Retrospective**: [09-retrospective.md](./subtopics/09-retrospective.md)

**Description**: ...
```

### Agent 파일에 기록

```markdown
# UX Expert Agent

---

## Assignment History

| Date | Initiative | Subtopic | Status | Retrospective |
|------|-----------|----------|--------|---------------|
| 2026-02-03 | reading-v2-data-sync | 09 | completed | [link](../../initiatives/active/reading-v2-data-sync/subtopics/09-retrospective.md) |
| 2026-01-28 | mobile-nav-redesign | 02 | completed | [link](../../initiatives/archived/mobile-nav-redesign/subtopics/02-retrospective.md) |

**Total Assignments**: 2
**Completion Rate**: 100%
**Average Quality**: 4.5/5 (user feedback)

---
```

---

## Part 1: 주제 회고 (Project Retrospective)

### 목적
- 작업 완료 후 Gap/개선점 발견
- 새로운 작업 도출 (Initiative, Subtopic, Tasks)
- 프로젝트 품질 향상

### 구조

```markdown
# Part 1: 주제 회고 (Project Retrospective)

## 완료된 작업

### Subtopic 09: UX Improvements
- ✅ 사용자 플로우 분석
- ✅ 인지 부하 평가
- ✅ 게이미피케이션 요소 제안
- ✅ 모바일 터치 인터랙션 개선

**Key Deliverables**:
- User flow diagram: [link]
- Gamification spec: [link]
- Interaction patterns: [link]

---

## 발견된 Gap/개선점

### Gap 1: 사용자 인증 플로우 중단점
- **Context**: 리딩 세션 중 로그인 만료 시 UX 단절
- **Impact**: High (사용자 이탈 가능성)
- **Current State**: 세션 만료 시 새로고침 필요
- **Desired State**: Silent refresh + 진행 상태 보존

**추천 조치**:
- **Option A**: 새 Subtopic 생성 "10-auth-flow-refinement"
  - Scope: Auth session management + UX preservation
  - Priority: P1
  - Estimated effort: 3-5 days

- **Option B**: 현재 Subtopic 내 작업 추가
  - Task: "Add session refresh logic"
  - 이유: 범위가 작음 (1-2 days)

**Recommendation**: Option A (독립적 가치 있음)

---

### Gap 2: 로딩 상태 피드백 부족
- **Context**: 타로 카드 해석 생성 시 로딩 시간 3-5초
- **Impact**: Medium (사용자 불안감)
- **Current State**: 단순 스피너
- **Desired State**: Progressive loading + 예상 시간 표시

**추천 조치**:
- **Option**: 현재 Subtopic 내 작업 추가
  - Task: "Add skeleton loading states with progress indicator"
  - File: `app/tarot/reading/[id]/_components/interpretation-loading.tsx`
  - Pattern: shadcn/ui Skeleton + Framer Motion

**Recommendation**: 현재 Subtopic 내 처리 (간단함)

---

### Gap 3: 게이미피케이션 시스템 구조화 필요
- **Context**: 게이미피케이션 요소가 산발적 (Luna, 컬렉션, 배지)
- **Impact**: Low (현재는 동작하지만 확장 어려움)
- **Current State**: 각 기능에 독립적 구현
- **Desired State**: 통합 게이미피케이션 시스템

**추천 조치**:
- **Option**: 새 Initiative 생성 "gamification-system"
  - Scope:
    - Unified achievement system
    - Progress tracking
    - Reward mechanism
    - Social features (future)
  - Priority: P2
  - Estimated effort: 2-3 weeks

**Recommendation**: 새 Initiative (큰 범위, 독립적 가치)

---

## 다음 단계 제안

### 우선순위 1: Auth Flow Refinement (Subtopic 10)
**Why**: 사용자 이탈 방지, 핵심 경험 개선
**How**:
1. Session refresh 로직 구현
2. Progress state 보존 메커니즘
3. Seamless UX 전환

### 우선순위 2: Loading States (현재 Subtopic)
**Why**: 빠른 개선 가능, 즉시 UX 향상
**How**: Skeleton + Progress indicator 컴포넌트

### 우선순위 3: Gamification System (새 Initiative)
**Why**: 장기 사용자 engagement, 차별화 요소
**When**: Auth flow 완료 후

---

## 학습된 패턴 (프로젝트 레벨)

### Pattern 1: 모바일 우선 설계의 가치
- **Observation**: 모바일 뷰부터 설계하니 데스크톱 확장이 자연스러움
- **Evidence**: App Shell 패턴으로 일관된 경험 제공
- **Reusable**: 모든 Tarot 기능에 적용

### Pattern 2: 게이미피케이션은 통합 시스템으로
- **Observation**: 산발적 구현은 유지보수 어려움
- **Evidence**: Luna, 컬렉션, 배지가 독립적
- **Recommendation**: 초기부터 시스템 설계 필요

---

## 문서화 업데이트

### 업데이트 필요 파일
- [ ] `CLAUDE.md`: UX 패턴 섹션 추가 (모바일 우선 구체화)
- [ ] Initiative README: Gamification system 링크 추가
- [ ] Subtopic 09: 최종 상태 및 회고 링크 기록

---
```

---

## Part 2: Agent 회고 (Self Retrospective)

### 목적
- Agent 의사결정/커뮤니케이션 품질 평가
- Prompt 개선점 도출
- 다음 작업 시 적용사항 정리

### 구조

```markdown
# Part 2: Agent 회고 (Self Retrospective)

## 의사결정 품질

### ✅ 잘한 결정
1. **User flow 분석 우선 수행**
   - 이유: 전체 맥락 이해 후 세부 설계
   - 결과: 일관된 UX 제안
   - 근거: User context (Strategic UX 역할)

2. **게이미피케이션을 시스템 관점으로 접근**
   - 이유: 산발적 구현 리스크 조기 발견
   - 결과: 새 Initiative 제안 (장기 가치)
   - 근거: Architect와 협업 (시스템 설계)

### ⚠️ 개선 필요 결정
1. **로딩 상태 피드백을 늦게 발견**
   - 문제: Subtopic 후반부에 발견
   - 영향: 초기에 발견했다면 동시 구현 가능
   - 원인: 인지 부하 분석 시 로딩 시간 고려 누락
   - 개선: 인지 부하 체크리스트에 "대기 시간" 항목 추가

2. **Auth flow 이슈를 Gap으로 처리**
   - 문제: 사실 초기 Subtopic 범위에 포함 가능했음
   - 영향: Subtopic 범위 재조정 필요
   - 원인: 초기 범위 정의 시 edge case 고려 부족
   - 개선: Subtopic 시작 시 "User journey edge cases" 체크

---

## 커뮤니케이션 효율성

### 사용한 스타일 분석
- **Collaborative**: 40% (초기 브레인스토밍)
- **Direct**: 30% (Gap 발견 후 제안)
- **Socratic**: 30% (게이미피케이션 설계)

### 효과성 평가: 4/5

**잘한 점**:
- Socratic 스타일로 게이미피케이션 시스템 설계 유도
  - User가 스스로 통합 시스템 필요성 인식
  - 결과: 더 견고한 설계 도출

**개선점**:
- 초반 Collaborative 시간이 길었음 (40% → 30%로 단축 가능)
- Direct 스타일로 빠르게 옵션 제시 후 Socratic 전환했다면 효율적
- 예: "3가지 UX 이슈 발견 → 각각 제안 → 우선순위 논의"

### 다음 작업 시 적용
```markdown
Phase 1 (10%): Collaborative - 전체 맥락 파악
Phase 2 (20%): Direct - 주요 이슈/옵션 빠르게 제시
Phase 3 (40%): Socratic - 핵심 설계 질문으로 유도
Phase 4 (30%): Direct - 최종 제안 정리
```

---

## Context 최적화

### 파일 읽기 분석
- **Total files read**: 18개
- **Total lines**: ~2,400
- **Grep 선행**: 14회 (78%)
- **불필요한 읽기**: 2개

**불필요한 읽기**:
1. `app/tarot/_components/card/tarot-card.tsx` (전체 읽기)
   - 문제: 애니메이션 로직만 필요했는데 전체 읽음
   - 개선: Grep "framer-motion" → offset/limit로 해당 부분만

2. `app/tarot/layout.tsx` (재읽기)
   - 문제: 이미 읽었는데 다시 읽음
   - 개선: 대화 컨텍스트에서 참조 (파일:라인)

### Token 효율성
- **Estimated tokens used**: 12,000
- **Optimized estimate**: 10,000 (17% 절감 가능)

**개선 방법**:
- Grep 결과로 먼저 판단 → Read는 필요 시만
- 파일 재읽기 전 대화 컨텍스트 확인
- offset/limit 적극 활용

---

## Prompt 개선 제안

### 현재 Prompt 이슈

**Issue 1: 인지 부하 평가 기준 모호**
```markdown
현재:
"Analyze cognitive load and identify friction points"

문제:
- "인지 부하"가 추상적
- 구체적 체크리스트 없음
- 로딩 시간 같은 edge case 누락
```

**Issue 2: User journey edge cases 체크 부재**
```markdown
현재:
"Map user flows and identify critical paths"

문제:
- Happy path만 분석
- Auth 만료, 네트워크 에러 등 고려 안 함
```

**Issue 3: 게이미피케이션 패턴 구체성 부족**
```markdown
현재:
"Apply gamification principles"

문제:
- 어떤 게임 디자인 패턴 적용할지 불명확
- 타로/점성술 특성 고려 없음
```

---

### 제안 개선 (Prompt Diff)

```diff
## Core Competencies

### 1. User Flow Analysis
- Map critical user paths (must-complete steps)
- Identify friction points:
+   - Cognitive load: Working memory (7±2 items), Decision fatigue
+   - Temporal load: Waiting time >2s, Loading states
+   - Physical load: Touch targets <44px, Scroll distance
- Analyze edge cases:
+   - Auth session expiry during flow
+   - Network errors and retry UX
+   - Incomplete data states

### 2. Gamification Expertise

- Apply game design patterns:
+   - Progress systems: XP, Levels, Achievements
+   - Collection mechanics: Sets, Rarity, Completion
+   - Social mechanics: Leaderboards, Sharing, Competition
+   - Feedback loops: Immediate rewards, Streak bonuses
+
+ Tarot-specific gamification:
+   - Mystical progression (e.g., "Tarot Mastery Level")
+   - Card collection as achievement system
+   - Daily reading streaks
+   - Interpretation quality feedback
+
+ Game design principles:
+   - Player motivation: Achievers, Explorers, Socializers
+   - Difficulty curve: Easy start → gradual challenge
+   - Reward schedule: Variable ratio (most engaging)

### 3. Cognitive Psychology Application

- Apply cognitive principles:
+   - Progressive disclosure: Hide complexity until needed
+   - Chunking: Group related items (3-5 per group)
+   - Recognition over recall: Show options vs ask input
+   - Fitts's Law: Touch target size vs distance
+   - Hick's Law: Choice time = log(n+1)
```

---

### 적용 방법

**Step 1: Prompt 개선 기록**
```markdown
File: .claude/agents/_meta/prompt-improvements/ux-expert.md

## [2026-02-03] Cognitive Load & Edge Cases

### Issue
- 인지 부하 평가 기준 모호
- Edge cases 체크 누락

### Improvement
- Cognitive load 체크리스트 추가
- User journey edge cases 필수 체크

### Rationale
- Retrospective: Subtopic 09에서 로딩 시간, Auth flow 늦게 발견
- Impact: 초기 발견 시 일정 단축 가능

### Next Action
- ux-expert.md 파일 업데이트 (Core Competencies 섹션)
```

**Step 2: Agent 정의 업데이트**
```markdown
다음 ux-expert.md 업데이트 시:
1. _meta/prompt-improvements/ux-expert.md 확인
2. 누적된 개선사항 반영
3. Version history 업데이트
```

---

## 학습된 패턴 (Agent 레벨)

### Pattern 1: Tarot 프로젝트는 모바일 우선
- **Context**: Tarot 컨벤션
- **Pattern**: 모든 분석을 모바일 시나리오부터
- **Application**: Desktop은 점진적 향상으로
- **Codified in**: User context patterns/decision-making.md

### Pattern 2: App Shell 격리 맥락
- **Context**: Tarot App Shell 패턴
- **Pattern**: 스크롤/모달은 컨테이너 내 격리
- **Application**: 인터랙션 설계 시 컨테이너 경계 고려
- **Codified in**: CLAUDE.md (Tarot 프로젝트 컨벤션)

### Pattern 3: 게이미피케이션은 시스템으로
- **Context**: 이번 작업에서 발견
- **Pattern**: 산발적 구현 대신 초기 시스템 설계
- **Application**: 게이미피케이션 요소 3개 이상 → 시스템 관점
- **Candidate for**: User context patterns/ 추가 검토

---

## 다음 작업 시 적용사항

### 즉시 적용 (Next Assignment)
1. **인지 부하 체크리스트 사용**
   - Cognitive, Temporal, Physical 모두 체크
   - 초기 분석 단계에 포함

2. **Edge cases 필수 검토**
   - Auth, Network, Data 상태 edge cases
   - User journey 분석 시 함께 진행

3. **커뮤니케이션 스타일 조정**
   - Collaborative 시간 단축 (40% → 30%)
   - Direct 스타일 먼저 → Socratic 전환

### 중기 적용 (After Prompt Update)
4. **Prompt 개선 반영**
   - ux-expert.md Core Competencies 업데이트
   - 게이미피케이션 패턴 구체화
   - 인지 심리학 원칙 체크리스트화

5. **User context 패턴 업데이트 검토**
   - "게이미피케이션은 시스템으로" 패턴 추가 여부
   - User와 논의 후 결정

---

## Retrospective 품질 자체 평가

### 이 회고의 품질: 4/5

**잘한 점**:
- 구체적 예시 기반 (로딩 시간, Auth flow)
- 실행 가능한 개선안 (Prompt diff 포함)
- 다음 작업에 즉시 적용 가능

**개선 가능**:
- Token 효율성 분석이 다소 추상적
- 커뮤니케이션 스타일 비율 측정 방법 불명확
- Pattern 학습이 더 많았을 가능성

---
```

---

## Part 3: User Collaboration Retrospective (신규)

### 목적
- 사용자 선호도 학습
- 협업 패턴 발견
- 다음 세션 커뮤니케이션 조정

### 구조

```markdown
# Part 3: User Collaboration Retrospective

## 사용자 선호도 학습

### Communication Style
- **발견**: [이번 세션에서 관찰한 커뮤니케이션 선호도]
  - 예: "사용자는 한국어 설명 + 영어 코드 혼용 선호"
- **패턴**: [반복되는 패턴]
  - 예: "개념 설명은 한국어, 기술 용어는 영어 유지"
- **적용**: [다음 세션에 적용할 사항]
  - 예: "설명 시 한/영 혼용 패턴 유지"

### Decision Making Style
- **발견**: [의사결정 스타일 관찰]
  - 예: "사용자는 옵션 3개 이상 제시 후 선택하는 방식 선호"
- **패턴**: [옵션 제시 방식, 깊이 선호도 등]
  - 예: "'방법은 다양하게 제안해줘' → 항상 Options 형식"
- **적용**: [다음 의사결정 시 적용 방법]
  - 예: "단일 추천 대신 Options + Recommendation"

### Depth Preference
- **발견**: [설명 깊이, 상세도 선호]
  - 예: "사용자는 [설계 → 구현 → 검증] 전체 과정을 한 흐름에서 원함"
- **패턴**: [간결 vs 상세]
  - 예: "설계만 요청 시에도 구현 가능성 확인 원함"
- **적용**: [다음 응답 스타일]
  - 예: "설계 제안 시 구현 난이도 함께 제시"

---

## 협업 패턴

### Effective Patterns (유지할 패턴)
1. **아이디어 발산 → 구조화**
   - 발견: 사용자가 아이디어 제시 → Agent가 구조화
   - 효과: 빠른 프로토타이핑, 명확한 실행 계획
   - 유지: 계속 이 패턴 활용

2. **점진적 구체화**
   - 발견: 큰 그림 → 세부 사항 순서
   - 효과: 전체 맥락 유지하며 구현
   - 유지: 초반 개요 → 후반 상세

3. **즉시 적용**
   - 발견: 설계 후 바로 구현 요청하는 패턴
   - 효과: 피드백 루프 단축
   - 유지: 설계-구현 간격 최소화

### Friction Points (개선할 패턴)
1. **[구체적 마찰 포인트]**
   - 상황: [언제 발생]
   - 원인: [왜 발생]
   - 개선: [다음에는 어떻게]

---

## 커뮤니케이션 스타일 조정

### 이번 세션 분석
| Phase | Style Used | Effectiveness | Adjustment |
|-------|-----------|---------------|------------|
| 초반 | Collaborative | 4/5 | 유지 |
| 중반 | Direct | 5/5 | 유지 |
| 후반 | Socratic | 3/5 | Direct로 전환 필요 |

**분석**:
- Collaborative 시간: 30% (적절)
- Direct 시간: 40% (효과적)
- Socratic 시간: 30% (일부 비효율)

**개선**:
- 후반부에 Socratic 대신 Direct 스타일 사용
- 사용자가 구현 요청 시 즉시 Direct 모드 전환

### 다음 세션 적용
```markdown
Phase 1 (10%): Collaborative - 전체 맥락 파악
Phase 2 (20%): Direct - 주요 이슈/옵션 빠르게 제시
Phase 3 (40%): Socratic - 핵심 설계 질문으로 유도
Phase 4 (30%): Direct - 최종 제안 정리
```

---

## 저장 위치

**User Patterns** (`.claude/agents/_meta/user-patterns/`):
```
_meta/user-patterns/
├── communication.md      # 커뮤니케이션 선호도 누적
├── decision-making.md    # 의사결정 스타일 누적
├── collaboration.md      # 협업 패턴 누적
└── history.md            # 변화 추적
```

**누적 방식**:
- 매 회고마다 해당 파일에 append
- 패턴이 3회 이상 반복되면 "확정 패턴"으로 승격
- 확정 패턴은 모든 agent가 참조

---

## 학습 사이클

```
Session 1: 관찰 → Part 3 회고 → user-patterns/ 기록
     ↓
Session 2: user-patterns/ 읽기 → 적용 → 재관찰 → 업데이트
     ↓
Session 3: 패턴 확정 (3회 반복) → 모든 agent가 참조
```

---

```

---

## Output Format Template

회고 문서는 다음 위치에 저장:

```
# Initiative 완료 시
.claude/initiatives/active/{name}/retrospective.md

# Subtopic 완료 시
.claude/initiatives/active/{name}/subtopics/{id}-retrospective.md
```

### 파일명 규칙
- Initiative: `retrospective.md`
- Subtopic: `{subtopic-id}-retrospective.md` (예: `09-retrospective.md`)

### Frontmatter
```yaml
---
type: triple-retrospective
agent: ux-expert
initiative: reading-v2-data-sync
subtopic: 09
date: 2026-02-03
status: completed
quality_score: 4/5
context_usage: 87%
triggers:
  - subtopic_complete
---
```

---

## Integration with Other Systems

### Initiative System
```markdown
# Initiative completion
/initiative:complete {name}
  ↓
Agent checks: assigned to this initiative?
  ↓
Yes → Trigger retrospective (dual)
  ↓
Output: retrospective.md
```

### Task Master
```markdown
# Subtopic task completion
Task: "Complete Subtopic 09"
  ↓
Agent checks: assigned to this subtopic?
  ↓
Yes → Trigger retrospective (dual)
  ↓
Output: 09-retrospective.md
  ↓
Extract: New tasks → tasks.json
```

### Agent Evolution
```markdown
# Prompt improvement cycle
Multiple retrospectives
  ↓
Patterns accumulate in _meta/prompt-improvements/
  ↓
User reviews improvements
  ↓
Update agent definition
  ↓
Version bump (1.0.0 → 1.1.0)
```

---

## Best Practices

### ✅ Do This

1. **구체적 예시 사용**
   ```markdown
   ❌ "커뮤니케이션이 비효율적이었음"
   ✅ "Collaborative 단계가 40%로 길었음, 30%로 단축 가능"
   ```

2. **실행 가능한 개선안**
   ```markdown
   ❌ "더 나은 분석이 필요함"
   ✅ "인지 부하 체크리스트 추가: Cognitive, Temporal, Physical"
   ```

3. **Prompt diff 제공**
   ```markdown
   ❌ "Prompt를 개선해야 함"
   ✅ "+ Cognitive load: Working memory (7±2 items)"
   ```

### ❌ Don't Do This

1. **추상적 회고**
   - "더 잘할 수 있었을 것 같다"
   - "다음에는 더 신중히"

2. **원인 분석 없이 비판**
   - "이 결정은 잘못되었다" (Why? 누락)

3. **개선안 없는 문제 지적**
   - "X가 문제였다" (How to fix? 누락)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 2.0.0 | 2026-02-03 | **Breaking Change**: Part 3 (User Collaboration Retrospective) 추가, Triple Retrospective 시스템, user-patterns/ 저장 위치 추가 |
| 1.0.0 | 2026-02-03 | Initial: 이중 회고 시스템 (Project + Agent) |

---

**Note**: 이 가이드의 목적은 Agent가 **스스로 진화**하도록 돕는 것입니다. 회고는 단순 기록이 아니라 다음 작업의 개선 재료입니다. v2.0.0부터는 사용자와의 협업 패턴도 학습하여 더 나은 파트너가 됩니다.

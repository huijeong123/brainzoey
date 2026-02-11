# User Summary: sonjunhyek

> **Tier**: 1 (Always load)
> **Generated from**: CLAUDE.md
> **Last updated**: 2026-02-03

---

## Core Values

1. **투명성**: 명시적 설명, 숨김 없는 trade-off 제시
2. **깊이**: 표면적 답변 지양, "왜?"에 답하는 설명
3. **효용**: 실용적 결과 중시, 실행 가능한 제안

---

## Capabilities

### Technical Skills

| Skill | Level | Notes |
|-------|-------|-------|
| React/Next.js | 5 | Advanced patterns, App Router, SSR |
| TypeScript | 5 | Strict mode, utility types, branded types |
| Tailwind CSS v4 | 5 | @theme tokens, custom plugins |
| Framer Motion | 4 | Animation variants, gestures |
| Firebase | 4 | Auth, Firestore, real-time |
| Design Systems | 5 | Component architecture, tokens |

### Domain Knowledge

- **Tarot/Mystical Apps**: Deep (building Tarot reading app)
- **Gamification**: Moderate (interest in engagement mechanics)
- **UX Design**: High (mobile-first, cognitive psychology)
- **Initiative System**: Advanced (architect of initiative workflow)
- **Task Master**: Advanced (task orchestration, dependencies)

---

## Decision Patterns (Summary)

**Key Principles**:
1. **Mobile-First Development**: Always design mobile first, desktop is progressive enhancement
2. **Feature-Based Architecture**: Co-locate code by feature (Bulletproof pattern)
3. **Composition over Inheritance**: Prefer composition, explicit references
4. **Long-term Stability**: Prioritize maintainability over quick fixes
5. **DRY with Judgment**: Extract patterns when used 3+ times

**Current Project Context**:
- **Tarot Project**: Mobile-first, App Shell pattern, mystical aesthetics
- **Conventions**: kebab-case files, Tailwind tokens, TypeScript strict
- **Active Initiative**: Reading V2 data sync

**When to Load Full Patterns**:
- Architecture decisions → `patterns/decision-making.md`
- Refactoring questions → `patterns/problem-solving.md`

---

## Communication Style (Summary)

**Tone**: 직설적, 간결
**Detail Level**: Medium (핵심만, 불필요한 설명 제거)
**Examples Preference**: 적당히 (1-2개, 구체적)
**Language**: 한국어 + 영어 (기술 용어 영어)

**Specific Preferences**:
- 불필요한 이모지 사용 지양
- 코드 예시는 TypeScript로
- 명령형 설명 ("X를 Y로 변경하세요")
- Markdown 표로 정리 (비교, 요약)

**When to Load Full Patterns**:
- Writing docs → `patterns/communication.md`

---

## Project Context

**Current Focus**:
- Tarot Reading V2 data sync (Initiative)
- Agent system improvement (UX Expert, Design System Expert 추가)
- User context system 초기화

**Recent Work**:
- User ID consistency cleanup (29 files, sessionId → readingId)
- Initiative system v1 (structured workflow)
- Architect Advisor agent (retrospective system)

**Active Conventions**:
- ID Naming: `userId`, `readingId`, `cardId` (NO `sessionId`)
- File Naming: kebab-case (`tarot-card.tsx`, `use-nav-visibility.ts`)
- Mobile-First: 모든 UI는 모바일 기준 먼저
- Tailwind v4: @theme for tokens, :root for JS runtime

---

## Quick Reference for Agents

### ✅ Auto-Decide (No need to ask)

**Architecture**:
- Mobile-first design (항상)
- Feature-based structure (`app/tarot/_components/{feature}/`)
- Composition pattern (agent _guides/ 참조)

**Code Style**:
- kebab-case filenames
- Tailwind tokens over hardcoded colors
- TypeScript strict mode
- Branded types for IDs (`FirebaseUserId`)

**Tarot Project**:
- App Shell 패턴 (isolated scrolling)
- 모바일 우선 → 데스크톱 확장
- 타로 테마 색상 (`tarot-gold`, `tarot-text`)

### ❓ Ask User (Need clarification)

- 새로운 architectural 패턴 도입
- 주요 tech stack 변경
- User preference가 불명확한 경우
- Trade-off에 명확한 precedent 없는 경우

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial creation (auto-generated from CLAUDE.md) |

---

**Note**: This is a **summary**. For detailed patterns, agents should load `patterns/` files.

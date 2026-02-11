# Initiative: Reading Simulation Skill

> **Status**: Active
> **Created**: 2026-02-04
> **Phase**: Execute

## Problem

타로 리딩 프롬프트 테스트의 피드백 루프가 느림:
- Admin 페이지 접속 필요
- 실 서비스에서 Luna 소비 필요

## Goal

Claude Code 채팅 인터페이스에서 타로 리딩을 시뮬레이션하고, 결과를 분석하여 빠르게 프롬프트를 개선할 수 있는 파이프라인 구축.

## Decisions

| 항목 | 결정 | 이유 |
|-----|------|------|
| AI 제공자 | Gemini | 실 서비스와 동일 |
| MVP 범위 | Phase 1+2+3 | A/B 테스트까지 |
| 프롬프트 소스 | 코드 기본값 | 서버 불필요 |

## Subtopics

| ID | Title | Category | Owner | Status |
|----|-------|----------|-------|--------|
| 01 | Basic Simulation Skill | implementation | ai | ✅ completed |
| 02 | Result Storage | implementation | ai | ✅ completed |
| 03 | A/B Testing Skill | implementation | ai | pending |
| 04 | Test & Verify | verification | human | pending |
| 05 | Reading Quality Agent | design | ai | 🚧 in-progress |

## Implementation Files

- `.claude/skills/tarot-simulate.md` - 메인 스킬 ✅
- `.claude/skills/tarot-simulate-compare.md` - 비교 스킬 (pending)
- `.claude/skills/tarot-quality-agent.md` - 품질 개선 Agent 🚧
- `.claude/simulations/` - 결과 저장 ✅

## Key Innovations (Subtopic 05)

### Beyond Boundaries Thinking

1. **Context Enrichment Layer** - 사용자 감정/질문 유형/경험 레벨 파악
2. **Persona Matching Intelligence** - 질문 톤 기반 자동 추천
3. **Depth Control** - 질문 깊이에 따른 해석 깊이 조절
4. **Cultural Patterns** - 한국 문화권 특유 패턴 + 심리 안전장치
5. **Multi-dimensional Quality Metrics** - 5개 차원 품질 점수화

### Assigned Agents for Subtopic 05

- **content-strategist**: 타로 콘텐츠 품질 리서치
- **ux-expert**: 사용자 경험 패턴 분석, 정보 계층 구조 설계
- **design-system-expert**: 시각 디자인 시스템, 색상/타이포그래피
- **product-strategist**: 기능 백로그 관리, 우선순위화
- **architect-advisor**: Agent 아키텍처 설계, JSON 스키마

## References

- [Plan File](/.claude/plans/iterative-exploring-piglet.md)
- [Subtopic 05: Reading Quality Agent](./subtopics/05-reading-quality-agent.md)
- [personas.ts](src/app/tarot/_lib/constants/personas.ts)
- [prompt.service.ts](src/app/tarot/_lib/services/prompt.service.ts)
- [all-cards.ts](src/app/tarot/_data/cards/all-cards.ts)

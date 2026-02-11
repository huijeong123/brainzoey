# DDD/TDD Integration Initiative

> **Created**: 2026-02-04
> **Status**: Active
> **Phase**: Initiate → Explore
> **Approach**: MVP-First, Validation-Driven

---

## Problem Definition

### 현재 상황

✅ **강점**:
- Bulletproof Architecture 완전 적용 (4개 features)
- Vitest + Playwright 테스트 인프라 구축 완료
- Reading Feature는 XState + Auto-Sync로 고품질 설계
- Next.js + Node server 기반 (별도 서버 없음, 단순한 구조)

⚠️ **갭**:
- 테스트 파일 0개 (`__tests__/` 디렉토리 없음) → **가장 시급한 문제**
- 기존 구현된 기능의 검증 체계 없음
- CI/CD 파이프라인 미구축

❓ **검증 필요**:
- DDD가 현재 프로젝트에 필요한가?
  - AI 시대에 DDD가 적합한가?
  - Next.js + Node 환경에서 DDD가 과도하지 않은가?
  - Human의 DDD 학습 비용 vs 실제 이점 비교

### 해결할 문제 (우선순위 순)

1. **기존 기능 검증** (최우선)
   - 구현된 기능이 제대로 작동하는지 확인
   - E2E 테스트로 사이드 이펙트 방지
   - 변경에 대한 자신감 확보

2. **DDD 필요성 검증** (2순위)
   - AI 시대 DDD 적합성 분석
   - Next.js 제약 하에서 적용 가능성
   - Human 학습 비용 고려

3. **점진적 개선** (검증 후 결정)
   - DDD 필요하면 → Domain Layer 추가
   - 불필요하면 → 기존 구조 강화
   - TDD, CI/CD는 필요에 따라 추가

---

## Goals

### Phase 0: DDD Study & Validation (~8h)
1. **DDD 개념 학습** (Human + AI 협업, 3h)
2. **AI 시대 적합성 분석** (AI, 2h)
3. **Next.js 제약 분석** (AI, 2h)
4. **결론 및 결정** (Human, 1h) → 필요 / 불필요 / 선택적 판단

### Phase 1: E2E Test Verification (~6h, MVP 최우선)
1. **기존 구현된 기능 검증** (E2E_INITIATIVE_CONTEXT.md)
2. **사이드 이펙트 발견 및 수정**
3. **테스트 인프라 검증**

### Phase 2+: Conditional Implementation
- **If DDD 필요**: Domain Layer 구현 + Unit Tests
- **If DDD 불필요**: Service Layer 강화 + Integration Tests
- **TDD, CI/CD**: 필요에 따라 점진적 추가

---

## Subtopics

| ID | Title | Category | Owner | Status | Deliverables |
|----|-------|----------|-------|--------|--------------|
| 0-1 | DDD 개념 학습 | research | human+ai | pending | research/internal/00-ddd-learning.md |
| 0-2 | AI 시대 DDD 적합성 분석 | research | ai | pending | research/internal/00-ai-ddd-analysis.md |
| 0-3 | Next.js 제약 하 DDD 적용 가능성 | research | ai | pending | research/internal/00-nextjs-ddd-tradeoff.md |
| 0-4 | 결론 및 결정 | human-action | human | pending | decisions/00-ddd-adoption-decision.md |
| 1-1 | E2E 환경 구축 | implementation | ai | pending | subtopics/01-e2e-setup.md |
| 1-2 | 기존 Test Case 실행 | verification | ai | pending | verification/01-e2e-test-results.md |
| 1-3 | Auth Fixture 구현 | implementation | ai | pending | tests/e2e/fixtures/auth.fixture.ts |
| 1-4 | 검증 리포트 | verification | ai | pending | verification/01-e2e-verification-report.md |

**Note**: Phase 2+ Subtopics는 Phase 0 결정 후 추가됩니다.

---

## Key Decisions

### 핵심 철학
- **공부 → 검증 → 결정 → 실행** (Heavy한 도입 방지)
- **MVP 중심**: E2E 테스트 우선, 점진적 개선
- **조건부 도입**: DDD 필요성 검증 후 결정

### Test Philosophy
- **가치 중심 테스트**: 비즈니스 로직 확인, 사이드 이펙트 방지, AI 이해 지원
- **우선순위**: E2E Tests (최우선) > Service Use Case > Integration > Entity (조건부)
- **TDD는 선택적 도구**: Red-Green-Refactor 권장, 강제하지 않음

### Out of Scope
- CQRS/Event Sourcing (향후 고려)
- Microservices 전환
- 100% Coverage 목표 (숫자 강제하지 않음)
- DDD 전면 도입 (검증 전 시행하지 않음)

---

## Timeline

```
Phase 0: DDD Study & Validation (~8h, 1주)
├─ 0-1: DDD 개념 학습 (3h, Human + AI)
├─ 0-2: AI 시대 적합성 분석 (2h, AI)
├─ 0-3: Next.js 제약 분석 (2h, AI)
└─ 0-4: 결론 및 결정 (1h, Human) ⭐

→ Human 결정: 필요 / 불필요 / 선택적

Phase 1: E2E Test Verification (~6h, 1주, MVP)
├─ 1-1: E2E 환경 구축 (2h, AI)
├─ 1-2: 기존 Test Case 실행 (2h, AI)
├─ 1-3: Auth Fixture 구현 (1h, AI)
└─ 1-4: 검증 리포트 (1h, AI)

→ 검증 완료 후 검토 (Human)

Phase 2: Conditional Implementation (Phase 0 결과에 따라)
Phase 3+: Incremental Improvements (선택적)

TOTAL: Phase 0-1 (~14h, 2주) → 검토 → Phase 2 (조건부)
```

---

## Success Criteria

### Phase 0 완료 기준
- ✅ DDD 개념 학습 완료 (Human + AI 노트 작성)
- ✅ AI 시대 DDD 적합성 분석 완료
- ✅ Next.js 제약 하 적용 가능성 분석 완료
- ✅ **Human 최종 결정**: 필요 / 불필요 / 선택적 판단
- ✅ 결정 근거 문서화 (`decisions/00-ddd-adoption-decision.md`)

### Phase 1 완료 기준 (MVP)
- ✅ Playwright 브라우저 설치 완료
- ✅ 3개 spec 파일 실행 완료
- ✅ Auth fixture 구현 완료
- ✅ 검증 리포트 작성
- ✅ 발견된 사이드 이펙트 수정 완료

---

## References

- **Plan**: `/Users/sonjunhyek/.claude/plans/kind-gliding-puddle.md`
- **E2E Context**: `tests/e2e/E2E_INITIATIVE_CONTEXT.md`
- **Bulletproof Architecture**: `src/features/*/`
- **Test Infrastructure**: `vitest.config.ts`, `playwright.config.ts`

---

## Next Steps

**현재 단계**: Phase 0 - Subtopic 0-1 (DDD 개념 학습) 시작 준비

1. **Subtopic 0-1 실행**: DDD 개념 학습 (Human + AI 협업)
   - Entity vs Value Object 차이 이해
   - Aggregate 패턴 이해
   - Repository 패턴 이해
   - 타로 도메인 예제로 학습

2. **Human 참여**: 함께 공부하며 노트 작성
3. **결과물**: `research/internal/00-ddd-learning.md`

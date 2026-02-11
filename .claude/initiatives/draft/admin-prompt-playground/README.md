# Admin Prompt Playground

> **Status**: Draft
> **Phase**: Initiate
> **Estimated Effort**: 47 hours (12 + 15 + 20)
> **Created**: 2026-02-03
> **Source**: Moved from deferred/ (originally 2025-01-28)

---

## Overview

Admin에서 타로 리딩 AI 프롬프트를 **빠르게 테스트하고 개선**할 수 있는 Playground 기능.

**Why Draft?**
- 현재 admin 사용자가 1명 뿐 (병목: 사용 빈도)
- Subtopic 04 (템플릿 관리 방식) 결정 필요 (DB vs 파일 시스템)
- Reading V2 안정화 우선 (프롬프트 개선은 그 이후)

**Why Important?**
- 프롬프트 테스트 비용 ↓ (전체 flow 불필요)
- A/B 테스트 가능 (품질 개선 가속)
- CLI Agent workflow 지원 (Subtopic 08 공통 인프라)

---

## Goals

### Core Features (MVP)

1. **입력 시뮬레이션**
   - 질문, 스프레드, 카드, 상담사 직접 선택
   - 실제 DB 데이터 조회 + 수동 입력 옵션

2. **AI 설정 조정**
   - 모델 선택 (Sonnet 4.5, Opus 4.5, Haiku 4)
   - 파라미터 수정 (temperature, max_tokens, top_p)

3. **템플릿 편집** (Subtopic 04 결정 필요)
   - 프롬프트 템플릿 UI 편집
   - 버전 관리 (v1.0, v1.1, ...)
   - 템플릿 스냅샷 저장

4. **실제 리딩 경험**
   - Reading V2 machine 재사용
   - Admin 모드 (결제/인증 스킵)
   - 실시간 채팅 인터페이스

5. **결과 추출**
   - JSON export (입력/설정/메시지/비용)
   - 순서 보존 (메시지 order 필드)
   - 토큰/비용 계산

6. **비교 기능**
   - 이전 테스트 히스토리
   - "동일 입력 재실행" 버튼
   - Side-by-side diff

---

## Three-Phase Plan

### Phase 1: Core Playground (12 hours)

**Goal**: 기본 테스트 환경 구축

**Tasks**:
1. **Test Input UI** (4 hours) - Subtopic 02
   - 스프레드 선택 드롭다운
   - 카드 선택 (positions × cards)
   - 상담사 선택
   - 질문 텍스트 입력

2. **AI Settings Panel** (3 hours) - Subtopic 03
   - 모델 선택 라디오 버튼
   - Temperature slider (0.0 ~ 1.0)
   - Max tokens input (1K ~ 8K)
   - API 연동 (existing AI factory)

3. **Reading Simulation** (3 hours) - Subtopic 05
   - Reading V2 machine import
   - Admin bypass (결제/인증 스킵)
   - Chat interface (기존 UI 재사용)

4. **Result Export** (2 hours) - Subtopic 06
   - JSON 구조 정의 (input/config/messages/cost)
   - Export button
   - 토큰/비용 계산 (existing utility)

**Output**: 기본 Playground MVP (템플릿 편집 제외)

### Phase 2: Template Management (15 hours)

**Goal**: 프롬프트 템플릿 편집 및 버전 관리

**Tasks** (Subtopic 04 결정 의존):
1. **Template Storage Decision** (3 hours)
   - Option A: Firestore collection
   - Option B: Git-based (code repository)
   - Option C: Hybrid (DB + Git sync)
   - **Decision**: [TBD]

2. **Template Editor UI** (6 hours)
   - Code editor (Monaco Editor or CodeMirror)
   - Syntax highlighting (Markdown + variables)
   - Real-time preview (변수 대체 미리보기)

3. **Version Management** (4 hours)
   - Version list (v1.0, v1.1, ...)
   - Version diff (git-style diff)
   - Rollback function

4. **Template Snapshot** (2 hours)
   - Test 실행 시 템플릿 스냅샷 저장
   - Export에 템플릿 포함

**Output**: 프롬프트 템플릿 완전 제어

### Phase 3: Advanced Features (20 hours)

**Goal**: 비교, 히스토리, 공통 인프라

**Tasks**:
1. **Comparison & History** (8 hours) - Subtopic 07
   - Test history list (최근 100개)
   - "Load and re-run" 기능
   - Side-by-side comparison UI
   - Diff highlighting (토큰/비용 변화)

2. **Shared Infrastructure Interface** (8 hours) - Subtopic 08
   - REST API 설계 (Admin + CLI Agent 공통)
   - Authentication (Admin JWT)
   - API documentation (OpenAPI spec)
   - CLI client library (TypeScript SDK)

3. **Testing & QA** (4 hours)
   - E2E test scenarios (Playwright)
   - Error handling (API failures, rate limits)
   - Performance optimization (lazy loading)

**Output**: Production-ready Playground + CLI 통합

---

## Technology Stack

### Frontend
- **Framework**: Next.js App Router (existing)
- **UI**: shadcn/ui components (existing design system)
- **Editor**: Monaco Editor (VS Code editor)
- **State**: React Hook Form + Zustand

### Backend
- **API**: Next.js API routes (`/api/admin/playground/*`)
- **AI**: Anthropic Claude (existing factory)
- **Storage** (TBD Subtopic 04):
  - Templates: Firestore or Git
  - Test results: Firestore `playground_tests` collection

### Infrastructure
- **Reading Engine**: Reuse `reading.machine.ts`
- **AI Factory**: Reuse `src/shared/libs/ai/factory.ts`
- **Token Calculation**: Existing utility

---

## Research Completed

### Internal
- [01-ai-architecture-analysis.md](../deferred/admin-prompt-playground/research/internal/01-ai-architecture-analysis.md)
  - Reading V2 AI 통합 구조 파악
  - 프롬프트 템플릿 위치 확인
  - 토큰 계산 방식 분석

### Study
- [01-llm-testing-methodology.md](../deferred/admin-prompt-playground/research/study/01-llm-testing-methodology.md)
  - LLM 테스트 베스트 프랙티스
  - A/B testing 프레임워크 (Langfuse)
  - LLM-as-a-Judge 평가 방법론

---

## When to Resume?

**Triggers** (OR 조건):
1. **Admin 사용자 증가**: 5+ admin users
2. **테스트 빈도 증가**: 10+ tests/week
3. **Reading V2 안정화**: Critical bugs 해결 완료

**Re-evaluation Criteria**:
- Subtopic 04 (템플릿 관리) 결정 완료
- Reading V2 프롬프트 개선 니즈 발생
- CLI Agent workflow 우선순위 상승

---

## Cost-Benefit Analysis

### Costs
- **Development**: 47 hours (3 phases)
- **Maintenance**: ~2 hours/month (bug fixes, updates)

### Benefits

**Before** (without Playground):
- 프롬프트 테스트 1회: ~10 minutes (결제 → 카드 선택 → 리딩 → 결과 확인)
- 테스트 10회: ~100 minutes
- 비교 불가 (메모리에 의존)

**After** (with Playground):
- 프롬프트 테스트 1회: ~1 minute (설정 → 실행)
- 테스트 10회: ~10 minutes
- 비교 자동 (side-by-side diff)

**Time Savings**:
- 90 minutes/10 tests → **90% 시간 절감**
- 월 40 tests 가정: 360 minutes/month saved = **6 hours/month**

**ROI**:
- 47 hours investment
- 6 hours/month savings
- **Break-even: 8 months**

---

## Decisions Needed

### Critical (Before Phase 2)

1. **템플릿 저장 위치** (Subtopic 04)
   - Option A: Firestore (빠른 개발, 버전 관리 제한)
   - Option B: Git (버전 관리 완벽, 배포 복잡)
   - Option C: Hybrid (최고 품질, 개발 시간 2배)

### Medium (Before Phase 3)

2. **테스트 결과 보관 기간**
   - Option A: 무제한 (Firestore cost 증가)
   - Option B: 최근 100개 (공간 절약)
   - Option C: 30일 (자동 삭제)

3. **권한 관리**
   - Option A: 모든 admin 접근 가능
   - Option B: Owner만 접근
   - Option C: Role-based (admin-super vs admin-viewer)

---

## Future Enhancements (Out of Scope)

### LLM-as-a-Judge 평가
- AI가 출력 품질 자동 평가 (G-Eval)
- 타로 특화 메트릭: 관련성, 공감, 카드 정확성, 톤

### A/B 테스트 프레임워크
- 동시 실행 (모델 A vs B)
- 통계적 유의성 계산

### 테스트 셋 관리
- 표준 입력 조합 (regression tests)
- CI/CD integration

---

## References

### Zenga 내부
- Reading V2 Machine: `src/features/tarot-reading/machine/reading.machine.ts`
- AI Factory: `src/shared/libs/ai/factory.ts`
- Admin: `src/app/(admin)/admin/`

### Deferred Initiative
- [Main](../deferred/admin-prompt-playground/main.md)
- [State](../deferred/admin-prompt-playground/state.json)
- [Subtopics](../deferred/admin-prompt-playground/subtopics/)

### External
- [Langfuse A/B Testing](https://langfuse.com/docs/prompt-management/features/a-b-testing)
- [LLM Evaluation Metrics](https://www.confident-ai.com/blog/llm-evaluation-metrics-everything-you-need-for-llm-evaluation)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)

---

**Next Action**: Monitor triggers → Revisit when 5+ admin users OR 10+ tests/week

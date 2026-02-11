# Reading Simulation Skill - Early Retrospective

> **Date**: 2026-02-04
> **Phase**: Execute (Early Retrospective)
> **Reason**: New patterns evaluation for system-wide adoption
> **Reviewer**: architect-advisor

---

## Executive Summary

Reading Simulation Skill initiative에서 도입한 새로운 패턴들(features/, lib/, design/)은 **전반적으로 성공적**이었습니다. 특히 features/index.json 기반의 Feature Catalog는 product strategy와 개발 실행을 연결하는 효과적인 다리 역할을 했습니다. lib/ 구조는 재사용 가능한 코드와 즉시 테스트 가능한 환경을 제공했고, design/ 분리는 agent 협업을 명확하게 했습니다. 이 패턴들은 initiatives/README.md에 **선택적 확장 디렉토리**로 추가되어야 하며, 복잡한 initiative에서 도입을 권장합니다.

---

## What Worked Well

### 1. features/ Directory Structure

#### Effectiveness

**index.json 기반 Feature Catalog**가 특히 효과적이었습니다:

| Aspect | Benefit | Evidence |
|--------|---------|----------|
| **Single Source of Truth** | 모든 feature 메타데이터가 한 곳에 | 9개 feature를 일관되게 추적 |
| **RICE Scoring** | 객관적 우선순위화 | feat-008(7,200) vs feat-004(300) 명확한 차이 |
| **MoSCoW Classification** | 범위 관리 | Must 3개, Should 3개, Could 2개, Won't 1개 |
| **Dependency Tracking** | 실행 순서 명확화 | feat-008 → feat-002 → feat-005 chain |
| **Roadmap Integration** | 장기 계획 가시화 | 4단계 Phase 명확히 정의 |

**구체적 성과**:

```json
// index.json의 priorityDistribution이 실행 순서 결정에 직접 활용됨
{
  "P0": ["feat-008", "feat-002"],  // Phase 1: Core Foundation
  "P1": ["feat-001", "feat-005", "feat-006"],  // Phase 2: Intelligence
  "P2": ["feat-003", "feat-007"],  // Phase 3: Advanced
  "P3": ["feat-004"]  // Deferred
}
```

**backlog/completed/ 분리의 효과**:
- Feature 상태 전환 시 파일 이동으로 상태 변화 명확
- completed/ 폴더가 "Done"의 정의 역할
- 하지만 index.json의 status 필드와 이중 관리 발생 (개선점)

#### Evidence from Initiative

1. **feat-009 완료**: backlog → completed 이동, deliverables(visual-system.md, ux-guidelines.md) 명확히 추적
2. **feat-008, feat-002 구현**: lib/에 실제 코드로 구현, index.json과 연동
3. **roadmap.md 생성**: index.json 기반으로 자동 생성 가능한 구조

### 2. lib/ Structure

#### Effectiveness

**재사용 가능한 라이브러리 컴포넌트**로서 lib/의 가치:

| File | Purpose | Reusability |
|------|---------|-------------|
| `types.ts` | 공통 타입 정의 | High - 모든 feature에서 import |
| `quality-metrics.ts` | 5개 메트릭 계산 | High - feat-008 핵심 로직 |
| `question-classifier.ts` | 질문 유형 분류 | High - feat-002 핵심 로직 |
| `evaluator.ts` | 시뮬레이션 결과 평가 | Medium - agent 전용 |
| `cli-renderer.ts` | CLI 출력 포맷팅 | Medium - CLI 환경 전용 |
| `test-*.ts` | 각 모듈 테스트 | High - 즉시 검증 가능 |
| `run-test.cjs` | JS 간편 테스트 | High - ts-node 없이 실행 |

**문서화 품질 (lib/README.md)**:
- Feature 연결 명확 (`> feat-008 + feat-002`)
- Quick Start 예시 제공
- API 사용법 상세
- Metric Details 정의
- **테스트 성능 데이터 포함** (91.3% 정확도)

#### Evidence from Initiative

```bash
# 즉시 테스트 가능한 환경
cd .claude/initiatives/active/reading-simulation-skill
node lib/run-test.cjs  # JavaScript 간편 테스트
npx tsx lib/test-question-classifier.ts  # TypeScript 전체 테스트
```

**테스트 결과**:
- Question Classifier: **91.3% 정확도** (목표 80% 초과)
- Quality Metrics: 5개 차원 모두 0-100 점수 산출 가능

### 3. design/ Directory

#### Effectiveness

**Agent 협업 경계 명확화**:

| File | Owner | Role |
|------|-------|------|
| `visual-system.md` | design-system-expert | 색상, 타이포그래피, 아이콘 |
| `ux-guidelines.md` | ux-expert | 정보 계층, 읽기 모드, JSON 스키마 |

**Cross-reference 패턴**:
```markdown
# visual-system.md
> **Collaborators**: design-system-expert (visual-system.md)

# ux-guidelines.md
### With design-system-expert
- [x] 색상 팔레트 정의 → visual-system.md
- [x] 타이포그래피 시스템 → visual-system.md
```

**효과**:
- Agent별 책임 명확
- 작업 중복 방지
- 상호 참조로 일관성 유지

### 4. Other Patterns

#### Feature-Subtopic Linkage

Subtopic 05 (Reading Quality Agent)가 features/를 생성하고 관리하는 **meta-subtopic** 패턴:

```
subtopics/05-reading-quality-agent.md
    └── features/ 디렉토리 전체를 spawn
        ├── feat-008 (Quality Metrics)
        ├── feat-002 (Question Classifier)
        └── ... (7개 추가 feature)
```

이 패턴은 **복잡한 subtopic을 feature backlog로 분해**하는 효과적인 방법입니다.

#### Research → Implementation Flow

```
research/external/
    ├── 01-app-review-analysis.md
    ├── 02-community-painpoints.md
    ├── 03-expert-best-practices.md
    ├── 04-integrated-insights.md
    └── 05-prompt-improvement-suggestions.md
            ↓
        features/backlog/*.md (RICE 스코어 포함)
            ↓
        lib/*.ts (실제 구현)
            ↓
        design/*.md (시각화/UX)
```

---

## What Didn't Work

### 1. index.json과 File Location 이중 관리

**문제**: Feature 상태가 두 곳에서 관리됨
- `index.json`의 `status` 필드
- `backlog/` vs `completed/` 디렉토리 위치

**결과**: 동기화 오류 가능성
```json
// index.json에 feat-002가 completed로 표시되어야 하지만
// 파일은 features/completed/에 있음 → 불일치
{
  "id": "feat-002",
  "status": "backlog",  // 실제로는 completed
  "file": "backlog/feat-002-question-type-classifier.md"
}
```

**해결 제안**:
- **Option A**: 디렉토리 분리 제거, index.json의 status만 사용
- **Option B (권장)**: index.json의 file 경로를 동적으로 업데이트하는 자동화 스크립트

### 2. in-progress/ 디렉토리 미사용

**구조 정의**:
```
features/
├── backlog/
├── in-progress/    # 정의되었으나 미사용
├── completed/
└── rejected/       # 정의되었으나 미사용
```

**현실**: index.json의 status 필드로 충분히 관리됨

**해결 제안**: `in-progress/`와 `rejected/` 제거, index.json status로 통합

### 3. lib/ TypeScript 설정 복잡성

**문제**: initiative 내부의 lib/가 프로젝트 root tsconfig와 분리됨

**현재 workaround**:
```javascript
// run-test.cjs (CommonJS 파일로 우회)
// ts-node 없이 테스트 가능하도록
```

**해결 제안**:
- Initiative의 lib/는 **프로토타입 코드**로 명확히 정의
- 검증 완료 후 src/features/로 이동하는 워크플로우 추가

### 4. roadmap.md와 index.json 중복

**문제**: roadmap.md의 내용이 index.json과 대부분 중복

**해결 제안**:
- roadmap.md를 index.json 기반으로 자동 생성하는 스크립트
- 또는 roadmap.md 제거, index.json의 roadmap 섹션으로 통합 (현재 구조)

---

## Recommendations

### For initiatives/README.md

다음 섹션을 **선택적 확장 디렉토리**로 추가 권장:

```markdown
## 선택적 확장 디렉토리 (Optional Extensions)

복잡한 initiative에서 필요 시 추가하는 디렉토리입니다.

### features/ - Feature Backlog Management

**언제 사용하는가?**
- 하나의 subtopic에서 여러 개의 독립 기능이 파생될 때
- RICE 스코어 기반 우선순위화가 필요할 때
- 장기 로드맵 관리가 필요할 때

**구조**:
```
features/
├── index.json          # Feature catalog (SSOT)
├── backlog/            # 제안된 feature
│   └── feat-XXX-*.md   # Feature spec
└── completed/          # 완료된 feature
    └── feat-XXX-*.md
```

**index.json 스키마**:
```typescript
interface FeatureIndex {
  version: string
  lastUpdated: string
  owner: string  // 담당 agent
  summary: {
    total: number
    backlog: number
    inProgress: number
    completed: number
    rejected: number
  }
  priorityDistribution: Record<'P0' | 'P1' | 'P2' | 'P3', string[]>
  moscow: Record<'must' | 'should' | 'could' | 'wont', string[]>
  features: Feature[]
  roadmap: Roadmap
  assumptions: Record<string, any>
}

interface Feature {
  id: string
  name: string
  category: string
  status: 'backlog' | 'in-progress' | 'completed' | 'rejected'
  priority: 'P0' | 'P1' | 'P2' | 'P3'
  moscow: 'must' | 'should' | 'could' | 'wont'
  rice: RICEScore
  dependencies: string[]
  file: string
  completedAt?: string
  deliverables?: string[]
}
```

**참고 예시**: `reading-simulation-skill/features/`

### lib/ - Prototype Code

**언제 사용하는가?**
- Feature 구현의 프로토타입 코드가 필요할 때
- 빠른 검증을 위한 테스트 코드가 필요할 때
- src/에 통합하기 전 실험적 코드 작성 시

**구조**:
```
lib/
├── README.md           # 라이브러리 문서
├── types.ts            # 공통 타입
├── {feature}.ts        # 기능 구현
├── test-{feature}.ts   # 테스트 파일
└── run-test.cjs        # 간편 테스트 (JS)
```

**주의**: lib/의 코드는 **프로토타입**입니다. 검증 완료 후 src/features/로 이동해야 합니다.

**참고 예시**: `reading-simulation-skill/lib/`

### design/ - Visual/UX Design Specs

**언제 사용하는가?**
- UI/UX 관련 결정이 필요한 initiative
- design-system-expert, ux-expert 협업 시
- 시각적 스펙 문서화 필요 시

**구조**:
```
design/
├── visual-system.md    # 색상, 타이포그래피, 아이콘
└── ux-guidelines.md    # 정보 계층, 사용자 흐름
```

**Owner 명시 필수**: 각 파일 상단에 owner agent 명시

**참고 예시**: `reading-simulation-skill/design/`
```

### For CLAUDE.md

Initiative 섹션에 다음 내용 추가 권장:

```markdown
### Initiative 확장 패턴

#### features/ Directory (선택적)

복잡한 initiative에서 feature backlog 관리가 필요할 때:

```
features/
├── index.json          # SSOT - 모든 feature 메타데이터
├── backlog/            # 제안된 feature specs
└── completed/          # 완료된 feature specs
```

**index.json 핵심 필드**:
- `priorityDistribution`: P0/P1/P2/P3 분류
- `moscow`: Must/Should/Could/Won't 분류
- `rice`: RICE 스코어 (Reach, Impact, Confidence, Effort)
- `roadmap`: 단기/중기/장기 계획

**사용 트리거**:
- Subtopic에서 5개 이상 독립 feature 파생 시
- Product strategy 문서화 필요 시

#### lib/ Directory (선택적)

검증 전 프로토타입 코드:

```
lib/
├── README.md           # Quick Start, API 문서
├── *.ts                # 구현 코드
└── test-*.ts           # 테스트 코드
```

**주의**: Production 코드는 src/features/로 이동

#### design/ Directory (선택적)

UI/UX 스펙 문서:

```
design/
├── visual-system.md    # design-system-expert 담당
└── ux-guidelines.md    # ux-expert 담당
```
```

### For Future Improvements

1. **Feature 상태 자동 동기화**
   - index.json 업데이트 시 파일 위치 자동 이동
   - `/initiative:feature-move <feat-id> <status>` 명령어 추가

2. **lib/ → src/features/ 마이그레이션 워크플로우**
   - 프로토타입 검증 완료 후 자동 마이그레이션
   - `/initiative:promote-lib <lib-name>` 명령어 추가

3. **RICE 스코어 자동 계산**
   - Assumptions 기반 reach 추정
   - 과거 데이터 기반 effort 추정

4. **Roadmap 자동 생성**
   - index.json → roadmap.md 자동 렌더링
   - Mermaid gantt chart 생성

---

## Architecture Decision Records

### ADR-001: features/ Directory Structure

**Status**: Accepted

**Context**:
Reading Quality Agent (Subtopic 05)에서 9개의 독립적인 feature가 파생되었습니다. 기존 subtopics/ 구조로는 이들을 효과적으로 관리하기 어려웠습니다.

**Decision**:
features/ 디렉토리를 도입하여 Feature Backlog를 체계적으로 관리합니다.

**Structure**:
```
features/
├── index.json          # SSOT
├── backlog/
├── completed/
└── rejected/
```

**Key Design Choices**:
1. **index.json as SSOT**: 모든 메타데이터를 JSON으로 관리
2. **RICE + MoSCoW**: 두 가지 우선순위 프레임워크 병행
3. **roadmap 통합**: index.json 내부에 로드맵 정보 포함

**Consequences**:

**Positive**:
- Product strategy와 개발 실행의 명확한 연결
- 객관적 우선순위화 가능
- 장기 계획 가시화

**Negative**:
- index.json과 파일 위치 이중 관리 오버헤드
- in-progress/, rejected/ 디렉토리 실제 미사용

**Mitigations**:
- 자동화 스크립트로 동기화
- 미사용 디렉토리 제거 (in-progress/, rejected/)

### ADR-002: lib/ as Prototype Code Repository

**Status**: Accepted

**Context**:
Feature 구현 시 프로토타입 코드를 작성할 공간이 필요했습니다. src/에 직접 작성하면 검증 전 코드가 production에 포함될 위험이 있었습니다.

**Decision**:
Initiative 내부에 lib/ 디렉토리를 생성하여 프로토타입 코드를 관리합니다.

**Constraints**:
- 프로토타입 용도로만 사용
- 검증 완료 후 src/features/로 이동 필수
- README.md로 문서화 필수

**Consequences**:

**Positive**:
- 빠른 검증 가능
- Production 코드와 분리
- 즉시 테스트 가능한 환경

**Negative**:
- TypeScript 설정 복잡성 (root tsconfig와 분리)
- 마이그레이션 워크플로우 수동

**Mitigations**:
- run-test.cjs (CommonJS) 우회 제공
- 마이그레이션 자동화 향후 도입

### ADR-003: design/ for Agent Collaboration Boundary

**Status**: Accepted

**Context**:
design-system-expert와 ux-expert가 동시에 작업할 때 책임 경계가 불명확했습니다.

**Decision**:
design/ 디렉토리를 생성하고 파일별로 owner agent를 명시합니다.

**Structure**:
```
design/
├── visual-system.md    # Owner: design-system-expert
└── ux-guidelines.md    # Owner: ux-expert
```

**Consequences**:

**Positive**:
- Agent 책임 명확
- 작업 중복 방지
- Cross-reference로 일관성 유지

**Negative**:
- 추가 디렉토리 생성 오버헤드

**Note**: 이 패턴은 UI/UX 관련 initiative에서만 필요합니다. 모든 initiative에 강제하지 않습니다.

### ADR-004: Feature-Subtopic Meta Pattern

**Status**: Proposed

**Context**:
Subtopic 05 (Reading Quality Agent)는 단일 subtopic이지만 9개의 독립 feature를 spawn했습니다.

**Decision**:
**Meta-subtopic** 패턴을 인식하고 문서화합니다.

**Pattern**:
```
subtopic (meta-subtopic)
    └── features/ directory
        ├── feat-001
        ├── feat-002
        └── ...
```

**Trigger Conditions**:
- Subtopic에서 5개 이상 독립 feature 파생 시
- 각 feature가 독립적으로 구현/테스트 가능 시

**Consequences**:

**Positive**:
- 복잡한 subtopic의 효과적인 분해
- Feature 단위의 독립적 진행 가능
- Product strategy 통합

**Note**: 모든 subtopic이 meta-subtopic일 필요는 없습니다. 복잡도에 따라 선택적 적용.

---

## Part 2: Agent Retrospective (Self)

### Decision Quality Assessment

| Decision | Quality | Rationale |
|----------|---------|-----------|
| features/ 도입 | Good | RICE+MoSCoW로 객관적 우선순위화 달성 |
| lib/ 분리 | Good | 검증 전 코드 격리, 빠른 테스트 환경 |
| design/ 분리 | Good | Agent 협업 경계 명확화 |
| index.json SSOT | Good | 단일 진실 공급원으로 일관성 유지 |
| backlog/completed/ 분리 | Moderate | 파일 이동 + status 이중 관리 발생 |

### Communication Effectiveness

**Style Mix Used**:
- **Collaborative**: Feature ideation phase에서 product-strategist와 협업
- **Direct**: lib/ 구현 시 명확한 API 정의
- **Socratic**: RICE 스코어 결정 시 trade-off 탐색

**Improvement Areas**:
- index.json 구조 결정 시 더 빠른 결론 도출 가능했음
- design/ 파일 owner 명시 규칙을 초기에 정했으면 좋았음

### Context Optimization (Token Efficiency)

**Efficient Patterns**:
- index.json으로 모든 feature 메타데이터 집중 (반복 참조 감소)
- lib/README.md로 API 문서화 (재설명 불필요)

**Inefficient Patterns**:
- roadmap.md와 index.json 중복
- 각 feature spec 파일의 반복적 템플릿

**Improvement Suggestions**:
- roadmap 자동 생성으로 중복 제거
- Feature spec 템플릿 간소화

### Prompt Improvements

다음 내용을 `.claude/agents/_meta/prompt-improvements/architect-advisor.md`에 추가 권장:

```markdown
## Initiative 확장 패턴 인식

### features/ Trigger
- Subtopic에서 5+ 독립 feature 파생 시
- RICE 스코어 기반 우선순위화 필요 시
- 장기 로드맵 관리 필요 시

### lib/ Trigger
- Feature 검증을 위한 프로토타입 코드 필요 시
- src/에 통합 전 실험 필요 시

### design/ Trigger
- UI/UX 관련 결정 필요 시
- design-system-expert, ux-expert 협업 시

### 자동 제안
위 트리거 조건 충족 시 해당 디렉토리 구조 도입을 제안합니다.
```

---

## Action Items

### Immediate (This Initiative)

- [ ] index.json의 feat-002, feat-008 status를 completed로 업데이트
- [ ] completed/ 디렉토리에 feat-002 파일 이동 (현재 backlog/에 있음)
- [ ] in-progress/, rejected/ 디렉토리 제거 (미사용)

### Short-term (System-wide)

- [ ] initiatives/README.md에 "선택적 확장 디렉토리" 섹션 추가
- [ ] CLAUDE.md의 Initiative 섹션에 확장 패턴 추가
- [ ] Feature index.json 스키마 TypeScript 정의 추가

### Long-term (Tooling)

- [ ] `/initiative:feature-move` 명령어 구현
- [ ] `/initiative:promote-lib` 명령어 구현
- [ ] index.json → roadmap.md 자동 생성 스크립트

---

## Summary Statistics

| Metric | Value |
|--------|-------|
| Initiative Duration | 1 day (ongoing) |
| Subtopics | 5 (2 completed, 1 in-progress, 2 pending) |
| Features Proposed | 9 |
| Features Completed | 2 (feat-008, feat-009) |
| lib/ Files | 10 |
| design/ Files | 2 |
| External Research Docs | 5 |
| Agent Collaborations | 5 agents involved |

---

**Status**: Early Retrospective Complete
**Next Review**: Initiative 완료 시 최종 Retrospective 수행
**Reviewer**: architect-advisor
**Date**: 2026-02-04

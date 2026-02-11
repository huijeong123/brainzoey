# Initiative Workflow

아이디어 도출부터 검증, 문서화까지 전체 작업 흐름을 관리하는 시스템입니다.

> **Migration Note**: 기존 `Discussion` 시스템에서 `Initiative` 시스템으로 업그레이드되었습니다.
> 기존 active/archived 폴더의 `drafts/` 구조는 하위 호환성을 위해 그대로 유지됩니다.
> 새로 생성되는 initiative부터 `subtopics/` 구조가 적용됩니다.

---

## 핵심 개념

### Initiative란?

**Initiative**는 아이디어 → 논의 → 설계 → 구현 → 검증 → 문서화 → 완료까지의 전체 작업 흐름입니다.

기존 "Discussion"이 **논의** 단계에 집중했다면, Initiative는 다음을 모두 포괄합니다:

| 활동 | 설명 | 예시 |
|------|------|------|
| **Research** | 내/외부 자료 조사 | 코드 분석, API 문서, 경쟁사 분석 |
| **Discussion** | 옵션 분석 및 결정 | 아키텍처 선택, 기술 스택 결정 |
| **Implementation** | AI/Human 구현 | 코드 작성, 외부 서비스 설정 |
| **Verification** | 결과 검증 | 테스트, QA, 시나리오 검증 |
| **Meeting** | 외부 소통 기록 | 벤더 미팅, 심사 진행 |
| **Report** | 외부 공유용 문서 | 경영진 보고, 기술 문서 |
| **Documentation** | 공식 문서화 | `_docs/` 정리, README 업데이트 |

---

## 파이프라인 개요

```mermaid
flowchart TB
    subgraph Initiate["1️⃣ 시작 (Initiate)"]
        A[문제/주제 정의] --> B[디렉토리 생성]
        B --> C[main.md 작성]
        C --> D[state.json 초기화]
    end

    subgraph Explore["2️⃣ 탐색 (Explore)"]
        E[Subtopic 도출] --> F{리서치 필요?}
        F -->|Internal| G[코드 분석]
        F -->|External| H[외부 자료]
        F -->|Study| I[학습]
        F -->|No| J[분석 충분]
        G --> K[리서치 결과 정리]
        H --> K
        I --> K
        J --> L[Subtopic 검증]
        K --> L
    end

    subgraph Discuss["3️⃣ 논의 (Discuss)"]
        L --> M[옵션 분석]
        M --> N[장단점 비교]
        N --> O{결정 가능?}
        O -->|추가 정보 필요| F
        O -->|결정 가능| P[결정 기록]
    end

    subgraph Execute["4️⃣ 실행 (Execute)"]
        P --> Q{담당자?}
        Q -->|AI| R[🤖 코드 구현]
        Q -->|Human| S[👤 외부 작업]
        R --> T[결과 확인]
        S --> T
    end

    subgraph Verify["5️⃣ 검증 (Verify)"]
        T --> U{테스트 필요?}
        U -->|Yes| V[QA 수행]
        V --> W{통과?}
        W -->|No| R
        W -->|Yes| X[검증 완료]
        U -->|No| X
    end

    subgraph Document["6️⃣ 문서화 (Document)"]
        X --> Y[_docs/ 업데이트]
        Y --> Z[Report 작성]
        Z --> AA[README 정리]
    end

    subgraph Archive["7️⃣ 아카이브 (Archive)"]
        AA --> AB[archived/ 이동]
        AB --> AC[완료 처리]
    end

    Initiate --> Explore
    Explore --> Discuss
    Discuss --> Execute
    Execute --> Verify
    Verify --> Document
    Document --> Archive
```

---

## 디렉토리 구조

```
.claude/initiatives/
├── README.md                      # 이 파일 (워크플로우 가이드)
├── active/                        # 진행 중인 initiative
│   └── {topic-slug}/
│       ├── main.md                # 중심 문서 (문제 정의, 목표, 결정 사항)
│       ├── state.json             # 상태 추적
│       ├── subtopics/             # 세부 주제별 문서 (신규)
│       │   ├── 01-{subtopic}.md
│       │   └── 02-{subtopic}.md
│       ├── research/              # 리서치 결과물
│       │   ├── internal/          # 코드 분석 결과
│       │   ├── external/          # 외부 자료 정리
│       │   ├── study/             # 학습 노트
│       │   └── experiments/       # 실험 기록 (A/B 테스트, 프롬프트 테스트)
│       ├── meetings/              # 미팅 기록 (신규)
│       │   └── YYYY-MM-DD-{title}.md
│       ├── reports/               # 외부 공유용 문서 (신규)
│       │   └── {report-name}.md
│       ├── verification/          # 검증 결과 (신규)
│       │   └── qa-checklist.md
│       └── checklists/            # 체크리스트
│           └── {checklist-name}.md
├── draft/                         # 향후 작업 계획 (아직 시작하지 않은 initiative)
│   └── {topic-slug}/
│       ├── README.md              # 목표, Three-Phase 계획, 재평가 기준
│       └── references/            # 참고 자료
├── deferred/                      # 차단/보류된 initiative
│   ├── index.json                # Deferred initiative 경량 인덱스
│   └── {topic-slug}/             # 개별 initiative 디렉토리 (active/에서 이동)
└── archived/                      # 완료된 initiative 아카이브
    └── {topic-slug}/
```

### Legacy 호환성

기존 initiative의 `drafts/` 폴더는 그대로 유지됩니다:

```
active/
├── payment-strategy/              # 기존 (drafts/ 사용)
│   ├── drafts/
│   │   └── 01-toss-payments.md
│   └── ...
└── new-feature/                   # 신규 (subtopics/ 사용)
    ├── subtopics/
    │   └── 01-architecture.md
    └── ...
```

### Optional Extension Directories

복잡한 initiative에서는 다음 디렉토리들을 **선택적으로** 추가할 수 있습니다:

```
active/{topic-slug}/
├── features/            # Feature backlog 관리 (5+ 독립 feature 파생 시)
│   ├── index.json       # RICE/MoSCoW 기반 feature catalog
│   ├── backlog/         # 미완료 feature 스펙
│   │   └── feat-xxx-{name}.md
│   ├── completed/       # 완료된 feature 스펙
│   │   └── feat-xxx-{name}.md
│   └── rejected/        # 거부된 feature (보관용)
│
├── lib/                 # 프로토타입 코드 (검증 전 실험적 코드)
│   ├── README.md        # lib/ 컴포넌트 목록 및 문서
│   ├── {component}.ts
│   └── test-{component}.ts
│
└── design/              # UI/UX 스펙 (agent 협업 시)
    ├── visual-system.md
    └── ux-guidelines.md
```

#### 언제 사용하는가?

| 디렉토리 | 사용 조건 | 목적 | 예시 |
|---------|---------|------|------|
| **features/** | 5+ 독립적 feature 파생 시 | Product backlog 관리, 우선순위화 | reading-simulation-skill (9 features) |
| **lib/** | 프로토타입 코드 필요 시 | 검증 전 실험, 즉시 테스트 | quality-metrics.ts, question-classifier.ts |
| **design/** | 여러 agent 협업 시 | UI/UX 스펙 분리, 경계 명확화 | visual-system.md (design-system-expert), ux-guidelines.md (ux-expert) |

**주의사항:**
- 모든 initiative에 필수는 아님
- 복잡도가 높거나 장기 initiative에서만 사용
- 단순한 initiative는 subtopics/만으로 충분

**예시: reading-simulation-skill initiative**
- features/index.json: 9개 feature를 RICE 점수로 우선순위화
- lib/: CLI Renderer, Quality Metrics 등 프로토타입 검증
- design/: visual-system.md, ux-guidelines.md agent별 분리

### Draft vs Deferred vs Active

| Directory | Purpose | When to Use | Example |
|-----------|---------|-------------|---------|
| **draft/** | 향후 작업 계획 | 큰 작업 시작 전 상세 계획 필요 시 | Admin Prompt Playground - Three-Phase 계획 수립 |
| **deferred/** | 차단/보류된 작업 | Human action 대기, 외부 의존성 차단 | Payment Strategy - 토스 계정 설정 대기 |
| **active/** | 진행 중인 작업 | 실제 구현 진행 중 | Tarot Holistic Improvement |

#### 의사결정 트리

```
새 아이디어 발생
    ↓
바로 시작 가능?
    ├─ Yes → active/
    └─ No
        ↓
    차단 요인이 있는가?
        ├─ Yes (Human action 대기, 외부 의존성)
        │   → deferred/ (index.json 업데이트)
        └─ No (단순히 우선순위 낮음, 계획 필요)
            → draft/ (Three-Phase 계획 작성)
```

**draft/ 특징**:
- Three-Phase 계획 (Phase 1/2/3 with hours)
- "When to Resume?" 섹션 필수 (재평가 조건)
- Cost-Benefit Analysis 권장
- references/ 디렉토리로 연구 자료 참조

**deferred/ 특징**:
- index.json에 경량 요약 (빠른 상태 파악)
- blockedBy, blockedReason 명시
- resumable 여부 표시

---

## 명령어 (Slash Commands)

### 🧑‍💻 유저용 명령어

| 명령어 | 설명 | 용도 |
|--------|------|------|
| `/initiative:start <slug>` | 새 initiative 시작 | 주제 생성 |
| `/initiative:status [slug]` | 상태 확인 | 진행 상황 파악 |
| `/initiative:complete <slug>` | 완료 | 모든 작업 완료 후 아카이브 |

**별칭 (호환성):**

| 별칭 | 실제 명령어 |
|------|------------|
| `/discussion:start` | `/initiative:start` |
| `/discussion:status` | `/initiative:status` |
| `/discussion:complete` | `/initiative:complete` |

### 🤖 Agent 내부용 명령어

| 명령어 | 설명 | 자동 실행 시점 |
|--------|------|---------------|
| `/initiative:research <slug> <type>` | 리서치 기록 | 정보 수집 필요 시 |
| `/initiative:decide <slug> <id> <decision>` | 결정 기록 | 결론 도출 시 |
| `/initiative:meeting <slug>` | 미팅 기록 | 외부 소통 후 |
| `/initiative:verify <slug> <id>` | 검증 기록 | QA 완료 시 |

### 📂 부분 실행

```bash
# 일부 결정만 먼저 개발로 넘길 때
/initiative:execute <slug> --partial --subtopics=01,02
```

---

## 상세 워크플로우

### 1️⃣ 시작 (Initiate)

```bash
/initiative:start auth-improvement
```

**생성 구조:**
```
.claude/initiatives/active/auth-improvement/
├── main.md           # 문제 정의, 목표, 범위
├── state.json        # 상태 추적
├── subtopics/        # 세부 주제 문서
├── research/
│   ├── internal/
│   ├── external/
│   ├── study/
│   └── experiments/  # 실험 기록
├── meetings/         # 미팅 기록
├── reports/          # 외부 공유용
└── verification/     # 검증 결과
```

### 2️⃣ 탐색 (Explore)

Subtopic을 도출하고 필요한 리서치를 수행합니다.

#### ⚠️ CRITICAL: Internal Research 자동 기록 규칙

**코드 분석을 수행할 때마다 `research/internal/`에 기록해야 합니다.**

| 상황 | 행동 |
|------|------|
| Glob으로 파일 검색 | 검색 결과와 패턴 기록 |
| Read로 코드 분석 | 발견 사항 즉시 기록 |
| 문제점/패턴 발견 | 근거와 함께 문서화 |
| subtopic 문서 작성 전 | 먼저 internal research 작성 |

**기록하지 않으면:**
- 나중에 동일한 분석 반복
- 다른 세션에서 컨텍스트 손실
- Initiative 완료 시 근거 부족

#### 리서치 유형

| 유형 | 설명 | 언제 사용 | 결과물 위치 |
|------|------|----------|-------------|
| **Internal** | 코드베이스 분석 | 현재 구현 파악, 영향 범위 분석 | `research/internal/` |
| **External** | 외부 자료 조사 | 모범 사례, 라이브러리 비교 | `research/external/` |
| **Study** | 학습 및 정리 | 새로운 기술, 개념 이해 | `research/study/` |
| **Experiments** | 실험 기록 | A/B 테스트, 프롬프트 최적화 | `research/experiments/` |

### 3️⃣ 논의 (Discuss)

각 Subtopic에 대해 옵션을 분석하고 결정합니다.

**옵션 분석 템플릿 (`subtopics/`에 작성):**
```markdown
## 옵션 분석

| 옵션 | 설명 | 장점 | 단점 |
|------|------|------|------|
| A | ... | ... | ... |
| B | ... | ... | ... |

## 추천
Option A 추천. 이유: ...

## 결정
{결정 시 기록}
```

### 4️⃣ 실행 (Execute)

결정된 사항을 구현합니다.

#### Owner 구분

| Owner | 설명 | 예시 |
|-------|------|------|
| 🤖 **AI** | Agent가 직접 수행 | 코드 작성, 파일 생성 |
| 👤 **Human** | 사용자가 직접 수행 | 외부 계정 설정, 결제, 심사 |

**state.json 예시:**
```json
{
  "subtopics": [
    {
      "id": 7,
      "title": "MVP 코드 구현",
      "owner": "ai",
      "status": "done"
    },
    {
      "id": 8,
      "title": "토스 계정 설정",
      "owner": "human",
      "category": "human-action",
      "status": "pending"
    }
  ]
}
```

### 5️⃣ 검증 (Verify)

구현 결과를 검증합니다.

#### 검증 유형

| 유형 | 설명 | 담당 |
|------|------|------|
| **Auto Test** | 자동화 테스트 | 🤖 AI |
| **Manual QA** | 수동 시나리오 테스트 | 👤 Human |
| **Review** | 코드/문서 리뷰 | Both |

**검증 결과 기록:** `verification/qa-checklist.md`

```markdown
# QA Checklist

## 테스트 시나리오

- [x] 정상 결제 플로우
- [ ] 결제 취소 플로우
- [ ] 오류 처리

## 결과

| 시나리오 | 결과 | 날짜 | 비고 |
|----------|------|------|------|
| 정상 결제 | ✅ | 2026-01-23 | |
```

### 6️⃣ 문서화 (Document)

완료된 작업을 문서화합니다.

| 문서 유형 | 위치 | 용도 |
|----------|------|------|
| **Technical Docs** | `_docs/` | 개발자용 문서 |
| **Reports** | `reports/` | 외부 공유용 (경영진, 투자자) |
| **README** | 프로젝트 루트 | 일반 사용자 안내 |

### 7️⃣ 아카이브 (Archive) 또는 Deferred

완료된 initiative는 `archived/`로, 차단된 initiative는 `deferred/`로 이동됩니다.

```bash
# 완료 시
/initiative:complete auth-improvement

# Deferred 시 (Human 작업 대기, 의존성 차단 등)
mv .claude/initiatives/active/{topic-slug} .claude/initiatives/deferred/{topic-slug}
```

#### Deferred 워크플로우

Initiative가 Human action 대기, 외부 의존성 차단 등으로 진행 불가할 때 `deferred/`로 이동합니다.

**이동 시 필수 작업: `deferred/index.json` 갱신**

`deferred/index.json`은 Agent가 재개 가능 여부를 빠르게 판단하기 위한 경량 인덱스입니다.

```typescript
interface DeferredIndex {
  updatedAt: string
  description: string
  initiatives: DeferredEntry[]
}

interface DeferredEntry {
  topic: string           // initiative slug
  title: string           // 표시용 제목
  status: string          // 마지막 상태
  phase: string           // 마지막 phase
  blockedBy: string | null // 다른 initiative에 의존 시
  blockedReason: string   // 왜 deferred인지 한 줄 요약
  owner: string           // "ai" | "human" | "ai+human"
  nextAction: string | null // 재개 시 다음 행동
  resumable: boolean      // AI가 지금 재개 가능한지
  progress: string        // 예: "7/10 done"
}
```

**`resumable` 판단 기준:**
- AI owner subtopic 중 진행 가능한 것이 있으면 `true`
- Human action만 남았거나 외부 의존성에 차단되면 `false`

**Deferred → Active 복귀:**
차단 요인이 해소되면 `deferred/`에서 `active/`로 다시 이동하고 `index.json`에서 해당 항목을 제거합니다.

---

## state.json 스키마

```typescript
interface InitiativeState {
  topic: string                    // initiative 식별자
  title: string                    // 표시용 제목
  status: InitiativeStatus
  phase: InitiativePhase
  createdAt: string
  updatedAt: string
  subtopics: Subtopic[]
  participants: ('human' | 'claude')[]
  relatedPrd: string | string[]
  
  // 신규 필드
  meetings?: Meeting[]
  reports?: Report[]
}

type InitiativeStatus = 
  | 'draft'           // 초안
  | 'exploring'       // 탐색 중
  | 'discussing'      // 논의 중
  | 'implementation'  // AI/Human 구현 중
  | 'verification'    // 검증 중
  | 'documenting'     // 문서화 중
  | 'completed'       // 완료

type InitiativePhase = 
  | 'initiate'
  | 'explore'
  | 'discuss'
  | 'execute'
  | 'verify'
  | 'document'
  | 'archive'

interface Subtopic {
  id: number | string
  slug: string
  title: string
  status: SubtopicStatus
  category: SubtopicCategory
  priority: 'critical' | 'high' | 'medium' | 'low' | 'draft'

  // 신규 필드
  owner: 'ai' | 'human'           // 담당자
  description?: string            // human-action용 설명
  dependencies?: (number | string)[]
  canStart?: boolean              // 의존성 체크 결과 (의존하는 subtopic이 모두 done이면 true)
  humanInteraction?: HumanInteraction  // 사람 개입 필요 여부 및 상세

  decision?: string | null
  research?: {
    internal: boolean
    external: boolean
    study: boolean
  }
  verification?: {
    type: 'auto' | 'manual' | 'review'
    criteria?: string
    result?: 'pass' | 'fail' | 'pending'
  }
}

interface HumanInteraction {
  required: boolean                          // 사람 개입 필요 여부
  type?: 'decision' | 'review' | 'action' | 'approval' | 'input'
  trigger?: 'before' | 'during' | 'after'    // 언제 개입이 필요한가
  description?: string                       // 무엇을 해야 하는가
  blocking?: boolean                         // true면 완료되어야 다음 진행 가능
}

type SubtopicStatus = 
  | 'pending'         // 대기
  | 'draft'           // 초안
  | 'exploring'       // 리서치 중
  | 'validated'       // 검증 완료
  | 'discussing'      // 논의 중
  | 'decided'         // 결정됨
  | 'in-progress'     // 구현 중
  | 'done'            // 완료
  | 'deferred'        // 연기

type SubtopicCategory =
  | 'research'        // 리서치
  | 'architecture'    // 아키텍처 결정
  | 'implementation'  // AI 구현
  | 'human-action'    // 사용자 작업
  | 'verification'    // 검증
  | 'experience'      // UX/UI
  | 'tooling'         // 도구/환경
  | 'draft'           // Draft (별도 Initiative에서 구현 예정)

interface Meeting {
  date: string
  title: string
  file: string
  participants?: string[]
}

interface Report {
  date: string
  title: string
  file: string
  audience?: string              // "경영진", "투자자" 등
}
```

### Subtopic 상태 흐름

```
pending → draft → exploring → validated → discussing → decided
                                                     ↓
                                              in-progress → done
                                                     ↓
                                                  deferred
```

---

## Subtopic Priority 가이드

### Priority 분류 기준

| Priority | 의미 | 사용 시점 | 완료 요구사항 |
|----------|------|----------|--------------|
| **P0 (Critical)** | 시스템 장애 수준의 버그, 보안 취약점 | 운영 중단, 데이터 손실 위험 | 즉시 완전 구현 |
| **P1 (High)** | 사용자 경험에 직접적 영향, 운영 효율성 개선 | UX 개선, 핵심 기능 안정화 | 완전 구현 |
| **P2 (Medium)** | 코드 품질 개선, 유지보수성 향상 | 리팩토링, 기술 부채 해소 | 완전 구현 |
| **P3 (Low)** | 선택적 개선, Nice-to-have | 부가 기능, 최적화 | 시간 여유 시 구현 |
| **Draft** | 기초 자료, 향후 작업 가이드 | 복잡한 작업, 별도 Initiative 필요 | **문서만 작성** |

### Draft Priority 패턴

**Draft Subtopic**은 **완전한 구현은 별도 Initiative에서 진행**하되, 현재 Initiative에서 **기초 자료를 작성**하는 패턴입니다.

#### 언제 사용하는가?

| 상황 | 설명 | 예시 |
|------|------|------|
| **복잡도 초과** | 현재 Initiative 범위를 벗어나는 작업 | E2E 테스트 구현 (환경 설정, CI/CD 통합 필요) |
| **의존성 차단** | 다른 작업 완료 후 진행 가능 | Toast 시스템 (디자인 시스템 완성 후) |
| **리서치 필요** | 추가 조사 및 검증 필요 | 새로운 라이브러리 도입 검토 |
| **기획 단계** | 요구사항 명확화 필요 | 사용자 피드백 수집 후 결정 |

#### Draft 문서에 포함할 내용

```markdown
# Subtopic XX: {제목}

**Status**: Draft
**Owner**: AI / Human
**Priority**: Draft
**Reason**: 별도 Initiative에서 진행 예정 (복잡도/의존성/리서치 필요 등)

## 목표

{이 작업을 통해 달성하고자 하는 최종 목표}

## 배경

{왜 이 작업이 필요한가?}

## 제안 사항

### 1. {첫 번째 제안}

**설명:** ...
**장점:** ...
**단점:** ...
**필요 작업:** ...

### 2. {두 번째 제안}

...

## 구현 시나리오 (Draft)

{실제 구현 시 고려해야 할 시나리오}

### 시나리오 1: {시나리오 제목}

**Given:** 초기 상태
**When:** 액션
**Then:** 기대 결과

## 체크리스트 (구현 시)

- [ ] {작업 1}
- [ ] {작업 2}
- [ ] {작업 3}

## 참고 자료

- [문서 링크]
- [관련 이슈]

## 다음 단계

{별도 Initiative 생성 시 고려할 사항}
```

#### Draft 사용 예시

**예시 1: E2E 테스트 시나리오 (reading-v2-quality-improvements)**

```markdown
# Subtopic 07: E2E Test Scenarios

**Status**: Draft
**Priority**: Draft
**Reason**: E2E 테스트는 별도 Initiative에서 Playwright 환경 설정, CI/CD 통합과 함께 진행

## 목표

Reading V2 전체 플로우의 E2E 자동화 테스트 구축

## 제안 테스트 시나리오

### 1. 전체 Reading 플로우 정상 진행

**Given:** 인증된 사용자
**When:** Reading 시작 → 카드 선택 → 해석 진행 → 완료
**Then:** 모든 데이터가 Firestore에 저장됨

### 2. Auto-Sync 재시도 검증

**Given:** 네트워크 불안정
**When:** Auto-Sync 실패 발생
**Then:** 3회 재시도 후 성공

## 체크리스트 (구현 시)

- [ ] Playwright 설정
- [ ] Firebase Auth 모킹
- [ ] Firestore 테스트 환경
- [ ] CI/CD 통합

## 다음 단계

별도 Initiative: "e2e-testing-setup"
```

**예시 2: Toast Notification 시스템**

```markdown
# Subtopic XX: Toast Notification System

**Status**: Draft
**Priority**: Draft
**Reason**: 디자인 시스템 완성 후 진행 (색상, 애니메이션 정의 필요)

## 목표

사용자에게 시스템 메시지를 일관되게 표시

## 제안 사항

### Option A: React Hot Toast

**장점:** 가볍고 커스터마이징 쉬움
**단점:** 추가 의존성

### Option B: shadcn/ui Toast

**장점:** 기존 디자인 시스템과 통합
**단점:** 설정 필요

## 사용 시나리오

- Auto-Sync 에러 알림
- 결제 성공/실패 알림
- 네트워크 연결 문제

## 다음 단계

별도 Initiative: "toast-notification-system"
```

#### Draft 장점

1. **명확한 범위 설정**: 현재 Initiative에서 "어디까지만" 하는지 명확
2. **시행착오 감소**: 향후 구현 시 참고할 가이드 제공
3. **요구사항 명확화**: 미리 시나리오를 작성하여 누락 방지
4. **우선순위 조정**: 지금 당장 필요 없는 작업을 분리

#### Draft 주의사항

- **Draft는 구현하지 않는다**: 문서만 작성
- **status는 `done`으로 마킹**: 문서 작성이 완료되면 done
- **별도 Initiative 링크**: 향후 작업을 위한 Initiative 생성 권장

---

## 미팅 기록

외부 소통 내용을 기록합니다.

**파일 위치:** `meetings/YYYY-MM-DD-{title}.md`

```markdown
# {미팅 제목}

> **날짜**: 2026-01-25
> **참석자**: [이름1], [이름2]
> **목적**: 토스페이먼츠 연동 킥오프

## 안건

1. API 키 발급 프로세스
2. 테스트 환경 설정
3. 심사 일정

## 논의 내용

### 1. API 키 발급
- ...

### 2. 테스트 환경
- ...

## 액션 아이템

| 담당 | 작업 | 기한 |
|------|------|------|
| @user | API 키 신청 | 01/26 |
| @toss | 테스트 계정 발급 | 01/27 |

## 다음 미팅

- 일정: 2026-02-01
- 목적: 연동 결과 리뷰
```

---

## 리포트 작성

외부 공유용 문서를 작성합니다.

**파일 위치:** `reports/{report-name}.md`

```markdown
# {리포트 제목}

> **작성일**: 2026-01-30
> **작성자**: Claude & Human
> **대상**: 경영진

## Executive Summary

{한 문단 요약}

## 배경

{왜 이 작업이 필요했는가?}

## 진행 상황

| 단계 | 상태 | 완료일 |
|------|------|--------|
| 설계 | ✅ | 01/22 |
| 구현 | ✅ | 01/23 |
| 검증 | ⏳ | - |

## 주요 결정

1. {결정 1}
2. {결정 2}

## 다음 단계

1. {다음 작업 1}
2. {다음 작업 2}

## 리스크 및 의존성

| 리스크 | 영향 | 대응 |
|--------|------|------|
| ... | ... | ... |
```

---

## TaskMaster 연동

Initiative에서 결정된 내용은 TaskMaster를 통해 태스크로 관리됩니다.

### PRD 생성 → 태스크 파싱

```bash
# Initiative에서 PRD 자동 생성
/initiative:complete auth-improvement

# 또는 부분 실행
/initiative:execute auth-improvement --phase=1

# TaskMaster로 태스크 생성 (자동 실행됨)
task-master parse-prd .taskmaster/docs/auth-improvement.prd.md --tag=auth
```

### 태그 규칙

| Initiative | TaskMaster Tag |
|------------|---------------|
| `auth-improvement` | `auth` |
| `payment-strategy` | `payment` |
| `reading-improvement-phase-1` | `reading-phase1` |

**주의:** 새 PRD는 반드시 새 태그로 파싱해야 합니다. (CLAUDE.md 참조)

---

## 템플릿

### 템플릿 파일 위치

```
.claude/initiatives/_templates/
├── subtopic.md           # 일반 Subtopic 템플릿
└── subtopic-draft.md     # Draft Subtopic 템플릿
```

**사용법:**
```bash
# 일반 Subtopic 생성 시
cp .claude/initiatives/_templates/subtopic.md \
   .claude/initiatives/active/{topic-slug}/subtopics/01-{subtopic-slug}.md

# Draft Subtopic 생성 시
cp .claude/initiatives/_templates/subtopic-draft.md \
   .claude/initiatives/active/{topic-slug}/subtopics/07-{subtopic-slug}.md
```

### main.md 템플릿

```markdown
# {주제}

> **상태**: {status}
> **시작일**: {date}
> **참여자**: Human, Claude

---

## 1. 배경 및 문제 정의

{왜 이 initiative가 필요한가?}

## 2. 목표

{무엇을 달성하고자 하는가?}

## 3. 범위

### In Scope
- ...

### Out of Scope
- ...

## 4. 세부 주제 (Subtopics)

| ID | 주제 | Owner | 카테고리 | 상태 |
|----|------|-------|----------|------|
| 1 | ... | 🤖 AI | ... | pending |
| 2 | ... | 👤 Human | human-action | pending |

## 5. 결정 사항

| Subtopic | 결정 | 날짜 |
|----------|------|------|
| ... | ... | ... |

## 6. 관련 PRD

- [ ] {prd-path}
```

### subtopic 템플릿

```markdown
# Subtopic {id}: {제목}

> **상태**: {status}
> **Owner**: 🤖 AI / 👤 Human
> **카테고리**: {category}
> **우선순위**: {priority}

---

## 목표

{이 subtopic에서 달성하고자 하는 것}

## 옵션 분석

| 옵션 | 설명 | 장점 | 단점 |
|------|------|------|------|
| A | ... | ... | ... |
| B | ... | ... | ... |

## 추천

{추천 옵션과 이유}

## 결정

{최종 결정 사항}

---

## 구현 노트 (Optional)

{구현 중 발견한 사항, 변경 사항}

## 검증 (Optional)

- [ ] 검증 항목 1
- [ ] 검증 항목 2
```

---

## 사용 예시

```bash
# 1. 새 initiative 시작
/initiative:start payment-integration

# 2. 상태 확인
/initiative:status payment-integration

# 3. 리서치 수행 (Agent 자동)
# - 내부 코드 분석
# - 외부 자료 조사

# 4. 결정 기록 (Agent 자동)
/initiative:decide payment-integration 01 "토스페이먼츠 사용"

# 5. 부분 실행 (일부만 먼저 개발)
/initiative:execute payment-integration --phase=1

# 6. 검증 완료 후
/initiative:verify payment-integration 08

# 7. 미팅 기록
/initiative:meeting payment-integration

# 8. initiative 완료 (모든 작업 완료 시)
/initiative:complete payment-integration
```

---

## Migration Guide

### 기존 Discussion → Initiative

기존 active discussion은 자동으로 호환됩니다:

1. `drafts/` 폴더는 그대로 유지
2. state.json의 기존 필드 호환
3. 명령어 별칭 지원 (`/discussion:*` → `/initiative:*`)

### 새 필드 추가 (선택적)

기존 initiative에 새 필드를 추가하려면:

```json
{
  "subtopics": [
    {
      "id": 1,
      "title": "기존 subtopic",
      "status": "done",
      "owner": "ai"           // 신규 추가
    },
    {
      "id": 2,
      "title": "사용자 작업",
      "status": "pending",
      "owner": "human",       // 신규 추가
      "category": "human-action"
    }
  ]
}
```

---

## Draft Initiatives

### 개요

**Draft**는 향후 진행할 작업의 계획을 미리 문서화하는 공간입니다. Active initiative로 시작하기 전에 규모, 복잡도, 재평가 조건을 정리합니다.

### Active/Deferred와의 차이

| 상태 | 의미 | 진행 상황 |
|------|------|----------|
| **active** | 현재 진행 중 | state.json으로 추적 |
| **deferred** | 시작했으나 차단됨 | 차단 요인 해소 대기 |
| **draft** | 아직 시작하지 않음 | 계획만 문서화 |

### Draft README.md 템플릿

```markdown
# {Initiative 이름}

> **Status**: Draft
> **Created**: {date}
> **Resume When**: {재평가 조건}

## 목표

{이 initiative를 통해 달성하고자 하는 것}

## 배경

{왜 이 작업이 필요한가?}

## Three-Phase 계획

### Phase 1: {phase-name}
- 목표: ...
- 예상 범위: ...

### Phase 2: {phase-name}
- 목표: ...
- 예상 범위: ...

### Phase 3: {phase-name}
- 목표: ...
- 예상 범위: ...

## 재평가 기준

- [ ] {조건 1} (예: "사용자 100+ 도달 시")
- [ ] {조건 2}

## 참고 자료

- [관련 문서 링크]
```

### Draft -> Active 전환

재평가 기준이 충족되면 `/initiative:start`로 active initiative로 전환합니다.

---

## Knowledge Migration

### 개요

Initiative 완료 시 research/ 폴더의 재활용 가능한 지식을 `.claude/knowledge/`로 이동합니다.

### 디렉토리 구조

```
.claude/knowledge/
├── README.md          # Knowledge 가이드
├── index.json         # 검색 인덱스
├── research/          # research/internal -> 여기로
├── references/        # research/external -> 여기로
└── studies/           # research/study -> 여기로
```

### Migration 프로세스

`/initiative:complete` 실행 시:

1. Initiative의 `research/` 폴더 자동 검토
2. 재활용 가능한 내용 식별
3. `knowledge/index.json` 검색 (중복 확인)
4. 없으면 새로 추가 / 있으면 기존 문서 업데이트
5. `index.json` 갱신

### index.json 엔트리 스키마

```typescript
interface KnowledgeEntry {
  id: string              // 고유 ID
  title: string           // 제목
  path: string            // 파일 경로
  tags: string[]          // 검색 태그
  sourceInitiative: string // 원본 Initiative slug
  createdAt: string
  updatedAt: string
  summary: string         // 한 줄 요약
}
```

---

## Retrospective System

### 개요

Initiative 완료 시 Triple Retrospective를 수행하여 지속적 개선을 추구합니다.

### Triple Retrospective

#### 1. Subject Retrospective (프로젝트 회고)

- 주요 결정 사항과 근거
- 대안으로 고려된 옵션
- 놓친 더 간단한 솔루션
- 향후 개선을 위한 제안

#### 2. Agent Retrospective (Agent 회고)

- AI 의사결정 품질 평가
- 토큰 사용 최적화 여부
- 프로세스 효율성
- 개선 가능한 워크플로우

#### 3. Collaboration Retrospective (협업 회고)

- User 패턴 학습 (선호 방식, 의사결정 스타일)
- 커뮤니케이션 개선점
- 효과적이었던 협업 패턴

### Retrospective 프로세스

`/initiative:complete` 실행 시:

1. `retrospective.md` 자동 생성 (archived initiative 폴더 내)
2. Triple Retrospective 수행
3. Gap/개선점 도출 -> 새 subtopics 또는 draft initiative 제안
4. Knowledge migration 수행

### Retrospective 템플릿

```markdown
# Retrospective: {Initiative 이름}

> **완료일**: {date}
> **기간**: {시작일} ~ {완료일}

## 1. Subject Retrospective

### 잘된 점
- ...

### 개선할 점
- ...

### 주요 결정 및 근거
| 결정 | 근거 | 대안 |
|------|------|------|
| ... | ... | ... |

## 2. Agent Retrospective

### 의사결정 품질
- ...

### 프로세스 효율성
- ...

### 개선 제안
- ...

## 3. Collaboration Retrospective

### 효과적이었던 패턴
- ...

### 개선할 커뮤니케이션
- ...

## Action Items

- [ ] {후속 조치 1}
- [ ] {후속 조치 2}
```

---

## 관련 파일

| 파일/디렉토리 | 역할 |
|---------------|------|
| `.claude/initiatives/README.md` | 이 파일 (워크플로우 가이드) |
| `.claude/initiatives/active/` | 진행 중인 initiative |
| `.claude/initiatives/deferred/` | 차단/보류된 initiative |
| `.claude/initiatives/deferred/index.json` | Deferred initiative 경량 인덱스 (Agent 재개 판단용) |
| `.claude/initiatives/draft/` | 향후 작업 계획 (아직 시작하지 않은 initiative) |
| `.claude/initiatives/archived/` | 완료된 initiative 아카이브 |
| `.claude/knowledge/` | 재활용 가능한 지식 축적 |
| `.claude/knowledge/index.json` | Knowledge 검색 인덱스 |
| `.taskmaster/docs/` | PRD 파일 저장소 |

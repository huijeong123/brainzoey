# Zenga System Guide for Claude

> **Version**: 1.0.0
> **Last Updated**: 2026-02-03
> **Purpose**: Claude가 Zenga 시스템을 이해하고 효과적으로 활용하기 위한 진입점

---

## 🎯 What is this?

**Zenga**는 타로 리딩 서비스입니다. AI와 사람이 함께 서비스를 구축하고 개선합니다.

### 핵심 개념

```
┌─────────────────────────────────────────────────┐
│         Application Layer (Workflow)             │
│              initiatives/                        │
│         아이디어 → 구현 전체 흐름                  │
├─────────────────────────────────────────────────┤
│         Foundation Layer                         │
│  agents/ │ knowledge/ │ commands/ │ skills/     │
│  전문가    │  지식      │  명령어    │  스킬       │
└─────────────────────────────────────────────────┘
```

### 이 시스템의 목적

1. **Initiative Workflow**: 체계적인 작업 관리 (아이디어 → 구현 → 검증)
2. **Specialized Agents**: 5개 전문 에이전트 협업
3. **Knowledge Accumulation**: 재활용 가능한 지식 축적
4. **TaskMaster Integration**: PRD 기반 작업 관리

---

## 🧭 How to Navigate

### 상황별 로딩 가이드

```
┌─ 새 세션 시작
│  ├── initiatives/README.md         (필수: 워크플로우 이해)
│  └── CLAUDE.md                     (필수: 시스템 개요)
│
┌─ Initiative 작업
│  ├── initiatives/active/{name}/    (진행 중인 작업)
│  ├── initiatives/active/{name}/state.json  (상태 확인)
│  └── agents/{name}.md              (전담 agent 확인)
│
┌─ 아키텍처/설계 결정
│  ├── agents/architect-advisor.md   (설계 가이드)
│  └── knowledge/research/           (관련 리서치)
│
┌─ 타로 도메인 작업
│  ├── agents/content-strategist.md  (콘텐츠 전략)
│  └── knowledge/studies/            (타로 학습)
│
└─ 제품 전략
   ├── agents/product-strategist.md  (제품 전략)
   └── PRD → TaskMaster flow
```

### 우선순위 계층

1. **항상 참조**: `initiatives/README.md` (워크플로우)
2. **상황별 참조**: 작업에 따라 필요한 문서

---

## 📚 Core Principles

### 1. README First

각 디렉토리의 README.md를 먼저 읽으세요.
- **initiatives/README.md**: Initiative 워크플로우
- **knowledge/README.md**: Knowledge 활용법
- **agents/_guides/**: Agent 가이드

### 2. SSOT 지향

정보 중복을 최소화합니다.
- **원칙**: 가능한 한 정보는 한 곳에만 저장
- **참조 우선**: 경로나 링크로 참조

### 3. Update Protocols

각 레이어는 명확한 업데이트 규칙을 따릅니다.

#### initiatives/ (진행 중)
- ✅ `/initiative` command를 통한 관리
- ✅ state.json으로 진행 상황 추적
- ✅ 완료 시 archived/로 이동

#### knowledge/ (Initiative 완료 시 자동 업데이트)
- ✅ Initiative의 research/ 폴더에서 자동 추출
- ✅ 재활용 가능한 내용만 추가
- ✅ index.json 검색으로 중복 확인 후 추가/업데이트

#### agents/ (수동 관리, 사례 축적)
- ✅ 작업 패턴 발견 시 업데이트
- ✅ _meta/에 메타 정보 기록

---

## 👥 Specialized Agents

Zenga는 5개 전문 agent가 협업합니다:

| Agent | Role | 사용 시점 | 위치 |
|-------|------|----------|------|
| **architect-advisor** | 시스템 설계, 아키텍처 결정 | 구조 변경, 기술 스택 선택 | [agents/architect-advisor.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/agents/architect-advisor.md) |
| **design-system-expert** | UI/UX 디자인 시스템 | 컴포넌트 설계, 스타일 가이드 | [agents/design-system-expert.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/agents/design-system-expert.md) |
| **ux-expert** | 사용자 경험 설계 | Journey 개선, Interaction 설계 | [agents/ux-expert.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/agents/ux-expert.md) |
| **content-strategist** | 콘텐츠 전략, SEO | 타로 콘텐츠 기획, SEO 최적화 | [agents/content-strategist.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/agents/content-strategist.md) |
| **product-strategist** | 제품 전략, 비즈니스 | Feature 우선순위, ROI 분석 | [agents/product-strategist.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/agents/product-strategist.md) |

**사용 방법**:
- state.json의 `assignedAgents` 필드로 할당
- 각 agent는 독립적으로 작업, 협업 시 상호 참조

---

## 🔧 TaskMaster Integration

Zenga는 PRD 기반 TaskMaster 시스템을 사용합니다.

### PRD → TaskMaster Flow

```
PRD 작성 (Notion/Linear)
    ↓
TaskMaster 생성 (`/tm:create`)
    ↓
Tag 지정 (tag rules 자동 적용)
    ↓
Initiative 연결
    ↓
Subtopic 실행
    ↓
완료 처리
```

### Tag Rules

- **기능 추가**: `feature`
- **버그 수정**: `bug`
- **리팩토링**: `refactor`
- **연구**: `research`

**자세한 내용**: [commands/tm/README.md](file:///Users/sonjunhyek/works/zenga/apps/web/.claude/commands/tm/README.md)

---

## 🔄 Information Flow

### Initiative 시작 → 완료

```
1. Initiative 시작 (`/initiative:start`)
   ├─> initiatives/active/{name}/ 생성
   ├─> state.json 초기화
   └─> main.md 작성

2. Initiative 진행 (Explore → Discuss → Execute → Verify)
   ├─> research/ 폴더에 리서치 축적
   ├─> subtopics/ 폴더에 작업물 생성
   └─> agents 협업

3. Initiative 완료 (`/initiative:complete`)
   ├─> research/ → knowledge/ 자동 이동 (재활용)
   └─> archived/로 이동
```

### Knowledge 자동 업데이트

```
Initiative 완료 시
  ↓
research/ 폴더 자동 검토
  ↓
재활용 가능한 내용 자동 식별
  ↓
index.json 검색 (중복 확인)
  ↓
없으면 새로 추가 / 있으면 기존 문서 업데이트
  ↓
index.json 자동 갱신
```

---

## 🧩 Initiative Extension Patterns

### 개요

복잡한 initiative에서는 표준 디렉토리 외에 **선택적 확장 디렉토리**를 사용할 수 있습니다.

### 확장 디렉토리

| 디렉토리 | 목적 | 사용 조건 |
|---------|------|----------|
| **features/** | Feature backlog 관리 | 5+ 독립 feature 파생 시 |
| **lib/** | 프로토타입 코드 | 검증 전 실험적 코드 |
| **design/** | UI/UX 스펙 | Agent 협업 시 경계 명확화 |

### features/ - Feature Backlog Management

#### 디렉토리 구조

```
features/
├── index.json       # Feature catalog (RICE/MoSCoW)
├── backlog/         # 미완료 feature 스펙
│   └── feat-xxx-{name}.md
├── completed/       # 완료된 feature 스펙
│   └── feat-xxx-{name}.md
└── rejected/        # 거부된 feature (보관용)
```

#### index.json 스키마

```typescript
interface FeatureIndex {
  version: string
  lastUpdated: string
  owner: string                    // agent 또는 "product-strategist"
  summary: {
    total: number
    backlog: number
    completed: number
    rejected: number
  }
  priorityDistribution: {
    P0: string[]                   // feature IDs
    P1: string[]
    P2: string[]
    P3: string[]
  }
  moscow: {
    must: string[]
    should: string[]
    could: string[]
    wont: string[]
  }
  features: Feature[]
  roadmap: {
    shortTerm: { period: string, features: string[], theme: string }
    midTerm: { period: string, features: string[], theme: string }
    longTerm: { period: string, features: string[], theme: string }
  }
  riceRanking: Array<{ rank: number, id: string, score: number }>
  assumptions: {
    mau: number
    dailyReadings?: number
    monthlyReadings?: number
    serviceMaturity: string
    notes: string
  }
}

interface Feature {
  id: string                       // feat-001, feat-002, ...
  name: string
  category: string                 // "intelligence", "ux", "infrastructure", "quality"
  status: "backlog" | "in-progress" | "completed" | "rejected"
  priority: "P0" | "P1" | "P2" | "P3"
  moscow: "must" | "should" | "could" | "wont"
  rice: {
    reach: number                  // 영향받는 사용자 수
    impact: number                 // 1-3 (Low/Medium/High)
    confidence: number             // 0.0-1.0
    effort: number                 // 개발 시간 (일)
    score: number                  // (Reach × Impact × Confidence) / Effort
  }
  dependencies?: string[]          // 다른 feature IDs
  blockers?: string[]              // 차단 요인
  file: string                     // 스펙 파일 경로
  completedAt?: string
  deliverables?: string[]          // 산출물 (lib/, design/ 파일)
}
```

#### 언제 사용하는가?

- Initiative에서 **5개 이상의 독립적인 feature**가 도출될 때
- Product backlog 우선순위화가 필요할 때
- RICE/MoSCoW 프레임워크로 객관적 결정이 필요할 때

#### 예시: reading-simulation-skill

```json
{
  "features": [
    {
      "id": "feat-008",
      "name": "Multi-dimensional Quality Metrics",
      "category": "quality",
      "status": "completed",
      "priority": "P0",
      "moscow": "must",
      "rice": {
        "reach": 15000,
        "impact": 3,
        "confidence": 0.8,
        "effort": 5,
        "score": 7200
      },
      "file": "completed/feat-008-multi-dimensional-quality-metrics.md"
    }
  ]
}
```

### lib/ - Prototype Code Repository

#### 디렉토리 구조

```
lib/
├── README.md                    # 컴포넌트 목록 및 문서
├── {component}.ts               # 프로토타입 구현
├── test-{component}.ts          # 테스트 스크립트
└── run-test.cjs                 # 테스트 실행기 (TypeScript 우회)
```

#### 사용 조건

1. **검증 전 실험적 코드**
   - AI 모델 출력 품질 측정
   - 새로운 알고리즘 프로토타입
   - 프롬프트 엔지니어링 실험

2. **즉시 테스트 가능**
   - root tsconfig와 독립적으로 실행
   - npx tsx 또는 node run-test.cjs로 즉시 검증

3. **검증 후 마이그레이션**
   - 검증 완료 시 `src/features/{feature}/` 또는 `src/lib/`로 이동
   - lib/은 임시 실험 공간

#### 예시: reading-simulation-skill

```
lib/
├── README.md
├── quality-metrics.ts           # feat-008 프로토타입
├── question-classifier.ts       # feat-002 프로토타입
├── cli-renderer.ts              # feat-009 프로토타입
├── test-cli-renderer.ts
└── run-test.cjs
```

**검증 결과**: 91.3% 정확도 → 검증 후 src/로 마이그레이션 예정

### design/ - UI/UX Specification

#### 디렉토리 구조

```
design/
├── visual-system.md             # design-system-expert 담당
└── ux-guidelines.md             # ux-expert 담당
```

#### 사용 조건

1. **여러 agent 협업 시**
   - design-system-expert: 색상, 타이포그래피, 컴포넌트 스타일
   - ux-expert: 사용자 플로우, 인터랙션, 인지 부하

2. **경계 명확화**
   - Agent별 책임 범위 분리
   - 병렬 작업 가능

#### 예시: reading-simulation-skill

- **visual-system.md**: ANSI 색상 코드, 타이포그래피 시스템, CLI 템플릿
- **ux-guidelines.md**: Progressive Disclosure (scan/explore/full), 인지 부하 설계

### 주의사항

1. **모든 initiative에 필수 아님**
   - 단순한 initiative는 subtopics/만으로 충분
   - 복잡도가 높거나 장기 initiative에서만 사용

2. **index.json은 SSOT**
   - Feature 상태는 index.json에서 관리
   - 파일 위치(backlog/completed/)는 자동 이동 대상

3. **lib/은 임시 공간**
   - 검증 후 src/로 마이그레이션
   - lib/에 production 코드 두지 않음

4. **design/은 agent 협업 시에만**
   - 단일 agent 작업 시 subtopics/에 통합 가능

---

## 📂 Directory Map

```
.claude/
├── CLAUDE.md                    # 👈 You are here
│
├── initiatives/                 # 💼 Workflow Layer
│   ├── README.md                # Initiative 가이드
│   ├── _templates/              # Subtopic 템플릿
│   ├── active/                  # 진행 중 (1개)
│   │   └── tarot-holistic-improvement/
│   ├── draft/                   # 향후 작업 계획
│   ├── deferred/                # 차단/보류
│   │   └── index.json           # 경량 인덱스
│   └── archived/                # 완료 (21개)
│
├── agents/                      # 👥 Specialized Agents
│   ├── architect-advisor.md
│   ├── design-system-expert.md
│   ├── ux-expert.md
│   ├── content-strategist.md
│   ├── product-strategist.md
│   ├── _guides/                 # Agent 가이드
│   └── _meta/                   # Agent 메타 정보
│
├── knowledge/                   # 📚 Knowledge Accumulation
│   ├── README.md                # Knowledge 가이드
│   ├── research/                # 재활용 리서치
│   ├── references/              # 단위 지식
│   ├── studies/                 # 학습 자료
│   └── index.json               # 검색 인덱스
│
├── commands/                    # ⌨️ Command 정의
│   ├── git/
│   ├── initiative/
│   ├── tarot/
│   └── tm/                      # TaskMaster (34+ subfolders)
│
├── skills/                      # 🛠️ Skill 정의
│
├── user/                        # 👤 User Profile
│   └── sonjunhyek/
│
└── settings.json                # ⚙️ Configuration
```

---

## 🛠️ Available Commands

### Initiative Management

- `/initiative:start <slug>` - 새 Initiative 시작
- `/initiative:status [slug]` - 진행 상황 확인
- `/initiative:complete <slug>` - 완료 및 아카이브
- `/initiative:research <slug> <type>` - 리서치 기록
- `/initiative:decide <slug> <id> <decision>` - 결정 기록
- `/initiative:meeting <slug>` - 미팅 기록
- `/initiative:verify <slug> <id>` - 검증 기록

### TaskMaster

- `/tm:create` - 새 TaskMaster 생성
- `/tm:status` - TaskMaster 상태 확인
- `/tm:complete` - TaskMaster 완료

### Git

- `/git:auto-commit` - 주제별 자동 커밋

---

## 🚀 Quick Start

### 첫 번째 대화 시작 시

1. `initiatives/README.md` 읽기 (워크플로우 이해)
2. `initiatives/active/` 확인 (현재 작업 파악)
3. 관련 agent 문서 읽기

### Initiative 작업 시작 시

1. `initiatives/active/{name}/main.md` 읽기 (목표 이해)
2. `initiatives/active/{name}/state.json` 확인 (진행 상황)
3. `assignedAgents` 확인 (담당 agent)
4. 작업 시작

### 아키텍처/설계 작업 시작 시

1. `agents/architect-advisor.md` 읽기 (설계 가이드)
2. `knowledge/research/` 검색 (관련 리서치)
3. 설계 시작

---

## 🎴 Zenga-Specific Context

### Domain

- **Product**: 타로 리딩 서비스 (Tarot Reading)
- **Users**: 타로에 관심 있는 사용자, 초보자/중급자 대상
- **Core Features**:
  - Reading: AI 기반 타로 리딩
  - Arcana: 타로 카드 의미 학습
  - Collection: 타로 카드 수집
  - Luna: 달 주기 기반 운세

### Active Work

**Current Initiative**: `tarot-holistic-improvement`
- **Phase**: Exploring
- **Goal**: 전체 서비스 UX 개선
- **Subtopics**: 10개 (6개 validated, 4개 pending)
- **Assigned Agents**: architect-advisor, ux-expert, design-system-expert, content-strategist, product-strategist

### Tech Stack

- **Frontend**: Next.js, React, TypeScript
- **Styling**: TailwindCSS, shadcn/ui
- **AI**: Anthropic Claude (타로 리딩 생성)
- **Database**: (TBD)
- **CMS**: Notion (콘텐츠 관리)

---

## ⚠️ Important Notes

### Do's ✅

- 각 README를 먼저 읽기
- SSOT 지향
- Assigned agents 확인 후 작업
- Initiative 완료 시 knowledge로 자동 이동

### Don'ts ❌

- 정보 무분별하게 중복 저장
- Agent 역할 무시하고 독단적 결정
- 리서치 없이 구현
- Initiative 완료 후 정리 누락

---

## 📞 Need Help?

1. **워크플로우 질문**: `initiatives/README.md` 참조
2. **Agent 역할 확인**: `agents/{name}.md` 참조
3. **TaskMaster 사용법**: `commands/tm/README.md` 참조
4. **Knowledge 검색**: `knowledge/index.json` 검색

---

*Zenga grows with every Initiative. Let's build amazing tarot experiences together.*

# Subtopic 05: Reading Quality Agent

> **Category**: Design
> **Owner**: AI
> **Status**: In Progress
> **Assigned Agents**: content-strategist, ux-expert, architect-advisor
> **Created**: 2026-02-04

---

## Problem Statement

현재 타로 리딩 품질 개선은 수동적이고 주관적입니다:
- 개선점 발견이 우연에 의존
- 일관된 품질 기준 부재
- 패턴 분석이 체계적이지 않음
- 프롬프트 개선의 효과를 객관적으로 측정하기 어려움

## Goal

**자율적으로 타로 리딩 품질을 분석하고 개선하는 전문 Agent 설계**

### Core Capabilities

1. **Autonomous Simulation Loop**
   - N회 시뮬레이션 자동 실행
   - 다양한 질문 유형/페르소나 조합 테스트
   - 결과 자동 수집 및 분석

2. **Pattern Discovery**
   - 잘못된 패턴 식별 (예: 모호한 해석, 페르소나 일관성 결여)
   - 개선 패턴 발견 (예: 구체적 조언, 감정 공감)
   - 품질 편차 원인 분석

3. **Quality Criteria Establishment**
   - 다차원 품질 메트릭 정의
   - 페르소나별 기준선 확립
   - 사용자 만족도와 상관관계 분석

4. **Improvement Proposal**
   - 구체적인 프롬프트 개선안 생성
   - 예상 효과 시뮬레이션
   - 사용자에게 진행 여부 확인 요청

---

## Beyond Boundaries: Deep Context Intelligence

### 1. Context Enrichment Layer

**사용자 감정 상태 파악**
```
불안형: "이 관계가 끝날까요?" → 안정감 제공 필요
기대형: "새 일이 성공할까요?" → 동기부여 중심
절박형: "어떻게 해야 하나요?" → 구체적 조언 필요
```

**질문 유형 분류**
- 관계 (연애, 가족, 우정)
- 진로 (이직, 창업, 학업)
- 건강 (신체, 정신)
- 재정 (투자, 지출)
- 자아 성장

**사용자 타로 경험 레벨**
- 초보: 기본 설명 + 비유 필요
- 중급: 상징 깊이 설명 가능
- 고급: 카드 조합, 수비학 연결

**과거 리딩 히스토리**
- 반복 질문 감지 (집착 패턴)
- 이전 조언 이행 여부
- 선호 페르소나 학습

### 2. Persona Matching Intelligence

**질문 톤 기반 자동 추천**
```
"제발 알려주세요..." → 문채원 (따뜻한 공감)
"빨리 결정해야 해" → 강하율 (직설적 추진)
"객관적으로 어때요?" → 박도현 (논리적 분석)
"이런 느낌이 드는데..." → 윤시하 (시적 해석)
"별들이 뭐라 하나요?" → 이서윤 (신비로운 전달)
```

**페르소나별 만족도 학습**
- 사용자별 선호도 추적
- 질문 유형-페르소나 매칭 최적화
- A/B 테스트로 검증

**시간대/상황별 최적화**
- 새벽: 차분한 이서윤
- 출근 전: 에너지 넘치는 강하율
- 주말: 치유적인 문채원

### 3. Depth Control

**질문 깊이 감지**
```
표면적: "오늘 운세는?" → 가벼운 해석
심층적: "인생의 방향을 모르겠어요" → 깊이 있는 통찰
```

**적절한 해석 깊이 조절**
- 카드 상징 설명 레벨 조정
- 조언의 구체성 정도
- 추가 질문 제안 여부

**필요시 추가 질문 제안**
```
"더 구체적으로 알고 싶으신가요?"
"과거의 경험과 연결해볼까요?"
"다른 각도로 카드를 더 뽑아볼까요?"
```

### 4. Cultural & Psychological Patterns

**한국 문화권 특유 고민**
- 부모와의 관계 (효, 기대)
- 직장 내 위계 (상사, 동료)
- 결혼/출산 압박
- 학벌/스펙 콤플렉스
- 체면/눈치 문화

**연령/세대별 언어 스타일**
- 20대: 가벼운 톤, 이모티콘 활용
- 30대: 현실적 조언, 구체적 액션
- 40대+: 경험 존중, 성찰 중심

**심리학적 안전장치**
- 과도한 의존 감지 → 경고 메시지
- 위험 신호 (자해, 극단적 생각) → 전문가 추천
- 타로의 한계 명확히 안내

### 5. Multi-dimensional Quality Metrics

**1) 구체성 점수** (0-100)
- 모호한 표현 vs 구체적 조언
- 액션 아이템 유무
- 시간 프레임 제시 여부

**2) 페르소나 일관성 점수** (0-100)
- 캐릭터 말투 유지
- 대표 표현 사용 빈도
- 스타일 일탈 감지

**3) 액션 지향성 점수** (0-100)
- 실행 가능한 조언 비율
- "~하세요" 형태 권유
- 구체적 첫 단계 제시

**4) 공감도 점수** (0-100)
- 감정 인정 표현
- "~하셨군요", "~하시죠?" 사용
- 판단 없는 수용적 태도

**5) 통찰력 점수** (0-100)
- 질문 이면의 진짜 고민 파악
- 카드 조합의 독특한 해석
- 새로운 관점 제시

---

## Agent Architecture

### Component Breakdown

```
┌─────────────────────────────────────────────────┐
│          Reading Quality Agent                   │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌──────────────┐      ┌──────────────┐         │
│  │  Simulation  │─────>│   Pattern    │         │
│  │   Runner     │      │   Analyzer   │         │
│  └──────────────┘      └──────────────┘         │
│         │                      │                 │
│         │                      ↓                 │
│         │              ┌──────────────┐          │
│         │              │   Quality    │          │
│         └─────────────>│   Scorer     │          │
│                        └──────────────┘          │
│                               │                  │
│                               ↓                  │
│                        ┌──────────────┐          │
│                        │  Improvement │          │
│                        │  Recommender │          │
│                        └──────────────┘          │
│                               │                  │
│                               ↓                  │
│                        ┌──────────────┐          │
│                        │   Human      │          │
│                        │   Approval   │          │
│                        └──────────────┘          │
└─────────────────────────────────────────────────┘
```

### Workflow

1. **Setup Phase**
   - 테스트 케이스 정의 (질문 유형, 페르소나, 스프레드)
   - 시뮬레이션 횟수 설정 (N회)
   - 품질 메트릭 기준선 설정

2. **Simulation Phase**
   - N회 시뮬레이션 자동 실행
   - 결과 수집 (.claude/simulations/)
   - 메타데이터 기록 (토큰 사용량, 레이턴시 등)

3. **Analysis Phase**
   - 패턴 추출 (정규표현식, 키워드 빈도)
   - 품질 점수 계산 (5개 차원)
   - 이상치 탐지 (페르소나 일탈, 품질 저하)

4. **Recommendation Phase**
   - 구체적 개선안 생성
     - 프롬프트 수정 제안
     - 페르소나 설정 조정
     - 컨텍스트 추가 제안
   - Before/After 시뮬레이션
   - 예상 개선 효과 추정

5. **Approval Phase**
   - 사용자에게 보고
   - 개선안 선택지 제시
   - 진행 여부 확인
   - 승인 시 자동 적용

---

## Research Requirements

### Internal Research

1. **현재 프롬프트 분석**
   - [x] `prompt.service.ts` 구조 파악
   - [ ] 각 프롬프트의 역할 정의
   - [ ] 취약점 식별

2. **기존 시뮬레이션 결과**
   - [x] `.claude/simulations/` 데이터 수집
   - [ ] 첫 시뮬레이션 결과 품질 평가
   - [ ] 개선 우선순위 도출

3. **페르소나 특성 심화**
   - [x] `personas.ts` 5개 페르소나 이해
   - [ ] 각 페르소나의 강점/약점
   - [ ] 질문 유형별 최적 페르소나 매핑

### External Research

1. **타로 사용자 페인포인트**
   - [x] 온라인 타로 앱 리뷰 분석 (플레이스토어, 앱스토어) → `research/external/01-app-review-analysis.md`
   - [x] 타로 커뮤니티 고민 분석 (네이버 카페, 디시인사이드) → `research/external/02-community-painpoints.md`
   - [x] 경쟁사 AI 타로 품질 벤치마크 → `research/external/04-integrated-insights.md`

2. **타로 상담 베스트 프랙티스**
   - [x] 전문 타로 상담사 세션 분석 → `research/external/03-expert-best-practices.md`
   - [x] 높은 평가 받은 리딩의 공통점 → `research/external/03-expert-best-practices.md`
   - [x] 피해야 할 표현/패턴 → `research/external/03-expert-best-practices.md`

3. **AI 해석의 심리적 효과**
   - [x] 사용자 신뢰도 형성 요인 → `research/external/04-integrated-insights.md`
   - [x] 과의존 방지 메커니즘 → `research/external/04-integrated-insights.md`
   - [x] 윤리적 가이드라인 → `research/external/05-prompt-improvement-suggestions.md`

---

## Decisions Required

| Decision Point | Options | Recommendation |
|----------------|---------|----------------|
| 시뮬레이션 횟수 | 10 / 50 / 100회 | **50회** (패턴 발견 충분, 비용 합리) |
| 품질 메트릭 가중치 | 균등 / 차등 | **차등** (공감도 30%, 통찰력 25%, 나머지 각 15%) |
| 자동 적용 여부 | 전체 자동 / 승인 후 | **승인 후** (안전성 우선) |
| 테스트 케이스 범위 | 전체 조합 / 샘플링 | **샘플링** (주요 시나리오 우선) |
| Agent 실행 주기 | 수동 / 일일 / 주간 | **수동** (초기), **주간** (안정화 후) |

---

## Implementation Tasks

### Phase 1: Agent Core (Week 1)

- [ ] Agent 스킬 파일 생성 (`.claude/skills/tarot-quality-agent.md`)
- [ ] Simulation Runner 구현
- [ ] Pattern Analyzer 기본 로직
- [ ] Quality Scorer 5개 메트릭

### Phase 2: Intelligence Layer (Week 2)

- [ ] Context Enrichment 구현
  - [ ] 감정 상태 분류기
  - [ ] 질문 유형 분류기
  - [ ] 경험 레벨 추정
- [ ] Persona Matching 로직
- [ ] Depth Control 메커니즘

### Phase 3: External Research (Week 2-3) ✅

- [x] 타로 앱 리뷰 100개 분석 → `research/external/01-app-review-analysis.md`
- [x] 타로 커뮤니티 고민 글 50개 분석 → `research/external/02-community-painpoints.md`
- [x] 전문 상담사 세션 3개 분석 → `research/external/03-expert-best-practices.md`
- [x] 리서치 결과를 `research/` 폴더에 정리 → `research/external/04-integrated-insights.md`

### Phase 4: Recommendation Engine (Week 3)

- [ ] Improvement Recommender 구현
- [ ] Before/After 시뮬레이션
- [ ] Human Approval UI (interactive prompts)
- [ ] 자동 적용 메커니즘

### Phase 5: Validation (Week 4)

- [ ] 50회 시뮬레이션 실행
- [ ] 품질 점수 분포 분석
- [ ] 개선안 3개 생성 및 검증
- [ ] 최종 리포트 작성

---

## Success Criteria

1. **Autonomous Operation**
   - ✅ N회 시뮬레이션 무인 실행 가능
   - ✅ 결과 자동 분석 및 저장

2. **Pattern Discovery**
   - ✅ 최소 3가지 이상의 잘못된 패턴 발견
   - ✅ 최소 5가지 이상의 개선 패턴 발견

3. **Quality Improvement**
   - ✅ 5개 메트릭 모두 평균 10% 이상 향상
   - ✅ 페르소나 일관성 90% 이상 유지

4. **User Satisfaction**
   - ✅ Human 리뷰에서 3개 개선안 중 2개 이상 승인
   - ✅ 실제 서비스 적용 시 사용자 만족도 향상 확인

---

## Result Format Design

> **Assigned Agents**: design-system-expert, ux-expert
> **Goal**: 리딩 결과를 빠르게 스캔하고 핵심을 파악할 수 있는 시각적 포맷 디자인

### Current State Analysis

**현재 sim-001.json 결과 구조**:
```json
{
  "individual": [
    {
      "interpretation": "### 핵심\n과거의 혼란은 성장의 발판!..."
    }
  ],
  "synthesis": "어머, 어머! 손님, 카드들이 아주 그냥..."
}
```

**문제점**:
- 평문 텍스트로만 구성
- 강조점이 명확하지 않음
- 핵심 메시지를 찾기 위해 전체를 읽어야 함
- 시각적 계층 구조 부재

### Proposed Format Enhancements

#### 1. Visual Hierarchy with Colors

**핵심 메시지 (Core Message)**
- 🔥 **빨강/금색** - 가장 중요한 인사이트
- 예: `<strong style="color: #D4AF37">지금은 당신의 열정이 빛을 발할 시기</strong>`

**키워드 (Keywords)**
- 🟡 **노란색** - 주제 키워드
- 예: `<span style="color: #FFD700">새로운 시작</span>, <span style="color: #FFD700">용기</span>`

**조언 (Advice)**
- 🟢 **초록색** - 액션 아이템
- 예: `<strong style="color: #7CFC00">오늘 바로 첫 단추를 꿰세요!</strong>`

**성찰 질문 (Reflection)**
- 🔵 **파란색** - 깊이 있는 질문
- 예: `<em style="color: #87CEEB">가슴 뛰는 일을 가로막는 진짜 두려움은 무엇인가요?</em>`

**경고/주의 (Warning)**
- 🔴 **주황색** - 주의할 점
- 예: `<span style="color: #FF6347">⚠️ 과거의 아픔에 발목 잡히지 마세요</span>`

#### 2. Typography & Formatting

**강조 레벨**:
```
Level 1: 🔥 <h2> - 섹션 타이틀
Level 2: ⭐ <strong> - 핵심 문장
Level 3: 💫 <em> - 보조 강조
Level 4: 일반 텍스트
```

**읽기 패턴 최적화**:
- **스캔 모드** (3초): 핵심 메시지 + 키워드만 보임
- **탐색 모드** (30초): 조언 + 성찰 질문 추가
- **깊이 모드** (3분): 전체 해석 읽기

#### 3. Structured JSON Output

**새 결과 포맷**:
```json
{
  "individual": [
    {
      "position": "과거",
      "card": "탑 (역방향)",
      "interpretation": {
        "core": {
          "text": "과거의 혼란은 성장의 발판!",
          "emphasis": "high",
          "color": "#D4AF37"
        },
        "keywords": [
          { "text": "내면 변화", "color": "#FFD700" },
          { "text": "회복", "color": "#FFD700" }
        ],
        "body": "과거에 큰 변화나 충격적인 사건을...",
        "advice": {
          "text": "과거의 아픔을 딛고 일어선 당신은...",
          "actionItems": [
            "작은 목표부터 설정하기",
            "하나씩 달성해 나가기"
          ],
          "color": "#7CFC00"
        },
        "reflection": {
          "question": "가슴 뛰는 일을 가로막는 진짜 두려움은?",
          "color": "#87CEEB"
        }
      }
    }
  ],
  "synthesis": {
    "headline": {
      "text": "지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!",
      "emphasis": "highest",
      "color": "#D4AF37"
    },
    "keywords": [...],
    "flow": "...",
    "advice": {...},
    "reflection": {...}
  }
}
```

#### 4. CLI Display Format

**터미널에서 색상 표현**:
```bash
# ANSI color codes
🔥 \033[1;33m핵심 메시지\033[0m    # Bold Yellow
🟡 \033[93m키워드\033[0m            # Bright Yellow
🟢 \033[92m조언\033[0m              # Bright Green
🔵 \033[94m성찰 질문\033[0m         # Bright Blue
🔴 \033[91m경고\033[0m              # Bright Red
```

**예시 출력**:
```
═══════════════════════════════════════════════
🔮 타로 리딩 결과
═══════════════════════════════════════════════

🔥 핵심 메시지
  → 지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!

🟡 키워드
  • 새로운 시작  • 용기  • 열정  • 긍정  • 성공

📖 흐름
  과거의 시련은 오히려 당신을 단단하게 만들었어!
  지금은 '바보' 카드처럼 순수한 마음으로 새로운 일에
  뛰어들 때! ...

🟢 조언
  ✓ 작은 목표부터 설정하세요
  ✓ 하나씩 클리어하는 거야!
  ✓ 자신감을 갖고 밀어붙이면 못할 게 없다니까?!

🔵 성찰 질문
  ❓ 가슴 뛰는 일을 가로막는 진짜 두려움은 무엇인가요?

═══════════════════════════════════════════════
```

#### 5. Agent Collaboration

**design-system-expert 역할**:
- 색상 팔레트 정의 (타로 테마에 맞게)
- 타이포그래피 시스템 (크기, 굵기, 간격)
- 일관된 시각 언어
- 다크모드 고려

**ux-expert 역할**:
- 정보 계층 구조 설계
- 읽기 패턴 최적화
- 인지 부하 최소화
- 스캔 가능성 (Scannability) 테스트

### Implementation Tasks

- [x] **design-system-expert**: 타로 리딩 색상 팔레트 정의 → `design/visual-system.md`
- [x] **design-system-expert**: 타이포그래피 시스템 설계 → `design/visual-system.md`
- [x] **ux-expert**: 정보 계층 구조 설계 → `design/ux-guidelines.md`
- [x] **ux-expert**: 읽기 패턴 프로토타입 → `design/ux-guidelines.md`
- [x] **ux-expert**: JSON 스키마 정의 → `simulations/2026-02-04/sim-001-formatted.json`
- [ ] **architect-advisor**: CLI 렌더링 로직 구현 (pending)
- [ ] **architect-advisor**: TypeScript types 생성 (pending)

---

## Feature Backlog Management

> **Assigned Agent**: product-strategist
> **Goal**: 발산한 기능 아이디어를 체계적으로 관리하고 우선순위화

### Problem

타로 리딩 개선 과정에서 수많은 기능 아이디어가 발산됨:
- 어떤 기능이 제안되었는지 추적 어려움
- 우선순위 기준 부재
- 실행 가능성 평가 누락
- 장기/단기 로드맵 부재

### Proposed Solution

**Feature Backlog Repository**:
```
.claude/initiatives/active/reading-simulation-skill/
├── features/
│   ├── index.json              # 전체 피처 인덱스
│   ├── backlog/                # 제안된 피처들
│   │   ├── feat-001-emotion-classifier.md
│   │   ├── feat-002-persona-matcher.md
│   │   ├── feat-003-depth-controller.md
│   │   └── ...
│   ├── in-progress/            # 진행 중인 피처
│   ├── completed/              # 완료된 피처
│   └── rejected/               # 기각된 피처 (사유 포함)
```

### Feature Template

```markdown
# Feature: [이름]

> **ID**: feat-XXX
> **Category**: [intelligence/ux/quality/infrastructure]
> **Status**: backlog
> **Proposed By**: [agent/human]
> **Created**: YYYY-MM-DD

## Problem

어떤 문제를 해결하는가?

## Proposal

구체적인 기능 설명

## User Value

사용자에게 어떤 가치를 제공하는가?

## Technical Feasibility

| 항목 | 평가 | 비고 |
|------|------|------|
| 복잡도 | Low/Medium/High | |
| 데이터 요구사항 | | |
| API 비용 | | |
| 개발 시간 | | |

## RICE Score

- **Reach** (도달 범위): X명
- **Impact** (임팩트): X (1-3)
- **Confidence** (확신도): X% (0-100%)
- **Effort** (노력): X person-days

**Total**: Reach × Impact × Confidence / Effort = XXX

## Dependencies

- 의존하는 다른 피처
- 필요한 리서치

## Acceptance Criteria

- [ ] 기준 1
- [ ] 기준 2

## Decision

- [ ] Accept
- [ ] Reject (이유: )
- [ ] Defer (이유: )
```

### Current Feature Backlog

**이미 제안된 피처들 (Subtopic 05에서)**:

1. **feat-001: Emotion Classifier**
   - Category: intelligence
   - Status: backlog
   - RICE: TBD

2. **feat-002: Question Type Classifier**
   - Category: intelligence
   - Status: backlog

3. **feat-003: User Experience Level Estimator**
   - Category: intelligence
   - Status: backlog

4. **feat-004: Reading History Tracker**
   - Category: infrastructure
   - Status: backlog

5. **feat-005: Persona Matcher**
   - Category: ux
   - Status: backlog

6. **feat-006: Depth Controller**
   - Category: intelligence
   - Status: backlog

7. **feat-007: Cultural Pattern Detector**
   - Category: intelligence
   - Status: backlog

8. **feat-008: Multi-dimensional Quality Metrics**
   - Category: quality
   - Status: backlog

9. **feat-009: Result Format Enhancement** (방금 추가)
   - Category: ux
   - Status: in-progress

### Product Strategy Workflow

**product-strategist 역할**:

1. **Feature Discovery**
   - Agent/사용자 제안 수집
   - 유사 피처 통합
   - 중복 제거

2. **Prioritization**
   - RICE 스코어 계산
   - MoSCoW 분류 (Must/Should/Could/Won't)
   - 의존성 분석

3. **Roadmap Planning**
   - 단기 (1개월)
   - 중기 (3개월)
   - 장기 (6개월+)

4. **Decision Making**
   - Accept/Reject/Defer 결정
   - 근거 문서화
   - 이해관계자 커뮤니케이션

### Automation

**피처 제안 자동 수집**:
- Agent가 `@feature-proposal` 태그로 제안
- 자동으로 index.json에 추가
- product-strategist에게 리뷰 요청

**주간 리뷰**:
- 매주 금요일 자동 트리거
- backlog 상태 확인
- 우선순위 재조정

### Success Metrics

- ✅ 모든 제안된 피처가 추적됨
- ✅ RICE 스코어 기반 우선순위화
- ✅ 의사결정 근거 명확히 문서화
- ✅ 로드맵 가시성 확보

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 과도한 API 비용 | High | 시뮬레이션 횟수 제한, 캐싱 활용 |
| 주관적 품질 기준 | Medium | 다차원 메트릭, 사용자 피드백 통합 |
| 페르소나 일관성 저하 | Medium | 강화된 시스템 프롬프트, 검증 로직 |
| 문화적 편향 | Low | 한국 문화권 리서치 강화, 다양성 확보 |
| 기능 과부하 (Feature Creep) | Medium | **product-strategist 필터링**, RICE 스코어 기준 |
| 복잡한 포맷으로 가독성 저하 | Low | **ux-expert A/B 테스트**, 사용자 피드백 수집 |

---

## References

- [Basic Simulation Skill](./01-basic-simulation-skill.md)
- [Result Storage](./02-result-storage.md)
- [personas.ts](../../../src/app/tarot/_lib/constants/personas.ts)
- [prompt.service.ts](../../../src/app/tarot/_lib/services/prompt.service.ts)
- `.claude/simulations/2026-02-04/sim-001.json` (첫 시뮬레이션 결과)

---

## Next Steps

1. **Internal Research 완료** (현재 프롬프트 분석, 시뮬레이션 결과 평가)
2. **External Research 시작** (타로 커뮤니티, 앱 리뷰)
3. **Agent Core 구현** (Simulation Runner, Pattern Analyzer)
4. **첫 품질 분석 실행** (50회 시뮬레이션)

---

**Status**: 🚧 In Progress
**Last Updated**: 2026-02-04
**Assigned Agents**: content-strategist (리서치), ux-expert (사용자 경험), architect-advisor (아키텍처)

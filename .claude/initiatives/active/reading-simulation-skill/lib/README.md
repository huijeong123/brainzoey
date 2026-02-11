# Reading Intelligence Library

> **feat-008 + feat-002 + feat-009 + feat-001 + feat-006 + feat-005 + feat-003 + Pipeline**
> 타로 리딩 품질 측정 + 질문 유형 분류 + CLI 렌더링 + 감정 분류 + 깊이 제어 + 페르소나 매칭 + 경험 레벨 추정 + 통합 파이프라인

---

## Features

### feat-008: Multi-dimensional Quality Metrics
타로 리딩 품질을 5개 차원으로 측정하는 Rule-based 시스템

| 메트릭 | 가중치 | 측정 항목 |
|--------|-------|----------|
| **공감도** | 30% | 감정 인정, 판단 없는 수용, 공감 키워드 |
| **통찰력** | 25% | 성찰 질문, 새로운 관점, 깊이 있는 해석 |
| **구체성** | 15% | 액션 아이템, 시간 프레임, 구체적 방법 |
| **페르소나 일관성** | 15% | 대표 표현, 말투 일관성 |
| **액션 지향성** | 15% | 실행 가능한 조언, 단계별 제시 |

### feat-002: Question Type Classifier
질문을 5개 유형으로 분류하여 맥락에 맞는 해석 제공

| 유형 | 하위 분류 | 해석 초점 |
|------|----------|----------|
| **관계** | 연애, 가족, 우정, 직장 | 인간관계 역학, 감정 흐름 |
| **진로** | 이직, 창업, 학업, 승진 | 기회, 도전, 성장 가능성 |
| **재정** | 투자, 지출, 사업 | 리스크, 타이밍, 현실적 조언 |
| **건강** | 신체, 정신, 습관 | 회복, 균형, 자기 돌봄 |
| **자아 성장** | 방향, 의미, 정체성 | 내면 탐색, 가치 발견 |

---

## Files

```
lib/
├── types.ts                        # TypeScript 타입 정의 (feat-008 + feat-002)
├── quality-metrics.ts              # 5개 메트릭 계산 로직 (feat-008)
├── question-classifier.ts          # 질문 유형 분류기 (feat-002)
├── emotion-classifier.ts           # 감정 상태 분류기 (feat-001)
├── depth-controller.ts             # 깊이 분류기 (feat-006)
├── persona-matcher.ts              # 페르소나 매칭 (feat-005)
├── experience-estimator.ts         # 경험 레벨 추정기 (feat-003)
├── evaluator.ts                    # 시뮬레이션 결과 평가기 (feat-008)
├── cli-renderer.ts                 # CLI 렌더러 (feat-009)
│
├── simulation-pipeline.ts          # 7개 features 통합 파이프라인
├── prompt-generator.ts             # AI 프롬프트 생성기
│
├── test-metrics.ts                 # Quality Metrics 테스트 (feat-008)
├── test-question-classifier.ts     # Question Classifier 테스트 (feat-002)
├── test-emotion-classifier.ts      # Emotion Classifier 테스트 (feat-001)
├── test-depth-controller.ts        # Depth Controller 테스트 (feat-006)
├── test-persona-matcher.ts         # Persona Matcher 테스트 (feat-005)
├── test-experience-estimator.ts    # Experience Estimator 테스트 (feat-003)
├── test-cli-renderer.ts            # CLI Renderer 테스트 (feat-009)
│
├── test-simulation-pipeline.ts     # Pipeline 통합 테스트
├── test-prompt-generator.ts        # Prompt Generator 테스트
│
├── run-test.cjs                    # JavaScript 간편 테스트 (feat-008)
└── README.md                       # 이 파일
```

---

## Quick Start

### 1. 간편 테스트 (JavaScript)

```bash
cd .claude/initiatives/active/reading-simulation-skill
node lib/run-test.cjs
```

**출력 예시**:
```
📇 Individual Card Metrics:

1. 과거 (탑 (역방향))
   Total Score: 11.3/100
   - 구체성: 25
   - 페르소나 일관성: 50
   - 액션 지향성: 0
   - 공감도: 0
   - 통찰력: 0

📊 Synthesis Metrics:
   Total Score: 45/100
   - 구체성: 0
   - 페르소나 일관성: 100
   - 액션 지향성: 0
   - 공감도: 50
   - 통찰력: 60
```

### 2. TypeScript 전체 버전 (추천)

```bash
# ts-node 설치 (없는 경우)
npm install -g ts-node

# 실행
npx ts-node lib/test-metrics.ts
```

---

## Usage

### Programmatic API

```typescript
import { calculateQualityMetrics } from './quality-metrics'

const metrics = calculateQualityMetrics({
  text: '과거의 아픔을 딛고 일어선 당신은 누구보다 강합니다!',
  personaId: 'hayul',
  question: '지금 새로운 일을 시작하기에 좋은 때인가요?',
})

console.log(metrics.totalScore) // 75.5
console.log(metrics.breakdown) // 차원별 상세 분석
console.log(metrics.recommendations) // 개선 권장사항
```

### Evaluator API

```typescript
import { evaluateReading } from './evaluator'

const result = evaluateReading({
  question: '...',
  persona: '김하율',
  cards: [...],
  synthesis: '...',
})

// 개별 카드 메트릭
result.cards.forEach((card) => {
  console.log(`${card.position}: ${card.metrics.totalScore}/100`)
})

// 종합 해석 메트릭
console.log(`Synthesis: ${result.synthesisMetrics.totalScore}/100`)

// 전체 평균
console.log(`Overall: ${result.overallMetrics.totalScore}/100`)
```

---

## Metric Details

### 1. 구체성 (Specificity) - 15%

**측정 방법**:
- 액션 아이템 개수 (0개: 0점, 1-2개: 30점, 3+개: 40점)
- 시간 프레임 포함 ("오늘", "이번 주" → +20점)
- 구체적 방법 언급 ("목록 작성", "명상" → +30점)
- 모호한 표현 감점 ("어쩌면", "아마도" → -10점)

**예시**:
```
"작은 목표부터 설정하고 (액션) 오늘 바로 (시간) 목록을 작성하세요 (방법)"
→ 80/100
```

### 2. 페르소나 일관성 (Persona Consistency) - 15%

**측정 방법**:
- 대표 표현 사용 빈도 (강하율: "어머", "~다니까")
- 말투 일관성 (반말/존댓말 혼용 감점)

**예시**:
```
"어머, 어머! 카드들이 그냥 춤을 추고 난리다니까!"
→ 85/100 (대표 표현 풍부, 일관된 반말)
```

### 3. 액션 지향성 (Action Orientation) - 15%

**측정 방법**:
- "~하세요" 형태 권유 (5회 이상: +40점)
- 단계별 제시 ("첫째", "둘째" → +30점)
- 추상적 조언 감점 ("용기", "희망" → -15점)

**예시**:
```
"일단 시작하세요! 작은 발걸음이라도 좋으니, 오늘 바로 첫 단추를 꿰세요!"
→ 70/100
```

### 4. 공감도 (Empathy) - 30%

**측정 방법**:
- 감정 인정 표현 ("힘드셨군요", "~느끼" → +35점)
- 판단 없는 수용 ("당연해요", "괜찮아요" → +30점)
- 공감 키워드 ("함께", "응원" → +25점)
- 판단적 표현 감점 ("~해야", "잘못" → -20점)

**예시**:
```
"많이 힘드셨겠어요. 그런 상황에서 그럴 수 있어요."
→ 80/100
```

### 5. 통찰력 (Insight) - 25%

**측정 방법**:
- 성찰 질문 (2개 이상: +30점)
- 새로운 관점 ("역설적", "사실은" → +35점)
- 깊이 있는 해석 ("패턴", "흐름" → +25점)

**예시**:
```
"가슴 뛰는 일을 가로막는 진짜 '두려움'은 무엇인가요?"
→ 75/100
```

---

## Output Format

### QualityMetrics Type

```typescript
{
  totalScore: 75.5,
  breakdown: [
    {
      dimension: "empathy",
      score: 85,
      weight: 0.30,
      contribution: 25.5,
      details: [
        "감정 인정 표현 3회",
        "판단 없는 수용적 태도",
        "사용자 상황 맥락 반영"
      ]
    },
    // ...
  ],
  recommendations: [
    "페르소나 일관성: 페르소나 대표 표현 사용 빈도를 높이고 말투 일관성 유지",
    "액션 지향성: 실행 가능한 조언을 더 많이 제공하고 단계별로 제시"
  ]
}
```

---

## Implementation Notes

### Rule-based Approach (Current)

**장점**:
- 빠른 실행 (< 10ms)
- 무료 (API 비용 없음)
- 예측 가능한 결과

**단점**:
- 정확도 ~70%
- 복잡한 맥락 파악 어려움
- 한국어 nuance 제한적

### Future: LLM-assisted (Phase 2)

**장점**:
- 정확도 ~90%
- 맥락 이해 우수
- 한국어 nuance 파악

**단점**:
- API 비용 증가
- 실행 시간 증가 (2-3초)

---

## Test Data

기존 시뮬레이션 결과:
- `.claude/simulations/2026-02-04/sim-001.json` - 3-card spread (과거/현재/미래)

---

## feat-009: CLI Renderer

### Overview

시뮬레이션 결과를 CLI 환경에서 시각적으로 렌더링합니다.

### Rendering Modes

**3가지 렌더링 모드**:

| Mode | Time | Display |
|------|------|---------|
| **scan** | 3초 | 핵심 메시지 + 키워드만 |
| **explore** | 30초 | + 조언 + 성찰 질문 |
| **full** | 3분+ | + 흐름 + 개별 카드 해석 |

### Color System

**ANSI 색상 코드**:

| 요소 | 색상 | Code | 용도 |
|------|------|------|------|
| 핵심 메시지 | Mystic Gold | `\x1b[1;33m` | 중요한 인사이트 |
| 키워드 | Bright Yellow | `\x1b[93m` | 주제 키워드 |
| 조언 | Energy Green | `\x1b[92m` | 액션 아이템 |
| 성찰 질문 | Intuition Blue | `\x1b[94m` | 깊이 있는 질문 |
| 구분선 | Mystic Purple | `\x1b[35m` | 섹션 구분 |

### Usage

```typescript
import { renderReading, printFromFile } from './cli-renderer'

// 1. 직접 렌더링
const result = renderReading(formattedResult, { mode: 'explore' })
console.log(result)

// 2. 파일에서 로드 후 출력
printFromFile('sim-001-formatted.json', { mode: 'full' })
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-cli-renderer.ts
```

**출력 예시** (scan 모드):
```
═══════════════════════════════════════════════
🔮 타로 리딩 결과
═══════════════════════════════════════════════

🔥 핵심 메시지
  → 지금은 과거의 아픔을 딛고 새로운 시작을 향해 힘차게 나아갈 때!

🟡 키워드
  • 새로운 시작  • 용기  • 열정  • 긍정  • 성공

═══════════════════════════════════════════════
```

### Implementation Notes

**Text Wrapping**:
- 최대 80자 줄바꿈
- 단어 단위 분할
- 들여쓰기 유지

**Color Support Detection**:
- 터미널 색상 지원 자동 감지
- Fallback: 색상 없이도 구조 유지

**Progressive Disclosure**:
- scan: 핵심만
- explore: 핵심 + 액션
- full: 모든 정보 + 개별 카드

---

## feat-002: Question Type Classifier

### Overview

질문 유형을 자동으로 분류하여 맥락에 맞는 해석을 제공합니다.

### Classification Logic

**3단계 분류 프로세스:**

1. **키워드 매칭**: 유형별 키워드 사전으로 점수 계산
2. **문장 구조 분석**: 특정 패턴에 가중치 부여
3. **확신도 계산**: 최종 분류 결과의 신뢰도 산출

### Usage

```typescript
import { classifyQuestion } from './question-classifier'

const result = classifyQuestion('그 사람이 나를 좋아할까요?')

console.log(result.primaryType) // 'relationship'
console.log(result.subType) // 'romance'
console.log(result.confidence) // 0.9
console.log(result.keywords) // ['그 사람', '좋아하']
console.log(result.contextHints.focus) // '인간관계 역학, 감정 흐름...'
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-question-classifier.ts
```

**성능**:
- 총 23개 테스트 케이스
- **정확도: 91.3%** (목표: 80%)
- 평균 신뢰도: 88%

### Context Hints

각 유형별로 해석 가이드를 제공합니다:

```typescript
{
  focus: "인간관계 역학, 감정 흐름, 상호 작용 패턴",
  avoidTopics: ["재정", "건강", "사업"],
  suggestedFraming: "감정과 관계 성장 관점으로 접근..."
}
```

### Implementation Notes

**Keyword-based Approach (Current)**

**장점**:
- 빠른 실행 (< 5ms)
- 무료 (API 비용 없음)
- 높은 정확도 (91.3%)

**단점**:
- 복합 질문 처리 제한적
- 새로운 표현 누락 가능

**Edge Cases**:
- "사업" 키워드: career(창업) vs finance(사업 운영)
  - 현재: 둘 다 포함하여 문맥에 따라 분류
  - 개선: 주변 키워드로 세분화

---

## feat-001: Emotion Classifier

### Overview

사용자 질문에서 감정 상태를 분류하여 적절한 톤 조정을 제안합니다.

### Emotion Categories

**5개 감정 카테고리**:

| 감정 유형 | 특징 | 대응 전략 |
|----------|------|----------|
| **불안형** | "끝날까요?", "실패하면" | 안정감 제공, 불확실성 인정, 희망 제시 |
| **기대형** | "성공할까요?", "좋은 소식" | 동기부여 중심, 긍정 에너지, 구체적 액션 |
| **절박형** | "제발", "어떻게 해야" | 구체적 조언 필요, 실행 가능한 첫 단계, 공감 우선 |
| **탐색형** | "그냥 궁금해서", "재미로" | 가벼운 톤, 흥미로운 인사이트, 깊이보다 재미 |
| **성찰형** | "잘못한 걸까요?", "돌아보고 싶어요" | 판단 없는 수용, 깊이 있는 성찰 질문, 성장 관점 |

### Classification Logic

**2단계 분류 프로세스:**

1. **키워드 매칭**: 감정별 키워드 사전으로 점수 계산 (가중치 1x)
2. **패턴 매칭**: 정규식 패턴 매칭 (가중치 2x)

### Tone Adjustment

각 감정별로 최적화된 톤 조정을 제안합니다:

```typescript
{
  anxious: {
    empathyLevel: 'high',           // 높은 공감
    directnessLevel: 'low',         // 부드러운 접근
    adviceSpecificity: 'balanced',  // 균형 잡힌 조언
    reassuranceNeeded: true         // 위로 필요
  }
}
```

### Usage

```typescript
import { classifyEmotion } from './emotion-classifier'

const result = classifyEmotion('이 관계가 끝날까 봐 걱정돼요')

console.log(result.primaryEmotion) // 'anxious'
console.log(result.confidence) // 0.4 (40%)
console.log(result.signals) // ['키워드: "끝날까"', '패턴: (.+)(끝|헤어질...)']
console.log(result.suggestedTone)
// {
//   empathyLevel: 'high',
//   directnessLevel: 'low',
//   adviceSpecificity: 'balanced',
//   reassuranceNeeded: true
// }
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-emotion-classifier.ts
```

**성능**:
- 총 50개 테스트 케이스
- **정확도: 84.0%** (목표: 70%)
- 감정별 정확도:
  - 불안형: 60.0% (6/10)
  - 기대형: 80.0% (8/10)
  - 절박형: 80.0% (8/10)
  - 탐색형: 100.0% (10/10)
  - 성찰형: 100.0% (10/10)

### Implementation Notes

**Rule-based Approach (Current - Phase 1)**

**장점**:
- 빠른 실행 (< 5ms)
- 무료 (API 비용 없음)
- 높은 정확도 (84%)

**단점**:
- 불안형 정확도 낮음 (60%)
- 복합 감정 처리 제한적

**개선 방향 (Phase 2)**:
- LLM-assisted 분류 (정확도 목표: 90%+)
- Hybrid 접근 (Rule 1차 → LLM fallback)

---

## feat-006: Depth Controller

### Overview

질문의 깊이를 분석하여 적절한 해석 깊이를 제안합니다.

### Depth Levels

**3개 깊이 레벨**:

| 깊이 레벨 | 특징 | 해석 가이드라인 |
|----------|------|----------------|
| **표면적 (light)** | "오늘 운세", "재미로" | 짧은 해석, 최소 상징 설명, 즉각적 관점 |
| **중간 (balanced)** | "선택", "고민", "관계" | 중간 길이, 표준 설명, 성찰 질문 1개 |
| **심층적 (deep)** | "인생", "방향", "의미" | 긴 해석, 상세 설명, 성찰 질문 3개 |

### Classification Logic

**3단계 분류 프로세스:**

1. **키워드 매칭**: 깊이별 키워드 사전으로 점수 계산 (가중치 1x)
2. **패턴 매칭**: 정규식 패턴 매칭 (가중치 2x)
3. **추가 분석**: 질문 길이, 의문형 어미 개수

### Interpretation Guidelines

각 깊이별로 최적화된 해석 가이드라인을 제공합니다:

```typescript
{
  light: {
    length: 'short',
    symbolExplanation: 'minimal',
    reflectionQuestions: 0,
    actionItems: 2,
    philosophicalDepth: 'low',
    futurePerspective: 'immediate'
  }
}
```

### Usage

```typescript
import { classifyDepth } from './depth-controller'

const result = classifyDepth('인생의 방향을 모르겠어요')

console.log(result.depthLevel) // 'deep'
console.log(result.confidence) // 0.4 (40%)
console.log(result.signals) // ['키워드: "인생"', '패턴: /(인생|삶|미래)...']
console.log(result.interpretationGuidelines)
// {
//   length: 'long',
//   symbolExplanation: 'detailed',
//   reflectionQuestions: 3,
//   actionItems: 4,
//   philosophicalDepth: 'high',
//   futurePerspective: 'long-term'
// }
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-depth-controller.ts
```

**성능**:
- 총 30개 테스트 케이스
- **정확도: 83.3%** (목표: 70%)
- 깊이별 정확도:
  - 표면적: 100.0% (10/10)
  - 중간: 80.0% (8/10)
  - 심층적: 70.0% (7/10)

### Implementation Notes

**Rule-based Approach (Current - Phase 1)**

**장점**:
- 빠른 실행 (< 5ms)
- 무료 (API 비용 없음)
- 높은 정확도 (83.3%)

**단점**:
- 심층적 정확도 낮음 (70%)
- 모호한 경계 케이스 처리 제한적

**개선 방향 (Phase 2)**:
- LLM-assisted 분류 (정확도 목표: 90%+)
- Hybrid 접근 (Rule 1차 → LLM fallback)

---

## feat-005: Persona Matcher

### Overview

사용자 질문의 톤과 감정을 분석하여 최적의 페르소나를 추천합니다.

### Persona Characteristics

**5개 페르소나**:

| 페르소나 | 톤 특성 | 적합한 상황 |
|---------|--------|------------|
| **문채원** | 따뜻한 공감 | 위로 필요, 감정적 지지 |
| **강하율** | 직설적 추진 | 동기부여, 액션 필요 |
| **박도현** | 논리적 분석 | 분석, 장단점 비교 |
| **윤시하** | 시적 해석 | 영감, 창의적 해석 |
| **이서윤** | 신비로운 전달 | 신비로움, 타로 경험 |

### Classification Logic

**2단계 분류 프로세스:**

1. **키워드 매칭**: 페르소나별 키워드 사전으로 점수 계산 (가중치 1x)
2. **패턴 매칭**: 정규식 패턴 매칭 (가중치 2x)

### Matching Result

페르소나 매칭 결과에는 추천 이유와 대안 페르소나가 포함됩니다:

```typescript
{
  recommendedPersona: 'moon',
  confidence: 0.7,
  matchReasons: [
    '문채원 - 따뜻한 공감과 위로',
    '키워드: "걱정"',
    '패턴: /(걱정|두려|무서|불안).{0,3}(워|요)/'
  ],
  alternativePersonas: [
    { persona: 'yoon', confidence: 0.5, reason: '시적 해석과 내면 탐구' },
    { persona: 'lee', confidence: 0.3, reason: '신비로운 타로 해석' }
  ]
}
```

### Usage

```typescript
import { matchPersona } from './persona-matcher'

const result = matchPersona('헤어질까 봐 걱정돼요 불안해요')

console.log(result.recommendedPersona) // 'moon'
console.log(result.confidence) // 0.7 (70%)
console.log(result.matchReasons)
// ['문채원 - 따뜻한 공감과 위로', '키워드: "걱정"', ...]
console.log(result.alternativePersonas)
// [{ persona: 'yoon', confidence: 0.5, ... }, ...]
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-persona-matcher.ts
```

**성능**:
- 총 50개 테스트 케이스
- **정확도: 86.0%** (목표: 70%)
- 페르소나별 정확도:
  - 강하율: 100.0% (10/10)
  - 이서윤: 100.0% (10/10)
  - 박도현: 90.0% (9/10)
  - 문채원: 70.0% (7/10)
  - 윤시하: 70.0% (7/10)

### Implementation Notes

**Rule-based Approach (Current - Phase 1)**

**장점**:
- 빠른 실행 (< 5ms)
- 무료 (API 비용 없음)
- 높은 정확도 (86%)

**단점**:
- 문채원/윤시하 정확도 낮음 (70%)
- "마음", "느낌" 같은 키워드 겹침

**개선 방향 (Phase 2)**:
- LLM-assisted 분류 (정확도 목표: 90%+)
- Hybrid 접근 (Rule 1차 → LLM fallback)
- 감정 분류기와 통합 (feat-001)

---

## feat-003: User Experience Level Estimator

### Overview

사용자의 타로 경험 수준을 추정하여 적절한 설명 깊이를 제안합니다.

### Experience Levels

**3개 경험 레벨**:

| 레벨 | 특징 | 설명 수준 |
|------|------|----------|
| **초보 (Beginner)** | 타로 처음 접함, 용어 모름 | 쉬운 비유, 일상 언어, 기본 설명 |
| **중급 (Intermediate)** | 기본 의미 알음, 몇 번 해봄 | 상징 설명 가능, 카드 조합 언급 |
| **고급 (Advanced)** | 카드 의미 숙지, 직접 리딩 경험 | 심층 상징, 수비학, 원소 연결 |

### Classification Logic

**3단계 분류 프로세스:**

1. **키워드 매칭**: 레벨별 키워드 사전으로 점수 계산 (가중치 1x)
2. **패턴 매칭**: 정규식 패턴 매칭 (가중치 2x)
3. **추가 분석**: 질문 길이, 타로 용어 밀도

### Explanation Depth

각 레벨별로 최적화된 설명 깊이 설정을 제공합니다:

```typescript
{
  beginner: {
    useAnalogy: true,                          // 일상 비유 사용
    symbolExplanation: 'basic',                // 기본 설명
    includeNumerology: false,                  // 수비학 미포함
    includeElementalConnections: false,        // 원소 연결 미포함
    vocabularyLevel: 'simple'                  // 쉬운 어휘
  }
}
```

### Usage

```typescript
import { estimateExperienceLevel } from './experience-estimator'

const result = estimateExperienceLevel('켈틱 크로스로 심층 분석 부탁드려요')

console.log(result.level) // 'advanced'
console.log(result.confidence) // 0.4 (40%)
console.log(result.signals) // ['패턴: 켈틱.{0,3}크로스', '키워드: "심층"', ...]
console.log(result.explanationDepth)
// {
//   useAnalogy: false,
//   symbolExplanation: 'advanced',
//   includeNumerology: true,
//   includeElementalConnections: true,
//   vocabularyLevel: 'technical'
// }
```

### Test Results

```bash
cd .claude/initiatives/active/reading-simulation-skill
npx tsx lib/test-experience-estimator.ts
```

**성능**:
- 총 30개 테스트 케이스
- **정확도: 90.0%** (목표: 70%)
- 레벨별 정확도:
  - 초보: 100.0% (10/10)
  - 중급: 100.0% (10/10)
  - 고급: 70.0% (7/10)

### Implementation Notes

**Rule-based Approach (Current - Phase 1)**

**장점**:
- 빠른 실행 (< 5ms)
- 무료 (API 비용 없음)
- 높은 정확도 (90%)

**단점**:
- 고급 정확도 낮음 (70%)
- 복합 표현 처리 제한적 ("원형적 관점", "스프레드 패턴")

**오분류 패턴**:
- 고급 3건이 중급으로 오분류
- 이유: "스프레드", "카드", "해석" 같은 중급 키워드가 고급 문장에도 포함

**개선 방향 (Phase 2)**:
- LLM-assisted 분류 (정확도 목표: 95%+)
- Hybrid 접근 (Rule 1차 → LLM fallback)
- 복합 표현 패턴 개선 ("스프레드 패턴", "원형적 관점")

---

## Next Steps

### feat-008
1. ✅ **Phase 1 Complete**: Rule-based 메트릭 구현
2. **Phase 2**: LLM-assisted 정확도 개선
3. **Phase 3**: 시뮬레이션 파이프라인 통합
4. **Phase 4**: 50회 시뮬레이션 + 캘리브레이션

### feat-002
1. ✅ **Phase 1 Complete**: Keyword-based 분류기 구현 (91.3% 정확도)
2. **Phase 2**: 프롬프트 통합 (질문 유형별 맞춤 프롬프트)
3. **Phase 3**: A/B 테스트 (구체성 점수 향상 검증)

### feat-001
1. ✅ **Phase 1 Complete**: Rule-based 감정 분류 구현 (84.0% 정확도)
2. **Phase 2**: LLM-assisted 정확도 개선 (목표: 90%+)
3. **Phase 3**: 톤 조정 프롬프트 통합

### feat-006
1. ✅ **Phase 1 Complete**: Rule-based 깊이 분류 구현 (83.3% 정확도)
2. **Phase 2**: LLM-assisted 정확도 개선 (목표: 90%+)
3. **Phase 3**: 깊이별 프롬프트 템플릿 통합

### feat-005
1. ✅ **Phase 1 Complete**: Rule-based 페르소나 매칭 구현 (86.0% 정확도)
2. **Phase 2**: LLM-assisted 정확도 개선 (목표: 90%+)
3. **Phase 3**: 감정 분류기와 통합 (feat-001)

### feat-003
1. ✅ **Phase 1 Complete**: Rule-based 경험 레벨 추정 구현 (90.0% 정확도)
2. **Phase 2**: LLM-assisted 정확도 개선 (목표: 95%+)
3. **Phase 3**: 히스토리 기반 추정 (feat-004 연동)

---

## References

- [feat-008 Spec](../features/backlog/feat-008-multi-dimensional-quality-metrics.md)
- [feat-002 Spec](../features/backlog/feat-002-question-type-classifier.md)
- [Subtopic 05](../subtopics/05-reading-quality-agent.md)
- [Roadmap](../features/roadmap.md)

---

## Simulation Pipeline (통합)

### Overview

7개 완성된 features를 통합하여 enriched context 기반 시뮬레이션을 제공합니다.

**통합 아키텍처**:
```
사용자 질문
    ↓
Context Enrichment (병렬)
├─ feat-001: Emotion Classifier
├─ feat-002: Question Type Classifier
└─ feat-003: Experience Level Estimator
    ↓
feat-005: Persona Matcher
    ↓
feat-006: Depth Controller
    ↓
Prompt Generator (NEW)
    ↓
AI API 호출 (TODO: Gemini Flash)
    ↓
feat-008: Quality Metrics
    ↓
feat-009: Result Format
```

### Usage

```typescript
import { enrichContext, formatEnrichedContext } from './simulation-pipeline'

// 1. Context Enrichment
const context = await enrichContext(question, {
  useHybridEstimator: true  // Phase 2: LLM fallback
})

// 2. Format Output
console.log(formatEnrichedContext(context))
```

**출력 예시**:
```
🔍 Enriched Context:

  😊 Emotion: anxious
     신뢰도: 70.0%

  ❓ Question Type: relationship
     신뢰도: 90.0%
     보조: growth

  🎓 Experience Level: beginner
     신뢰도: 80.0%
     방법: rule-based

  🎭 Recommended Persona: 강하율
     신뢰도: 85.0%
     이유: 공감적, 격려형

  📊 Depth Level: light
     신뢰도: 75.0%
     설정:
       - 비유 사용: O
       - 상징 설명: basic
       - 수비학 포함: X
       - 원소 연결: X
       - 어휘 수준: simple
```

### Test

```bash
npx tsx lib/test-simulation-pipeline.ts
```

---

## Prompt Generator (NEW)

### Overview

Enriched context를 활용하여 최적화된 AI 프롬프트를 생성합니다.

**주요 기능**:
- 페르소나 기반 System Prompt
- 감정 기반 톤 조정
- 경험 레벨 기반 깊이 설정
- 질문 유형 기반 Context Hint

### Usage

```typescript
import { generatePrompt, formatPrompt } from './prompt-generator'

// 1. Context Enrichment
const context = await enrichContext(question)

// 2. Prompt Generation
const prompt = generatePrompt({
  question,
  context
})

// 3. Format for Display
console.log(formatPrompt(prompt))
```

**생성된 프롬프트 예시**:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
System Prompt:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
당신은 "강하율"입니다.
공감적이고 격려하는 타로 상담사로, 사용자의 불안과 고민을 위로하며 
용기를 북돋아줍니다.

당신은 타로 리딩 전문가입니다.
사용자의 질문에 대해 카드의 상징과 의미를 해석하여 통찰력 있는 
조언을 제공합니다.

사용자가 불안해하고 있습니다. 안심시키고 희망적인 관점을 
제시하세요.

해석 가이드라인:
- 일상적인 비유를 사용하여 쉽게 이해할 수 있도록 설명하세요.
- 카드의 기본적인 의미만 간단히 설명하세요.
- 쉬운 일상 언어를 사용하세요.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
User Prompt:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
사용자 질문: "그 사람이 나를 좋아할까요?"

이 질문은 관계에 관한 것입니다. 인간관계, 감정, 소통에 초점을 
맞추세요.

위 질문에 대해 타로 카드 해석을 제공해주세요.
```

### Test

```bash
npx tsx lib/test-prompt-generator.ts
```

**출력**: 3개 테스트 케이스 (연애 관계, 진로 선택, 심층 분석)

---

## Next Steps

1. **Gemini Flash API 통합**
   - simulation-pipeline.ts에 실제 AI 호출 추가
   - 토큰 사용량 측정
   - 에러 핸들링

2. **Quality Metrics 실제 평가**
   - AI 응답을 feat-008로 평가
   - 5차원 품질 점수 측정
   - A/B 테스트 (기본 vs Enriched)

3. **Result Format 적용**
   - feat-009 CLI Renderer 통합
   - 시뮬레이션 결과 시각화

4. **End-to-End 테스트**
   - 질문 → Context → Prompt → AI → Quality → Format
   - 30개 테스트 케이스 자동화

---

**Last Updated**: 2026-02-04

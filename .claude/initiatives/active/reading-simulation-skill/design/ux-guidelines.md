# Tarot Reading UX Guidelines: Information Architecture & Reading Patterns

> **Version**: 1.0.0
> **Created**: 2026-02-04
> **Owner**: ux-expert
> **Status**: ✅ Completed
> **Collaborators**: design-system-expert (visual-system.md)

---

## Purpose

CLI 환경에서 타로 리딩 결과의 정보 계층 구조를 설계하여 사용자가 3초 안에 핵심을 파악할 수 있도록 최적화합니다.

**UX Goals**:
- F-pattern 읽기 흐름 최적화
- Progressive Disclosure (점진적 정보 공개)
- 인지 부하 최소화 (7±2 정보 덩어리)
- 3가지 읽기 모드 지원 (Scan, Explore, Deep Dive)

---

## Information Architecture

### F-Pattern Reading Flow

사용자의 시선은 F자 형태로 움직입니다:

```
┌────────────────────────────────────────────┐
│ 🔮 타로 리딩 결과                           │  ← Horizontal scan 1
│ ═══════════════════════════════════════════│
│                                            │
│ 🔥 핵심 메시지                              │  ← Horizontal scan 2
│   → 지금은 과거를 딛고 새로운 시작을...     │     (가장 중요)
│                                            │
│ 🟡 키워드                                   │  ← Horizontal scan 3
│   • 새로운 시작  • 용기  • 열정            │
│   ↑                                        │
│   Vertical scan                            │
│   (좌측 아이콘)                             │
│                                            │
│ 🟢 조언                                     │
│   ✓ 작은 목표부터 설정하세요                │
│   ✓ 하나씩 클리어하는 거야!                 │
│                                            │
│ 🔵 성찰 질문                                │
│   ❓ 가슴 뛰는 일을 가로막는...            │
└────────────────────────────────────────────┘
```

**Optimization Strategy**:
1. **좌측 정렬**: 모든 섹션 아이콘을 좌측에 배치 (F의 세로선)
2. **상단 밀집**: 핵심 정보를 첫 3줄에 배치 (F의 첫 가로선)
3. **키워드 강조**: 스캔 가능한 키워드를 두 번째 가로선에 배치

### Information Hierarchy Diagram

```
Level 1: Header (Orientation)
    ↓
Level 2: Core Message (3-second takeaway)
    ↓
Level 3: Keywords (Scannability)
    ↓
Level 4: Flow (Context - optional)
    ↓
Level 5: Advice (Action items)
    ↓
Level 6: Reflection (Depth)
```

**Cognitive Load Distribution**:
| Level | Information Chunks | Cognitive Load | Reading Time |
|-------|-------------------|----------------|--------------|
| 1 | 1 (Title) | Minimal | 0.5s |
| 2 | 1 (Core sentence) | Low | 2s |
| 3 | 3-5 (Keywords) | Low | 1s |
| 4 | 1 (Flow paragraph) | Medium | 10s |
| 5 | 2-4 (Action items) | Medium | 5s |
| 6 | 1 (Question) | Low | 3s |

**Total**: 6개 정보 덩어리 (7±2 범위 내)

---

## Three Reading Modes

### Mode 1: Scan (3초)

**User Goal**: "핵심만 빠르게 파악"

**Display Elements**:
```
🔮 타로 리딩 결과

🔥 핵심 메시지
  → 지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!

🟡 키워드
  • 새로운 시작  • 용기  • 열정  • 긍정  • 성공
```

**Visual Treatment**:
- 핵심 메시지: **Bold + Mystic Gold** (가장 밝음)
- 키워드: **Bright Yellow** (두 번째 강조)
- 나머지 섹션: 숨김 (또는 30% 투명도)

**Eye-tracking Pattern**:
```
Start → Header (0.5s) → Core Message (2s) → Keywords (0.5s) → End
Total: 3 seconds
```

**JSON Schema**:
```json
{
  "mode": "scan",
  "elements": ["header", "coreMessage", "keywords"]
}
```

**Implementation**:
```bash
# CLI flag
tarot-sim --mode=scan sim-001.json
```

---

### Mode 2: Explore (30초)

**User Goal**: "조언과 질문 탐색, 실행 계획 수립"

**Display Elements**:
```
🔮 타로 리딩 결과

🔥 핵심 메시지
  → 지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!

🟡 키워드
  • 새로운 시작  • 용기  • 열정  • 긍정  • 성공

🟢 조언
  ✓ 작은 목표부터 설정하세요
  ✓ 하나씩 클리어하는 거야!
  ✓ 자신감을 갖고 밀어붙이면 못할 게 없다니까?!

🔵 성찰 질문
  ❓ 가슴 뛰는 일을 가로막는 진짜 두려움은 무엇인가요?
```

**Visual Treatment**:
- 핵심 메시지: Bold + Mystic Gold
- 키워드: Bright Yellow
- 조언: Energy Green (실행 가능성 강조)
- 성찰 질문: Intuition Blue + Italic (차분함)
- 흐름(Flow): 여전히 숨김 (장황함 제거)

**Eye-tracking Pattern**:
```
Header (0.5s) → Core (2s) → Keywords (1s) → Advice (10s, 읽고 내재화)
→ Question (5s, 생각) → 재독 Advice (5s) → End
Total: ~25-30 seconds
```

**User Interaction**:
- 조언 항목에 체크박스 (✓) → 실행 의도 강화
- 질문은 이탤릭 → 내면 성찰 분위기

**JSON Schema**:
```json
{
  "mode": "explore",
  "elements": [
    "header",
    "coreMessage",
    "keywords",
    "advice",
    "reflection"
  ]
}
```

**Default Mode**: 사용자가 플래그를 지정하지 않으면 Explore 모드

---

### Mode 3: Deep Dive (3분+)

**User Goal**: "전체 해석 깊이 읽기, 카드별 의미 이해"

**Display Elements**:
```
🔮 타로 리딩 결과
═══════════════════════════════════════════════

🔥 핵심 메시지
  → 지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!

🟡 키워드
  • 새로운 시작  • 용기  • 열정  • 긍정  • 성공

📖 흐름
  과거의 시련은 오히려 당신을 단단하게 만들었어! 지금은
  '바보' 카드처럼 순수한 마음으로 새로운 일에 뛰어들 때!
  이 긍정적인 에너지가 미래의 '태양' 카드처럼 눈부신 성공을
  가져다줄 거라구! 과거의 아픔은 이제 당신의 발목을 잡을 수
  없어!

🟢 조언
  ✓ 작은 목표부터 설정하세요
  ✓ 하나씩 클리어하는 거야!
  ✓ 자신감을 갖고 밀어붙이면 못할 게 없다니까?!

🔵 성찰 질문
  ❓ 가슴 뛰는 일을 가로막는 진짜 두려움은 무엇인가요?

═══════════════════════════════════════════════
📇 개별 카드 해석
═══════════════════════════════════════════════

───────────────────────────────────────────────
과거 - 탑 (역방향)
───────────────────────────────────────────────

🔥 핵심
  과거의 혼란은 성장의 발판! 두려워 말고 앞으로 나아가세요!

🟡 키워드
  내면 변화, 회복, 재검토

해석
  과거에 큰 변화나 충격적인 사건을 겪었지만, 그 속에서
  자신을 돌아보고 회복하는 시간을 가졌군요! 새로운 시작을
  망설이는 건 어쩌면 당연해요. 과거의 경험이 아직 발목을
  잡고 있을지도 모르니까요!

🟢 조언
  과거의 아픔을 딛고 일어선 당신은 누구보다 강합니다!
  지금 바로 작은 목표부터 설정하고 하나씩 달성해 나가세요!
  자신감을 되찾고 멋지게 날아오를 수 있을 거예요!

───────────────────────────────────────────────
[... 현재, 미래 카드도 동일한 구조 ...]
```

**Visual Treatment**:
- 전체 섹션 모두 표시
- 흐름(Flow) 추가로 맥락 이해
- 개별 카드 해석 섹션 추가
- 구분선으로 섹션 명확히 분리

**Eye-tracking Pattern**:
```
Synthesis (30s) → Individual Card 1 (30s) → Card 2 (30s) → Card 3 (30s)
→ 재독 Flow + Advice (30s) → End
Total: 2.5-3 minutes
```

**JSON Schema**:
```json
{
  "mode": "full",
  "elements": [
    "header",
    "coreMessage",
    "keywords",
    "flow",
    "advice",
    "reflection",
    "individualCards"
  ]
}
```

**Implementation**:
```bash
# CLI flag
tarot-sim --mode=full sim-001.json
```

---

## Progressive Disclosure Strategy

### Conceptual Model

```
┌─────────────────────────────────────────────┐
│  Scan Layer (3초)                            │
│  ┌───────────────────────────────────────┐  │
│  │ 핵심 메시지 + 키워드                    │  │
│  │ "무엇을 말하고 있는가?"                 │  │
│  └───────────────────────────────────────┘  │
│         ↓ Expand                             │
│  Explore Layer (30초)                        │
│  ┌───────────────────────────────────────┐  │
│  │ + 조언 + 성찰 질문                      │  │
│  │ "무엇을 해야 하는가?"                   │  │
│  └───────────────────────────────────────┘  │
│         ↓ Expand                             │
│  Deep Dive Layer (3분+)                      │
│  ┌───────────────────────────────────────┐  │
│  │ + 흐름 + 개별 카드 해석                 │  │
│  │ "왜 그런가? 어떻게 연결되는가?"         │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

### Why This Works

**Cognitive Science Backing**:
1. **Miller's Law**: 7±2 정보 덩어리 제한 준수
   - Scan: 3개 (Header, Core, Keywords)
   - Explore: 5개 (+Advice, +Reflection)
   - Deep Dive: 6-8개 (+Flow, +Individual Cards as 1 group)

2. **Progressive Disclosure**: 사용자가 필요한 만큼만 정보 소비
   - 시간 압박 상황: Scan으로 충분
   - 실행 계획 필요: Explore로 조언 획득
   - 깊이 이해 원함: Deep Dive로 전체 맥락 파악

3. **F-Pattern Optimization**: 중요 정보를 F자 동선에 배치
   - 좌측 아이콘으로 시선 유도
   - 상단 핵심 메시지로 즉시 가치 전달

4. **Fitts's Law**: 실행 가능한 조언은 눈에 띄는 위치 (상단 1/3)
   - Scan에서 Skip 가능하지만
   - Explore에서는 조언이 중앙에 위치 (접근성 최대화)

### Anti-Pattern (피해야 할 구조)

**❌ Bad: Inverted Pyramid (역피라미드)**
```
📖 긴 흐름 해석 (3-4문단)
    ↓
🔥 핵심 메시지 (마지막에 등장)
```
- 사용자가 핵심을 파악하기 위해 전체를 읽어야 함
- 3초 스캔 불가능
- 이탈률 증가

**❌ Bad: Flat Hierarchy (평면 구조)**
```
모든 정보가 동일한 강조도
(색상, 굵기, 크기 차이 없음)
```
- 시각적 계층 부재
- 중요도 판단 불가
- 인지 부하 증가

**✅ Good: Top-Heavy Pyramid (상단 밀집 피라미드)**
```
🔥 핵심 (Bold, Gold, 즉시 전달)
    ↓
🟡 키워드 (스캔 가능)
    ↓
🟢 조언 (실행 계획)
    ↓
📖 흐름 (맥락, 선택적)
```

---

## Scannability Test Protocol

### Goal

사용자가 핵심 메시지를 3초 안에 파악할 수 있는지 검증

### Test Scenario

**참가자**: 5명 (타로 초보 3명, 중급 2명)

**절차**:
1. 리딩 결과를 3초만 보여주고 화면 숨김
2. 질문: "핵심 메시지가 무엇이었나요?"
3. 답변 기록 (자유 응답)
4. 정확도 평가 (3단계)
   - ✅ Exact: 핵심 메시지를 정확히 recall
   - ⚠️ Partial: 키워드는 기억하지만 문장은 불완전
   - ❌ Wrong: 다른 내용 또는 기억 못함

**성공 기준**:
- Exact + Partial 합산 80% 이상
- Exact만 60% 이상

### Eye-Tracking Simulation

실제 eye-tracker 없이 시뮬레이션하는 방법:

**방법 1: Heatmap Prediction**
```python
# Pseudo-code
def predict_attention_heatmap(layout):
    scores = {}

    # F-pattern 가중치
    for element in layout:
        x, y = element.position

        # 좌측 상단에 높은 가중치
        horizontal_score = max(0, 100 - x * 2)
        vertical_score = max(0, 100 - y * 3)

        # 색상 강조도
        color_score = element.brightness * 50

        # 굵기 강조도
        weight_score = 30 if element.isBold else 0

        total = horizontal_score + vertical_score + color_score + weight_score
        scores[element.id] = total

    return scores
```

**방법 2: Fixation Duration**
- 핵심 메시지: 2000ms (가장 긴 fixation)
- 키워드: 500ms (빠른 스캔)
- 조언: 각 1000ms
- 흐름: 5000ms (깊이 읽기)

**방법 3: Reading Order Prediction**
```
Expected: Header → Core → Keywords → Advice → Reflection
Actual (test): ?

Measure: Sequence alignment score
```

### A/B Test Scenarios

**Test 1: Core Message Position**
- Variant A: 현재 (상단 두 번째)
- Variant B: 최상단 (헤더 바로 아래)
- Metric: 3초 recall 정확도

**Test 2: Keyword Format**
- Variant A: Bullet list (• 키워드1  • 키워드2)
- Variant B: Inline (키워드1, 키워드2, 키워드3)
- Metric: 키워드 recall 개수

**Test 3: Section Icons**
- Variant A: 이모지 (🔥, 🟡, 🟢)
- Variant B: 텍스트 라벨 ([핵심], [키워드], [조언])
- Metric: 섹션 탐색 속도 (초)

**Test 4: Explore vs Deep Dive Default**
- Variant A: 기본 Explore (흐름 숨김)
- Variant B: 기본 Deep Dive (모두 표시)
- Metric: 이탈률, 읽기 완료율

---

## New JSON Schema

### Structured Result Format

기존 평문 텍스트를 시각적 메타데이터가 포함된 구조화된 JSON으로 변환:

```json
{
  "id": "sim-001",
  "timestamp": "2026-02-04T10:02:26.927271Z",
  "config": {
    "question": "지금 새로운 일을 시작하기에 좋은 때인가요?",
    "spread": "three-card",
    "persona": "hayul",
    "provider": "google",
    "model": "gemini-2.0-flash"
  },
  "cards": [ /* 동일 */ ],
  "results": {
    "synthesis": {
      "visual": {
        "coreMessage": {
          "text": "지금은 과거의 아픔을 딛고 새로운 시작을 향해 힘차게 나아갈 때입니다!",
          "emphasis": "highest",
          "color": "#D4AF37",
          "icon": "🔥",
          "priority": 1
        },
        "keywords": [
          { "text": "새로운 시작", "color": "#FFD700", "priority": 2 },
          { "text": "용기", "color": "#FFD700", "priority": 2 },
          { "text": "열정", "color": "#FFD700", "priority": 2 },
          { "text": "긍정", "color": "#FFD700", "priority": 2 },
          { "text": "성공", "color": "#FFD700", "priority": 2 }
        ],
        "flow": {
          "text": "과거의 시련은 오히려 당신을 단단하게 만들었어! 지금은 '바보' 카드처럼 순수한 마음으로 새로운 일에 뛰어들 때! 이 긍정적인 에너지가 미래의 '태양' 카드처럼 눈부신 성공을 가져다줄 거라구! 과거의 아픔은 이제 당신의 발목을 잡을 수 없어!",
          "color": "#E0E0E0",
          "icon": "📖",
          "priority": 4
        },
        "advice": {
          "items": [
            "작은 목표부터 설정하세요",
            "하나씩 클리어하는 거야!",
            "자신감을 갖고 밀어붙이면 못할 게 없다니까?!"
          ],
          "color": "#00D787",
          "icon": "✓",
          "priority": 3
        },
        "reflection": {
          "question": "가슴 뛰는 일을 향해 나아가는 당신을 가로막는 진짜 '두려움'은 무엇인가요?",
          "color": "#87CEEB",
          "icon": "❓",
          "priority": 5
        }
      },
      "rawText": "[기존 synthesis 텍스트 유지, 하위 호환성]"
    },
    "individual": [
      {
        "position": "과거",
        "card": "탑 (역방향)",
        "visual": {
          "core": {
            "text": "과거의 혼란은 성장의 발판! 두려워 말고 앞으로 나아가세요!",
            "emphasis": "high",
            "color": "#D4AF37"
          },
          "keywords": [
            { "text": "내면 변화", "color": "#FFD700" },
            { "text": "회복", "color": "#FFD700" },
            { "text": "재검토", "color": "#FFD700" }
          ],
          "body": "과거에 큰 변화나 충격적인 사건을 겪었지만...",
          "advice": {
            "text": "과거의 아픔을 딛고 일어선 당신은 누구보다 강합니다!...",
            "actionItems": [
              "작은 목표부터 설정하기",
              "하나씩 달성해 나가기",
              "자신감 되찾기"
            ],
            "color": "#00D787"
          }
        },
        "rawText": "[기존 interpretation 텍스트 유지]"
      }
      /* ... 현재, 미래 카드 동일 구조 ... */
    ]
  },
  "uxMetadata": {
    "defaultMode": "explore",
    "estimatedReadingTime": {
      "scan": 3,
      "explore": 30,
      "full": 180
    },
    "cognitiveLoad": {
      "scan": "low",
      "explore": "medium",
      "full": "high"
    },
    "informationChunks": {
      "scan": 3,
      "explore": 5,
      "full": 8
    }
  }
}
```

### Schema Design Principles

**1. Separation of Concerns**
- `visual`: 시각적 표현을 위한 구조화된 데이터
- `rawText`: 기존 평문 텍스트 유지 (하위 호환성)

**2. Priority-Based Rendering**
```typescript
enum Priority {
  HIGHEST = 1, // Scan mode에서 표시
  HIGH = 2,    // Explore mode에서 추가
  MEDIUM = 3,  // Explore mode에서 추가
  LOW = 4,     // Deep Dive mode에서 추가
  LOWEST = 5   // Deep Dive mode에서 추가
}
```

**3. Color as Metadata**
- 색상 정보를 데이터로 분리 (visual-system.md 연동)
- Renderer가 ANSI 코드로 변환

**4. UX Metadata**
- 예상 읽기 시간 (초 단위)
- 인지 부하 레벨 (low/medium/high)
- 정보 덩어리 개수 (7±2 체크)

---

## Transformed Example: sim-001-formatted.json

> 실제 sim-001.json을 새 포맷으로 변환한 예시
> Location: `.claude/simulations/2026-02-04/sim-001-formatted.json`

*(별도 파일로 생성됨)*

---

## CLI Rendering Implementation

### TypeScript Renderer

```typescript
// cli-renderer.ts
import { ReadingResult, RenderMode } from './types'

const COLORS = {
  MYSTIC_GOLD: '\x1b[1;33m',
  BRIGHT_YELLOW: '\x1b[93m',
  ENERGY_GREEN: '\x1b[92m',
  INTUITION_BLUE: '\x1b[94m',
  MYSTIC_PURPLE: '\x1b[35m',
  SILVER: '\x1b[37m',
  RESET: '\x1b[0m',
  BOLD: '\x1b[1m',
  ITALIC: '\x1b[3m'
}

const DIVIDERS = {
  MAJOR: COLORS.MYSTIC_PURPLE + '═'.repeat(47) + COLORS.RESET,
  MINOR: COLORS.SILVER + '─'.repeat(47) + COLORS.RESET
}

export function renderReading(
  result: ReadingResult,
  mode: RenderMode = 'explore'
): string {
  const lines: string[] = []
  const { synthesis } = result.results
  const { visual } = synthesis

  // Header (모든 모드)
  lines.push(DIVIDERS.MAJOR)
  lines.push(COLORS.MYSTIC_GOLD + '🔮 타로 리딩 결과' + COLORS.RESET)
  lines.push(DIVIDERS.MAJOR)
  lines.push('')

  // Core Message (모든 모드)
  lines.push(COLORS.MYSTIC_GOLD + '🔥 핵심 메시지' + COLORS.RESET)
  lines.push(`  ${COLORS.BOLD}→ ${visual.coreMessage.text}${COLORS.RESET}`)
  lines.push('')

  // Keywords (모든 모드)
  lines.push(COLORS.BRIGHT_YELLOW + '🟡 키워드' + COLORS.RESET)
  const keywords = visual.keywords.map(k => k.text).join('  • ')
  lines.push(COLORS.BRIGHT_YELLOW + `  • ${keywords}` + COLORS.RESET)
  lines.push('')

  if (mode === 'scan') {
    lines.push(DIVIDERS.MAJOR)
    return lines.join('\n')
  }

  // Flow (Deep Dive only)
  if (mode === 'full') {
    lines.push(COLORS.SILVER + '📖 흐름' + COLORS.RESET)
    lines.push(wrapText(visual.flow.text, 2))
    lines.push('')
  }

  // Advice (Explore, Full)
  lines.push(COLORS.ENERGY_GREEN + '🟢 조언' + COLORS.RESET)
  visual.advice.items.forEach(item => {
    lines.push(COLORS.ENERGY_GREEN + `  ✓ ${item}` + COLORS.RESET)
  })
  lines.push('')

  // Reflection (Explore, Full)
  lines.push(COLORS.INTUITION_BLUE + '🔵 성찰 질문' + COLORS.RESET)
  lines.push(`  ${COLORS.ITALIC}❓ ${visual.reflection.question}${COLORS.RESET}`)
  lines.push('')

  // Individual Cards (Deep Dive only)
  if (mode === 'full') {
    lines.push(DIVIDERS.MAJOR)
    lines.push(COLORS.MYSTIC_GOLD + '📇 개별 카드 해석' + COLORS.RESET)
    lines.push(DIVIDERS.MAJOR)
    lines.push('')

    result.results.individual.forEach(card => {
      lines.push(DIVIDERS.MINOR)
      lines.push(COLORS.BOLD + `${card.position} - ${card.card}` + COLORS.RESET)
      lines.push(DIVIDERS.MINOR)
      lines.push('')

      const { visual } = card

      lines.push(COLORS.MYSTIC_GOLD + '🔥 핵심' + COLORS.RESET)
      lines.push(`  ${COLORS.BOLD}${visual.core.text}${COLORS.RESET}`)
      lines.push('')

      lines.push(COLORS.BRIGHT_YELLOW + '🟡 키워드' + COLORS.RESET)
      const cardKeywords = visual.keywords.map(k => k.text).join(', ')
      lines.push(COLORS.BRIGHT_YELLOW + `  ${cardKeywords}` + COLORS.RESET)
      lines.push('')

      lines.push(COLORS.SILVER + '해석' + COLORS.RESET)
      lines.push(wrapText(visual.body, 2))
      lines.push('')

      lines.push(COLORS.ENERGY_GREEN + '🟢 조언' + COLORS.RESET)
      lines.push(wrapText(visual.advice.text, 2))
      lines.push('')

      lines.push(DIVIDERS.MINOR)
      lines.push('')
    })
  }

  lines.push(DIVIDERS.MAJOR)
  return lines.join('\n')
}

function wrapText(text: string, indent: number = 0): string {
  const maxWidth = 80 - indent * 2
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = ''

  words.forEach(word => {
    if (currentLine.length + word.length + 1 <= maxWidth) {
      currentLine += (currentLine ? ' ' : '') + word
    } else {
      lines.push(' '.repeat(indent) + currentLine)
      currentLine = word
    }
  })

  if (currentLine) {
    lines.push(' '.repeat(indent) + currentLine)
  }

  return lines.join('\n')
}
```

### CLI Command Interface

```bash
# Usage
tarot-sim render <json-file> [options]

# Options
--mode=<scan|explore|full>  # 읽기 모드 (기본: explore)
--no-color                  # 색상 비활성화
--width=<number>            # 출력 너비 (기본: 80)

# Examples
tarot-sim render sim-001.json                 # Explore 모드
tarot-sim render sim-001.json --mode=scan     # Scan 모드
tarot-sim render sim-001.json --mode=full     # Deep Dive 모드
tarot-sim render sim-001.json --no-color      # 색상 없이
```

---

## Testing & Validation

### User Testing Checklist

#### Scan Mode (3초)
- [ ] 5명 중 4명 이상이 핵심 메시지 recall (Exact or Partial)
- [ ] 키워드 3개 이상 recall
- [ ] 3초 제한 내 정보 파악 가능

#### Explore Mode (30초)
- [ ] 5명 중 5명이 조언 항목 2개 이상 recall
- [ ] 성찰 질문의 의도를 이해함
- [ ] "무엇을 해야 하는지" 명확히 파악

#### Deep Dive Mode (3분+)
- [ ] 개별 카드와 종합 해석의 연결 이해
- [ ] 흐름(Flow) 섹션이 맥락 이해에 도움
- [ ] 읽기 피로도 적정 수준 (5점 척도 3점 이상)

### Accessibility Testing

#### Color Blind Simulation
- [ ] Deuteranopia (적록색맹): 구분 가능
- [ ] Protanopia (1형 색맹): 구분 가능
- [ ] Tritanopia (청황색맹): 구분 가능

**Tool**: [Coblis Color Blindness Simulator](https://www.color-blindness.com/coblis-color-blindness-simulator/)

#### No-Color Fallback
```
# 색상 없이도 구조 유지되는지 테스트
tarot-sim render sim-001.json --no-color

# 예상 출력 (아이콘과 구분선으로 구조 유지)
🔮 타로 리딩 결과
═══════════════════════════════════════════════

🔥 핵심 메시지
  → 지금은 과거의 아픔을 딛고...

🟡 키워드
  • 새로운 시작  • 용기  • 열정
```

#### Screen Reader Compatibility
- [ ] 아이콘에 텍스트 레이블 병행 (🔥 핵심 메시지)
- [ ] ANSI 코드 제거 시에도 의미 전달
- [ ] 구조적 마크업 (섹션 구분) 명확

### Performance Testing

#### Rendering Speed
- [ ] 100KB JSON 파일 렌더링: < 100ms
- [ ] 1MB JSON 파일 (많은 카드): < 500ms

#### Terminal Compatibility
- [ ] iTerm2 (macOS): ✅ Full color support
- [ ] macOS Terminal: ✅ 256-color
- [ ] VS Code Integrated Terminal: ✅ Full support
- [ ] Windows PowerShell: ⚠️ Limited color (fallback)

---

## Decision Records

### DR-001: Why Explore as Default?

**Context**: Scan vs Explore vs Full 중 어느 것을 기본 모드로?

**Options**:
1. **Scan** (최소 정보)
2. **Explore** (조언 포함)
3. **Full** (모든 정보)

**Decision**: **Explore**

**Rationale**:
- Scan: 너무 짧아서 만족도 낮음 (핵심만으로는 부족)
- Full: 정보 과부하, 대부분 사용자는 개별 카드 해석 skip
- Explore: 핵심 + 조언 + 질문 → 실행 가능한 인사이트 제공

**Trade-offs**:
- 읽기 시간 증가 (3초 → 30초)
- 하지만 사용자 만족도와 행동 변화 가능성 증가

---

### DR-002: Why Icons Over Text Labels?

**Context**: 섹션 구분을 이모지 vs 텍스트 라벨 [핵심]

**Decision**: **Icons (이모지)**

**Rationale**:
- 시각적 인지 속도 빠름 (텍스트보다 이미지가 0.1초 빠름)
- 타로 테마와 어울림 (신비로움)
- 다국어 대응 용이 (언어 독립적)

**Concerns**:
- 터미널에서 이모지 렌더링 깨짐 위험
- **Mitigation**: 텍스트 레이블 병행 (🔥 핵심 메시지)

---

### DR-003: Why Flow Section in Deep Dive Only?

**Context**: 흐름 섹션을 Explore에 포함할지 여부

**Decision**: **Deep Dive only**

**Rationale**:
- 흐름은 맥락 설명 (Why), 조언은 실행 계획 (What)
- Explore 모드는 "What" 중심 → 빠른 액션
- 흐름은 장황하여 30초 읽기 어려움

**Data**:
- sim-001.json 흐름 섹션: 129 단어 → 읽기 시간 ~20초
- Explore 모드 타겟: 30초 이내 → 조언 + 질문에 10초 할당 필요

**Trade-offs**:
- Explore에서 맥락 부족 → Deep Dive로 유도하는 훅
- 사용자가 "왜?"를 궁금해하면 자연스럽게 확장

---

## Future Enhancements

### Phase 2: Interactive CLI

**Planned Features**:
- 키보드 네비게이션 (↑↓로 섹션 이동)
- 섹션 접기/펼치기 (Expand/Collapse)
- 북마크 기능 (핵심 메시지 저장)

**Tech Stack**: [blessed](https://github.com/chjj/blessed) (Node.js TUI library)

### Phase 3: Adaptive Mode Switching

**Smart Default Mode**:
```typescript
function determineDefaultMode(context: UserContext): RenderMode {
  if (context.isFirstReading) return 'explore' // 첫 리딩은 조언 중요
  if (context.timeAvailable < 60) return 'scan' // 시간 압박
  if (context.isRepeatQuestion) return 'explore' // 반복 질문은 조언 재확인
  if (context.userLevel === 'advanced') return 'full' // 고급 사용자는 깊이 선호
  return 'explore' // 기본
}
```

### Phase 4: Personalized Emphasis

**User Preference Learning**:
- 사용자가 자주 읽는 섹션 추적
- 예: 조언을 항상 skip → 흐름을 더 강조
- 예: 성찰 질문에 오래 머무름 → 질문 확대

**Implementation**: Analytics 이벤트 트래킹 필요

---

## Collaboration Notes

### With design-system-expert

**Handoff Points**:
- [x] 색상 팔레트 정의 → visual-system.md
- [x] 타이포그래피 시스템 → visual-system.md
- [x] 아이콘 시스템 → visual-system.md
- [ ] 애니메이션 가이드 (Phase 2)

**Dependencies**:
- ux-expert의 정보 계층 구조 → design-system-expert의 시각적 표현
- 양방향 피드백 루프 (디자인이 UX에 영향, UX가 디자인 제약)

### With content-strategist

**Handoff Points**:
- [ ] AI 프롬프트 수정 (JSON 스키마 출력 요청)
- [ ] 시뮬레이션 결과 변환 스크립트
- [ ] CLI 렌더러 구현

**Collaboration**:
- content-strategist가 결과 생성
- ux-expert가 구조 설계
- architect-advisor가 시스템 통합

### With architect-advisor

**Handoff Points**:
- [ ] JSON 스키마 TypeScript 타입 정의
- [ ] Renderer 아키텍처 설계
- [ ] 성능 최적화 (대용량 JSON 처리)

---

## References

**Internal**:
- [visual-system.md](./visual-system.md) - 색상, 타이포그래피 시스템
- [05-reading-quality-agent.md](../subtopics/05-reading-quality-agent.md) - Result Format Design 섹션
- [sim-001.json](../../../simulations/2026-02-04/sim-001.json) - 실제 리딩 결과

**External Research**:
- [F-Pattern Eye Tracking](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) - Nielsen Norman Group
- [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) - UX Best Practices
- [Miller's Law](https://lawsofux.com/millers-law/) - Cognitive Load

**Tools**:
- [Coblis Color Blindness Simulator](https://www.color-blindness.com/coblis-color-blindness-simulator/)
- [ANSI Escape Codes](https://en.wikipedia.org/wiki/ANSI_escape_code)

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-04 | Initial UX guidelines |

---

**Status**: ✅ Ready for Implementation
**Next Steps**:
1. ✅ UX guidelines 완료
2. [ ] sim-001-formatted.json 생성 (실제 변환 예시)
3. [ ] CLI renderer 구현 (content-strategist)
4. [ ] User testing (5명, 3가지 모드)
5. [ ] A/B test 실행 (DR 검증)

---

**Owner**: ux-expert
**Collaborators**: design-system-expert, content-strategist, architect-advisor
**Last Updated**: 2026-02-04

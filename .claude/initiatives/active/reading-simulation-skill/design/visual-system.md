# Tarot Reading Visual Design System

> **Version**: 1.0.0
> **Created**: 2026-02-04
> **Owner**: design-system-expert
> **Status**: ✅ Completed

---

## Purpose

CLI 환경에서 타로 리딩 결과를 시각적으로 계층화하여 핵심 메시지를 빠르게 파악할 수 있도록 합니다.

**Design Goals**:
- 정보 계층 명확화 (스캔 3초, 탐색 30초, 깊이 3분)
- 타로의 신비로움과 따뜻함 표현
- 다크모드 CLI 환경 최적화
- 인지 부하 최소화

---

## Color Palette

### Design Philosophy

타로의 **신비로움**, 강하율 페르소나의 **에너지**, 리딩의 **따뜻함**을 색상으로 표현합니다.

### Palette Definition

#### Primary Colors (정보 유형별)

| 정보 유형 | 색상 이름 | Hex | ANSI Code | 용도 |
|-----------|----------|-----|-----------|------|
| **핵심 메시지** | Mystic Gold | `#D4AF37` | `\033[1;33m` | 가장 중요한 인사이트, 섹션 헤드라인 |
| **키워드** | Bright Yellow | `#FFD700` | `\033[93m` | 주제 키워드, 카드 속성 |
| **조언/액션** | Energy Green | `#00D787` | `\033[92m` | 실행 가능한 조언, 액션 아이템 |
| **성찰 질문** | Intuition Blue | `#87CEEB` | `\033[94m` | 깊이 있는 질문, 내면 탐색 |
| **경고/주의** | Alert Orange | `#FF8C42` | `\033[91m` | 주의사항, 경고 메시지 |

#### Supporting Colors (구조 요소)

| 요소 | 색상 이름 | Hex | ANSI Code | 용도 |
|------|----------|-----|-----------|------|
| **구분선** | Mystic Purple | `#9B59B6` | `\033[35m` | 섹션 구분, 장식선 |
| **아이콘** | Silver | `#C0C0C0` | `\033[37m` | 아이콘, 보조 텍스트 |
| **배경 강조** | Deep Indigo | `#2C2C54` | `\033[44m` | 하이라이트 배경 (선택적) |
| **일반 텍스트** | Light Gray | `#E0E0E0` | `\033[0m` | 본문 텍스트 |

### Color Usage Guidelines

**High Contrast for Readability**:
- 모든 색상은 검은 배경(`#000000`)에서 **4.5:1 이상** 대비율 확보
- 핵심 메시지는 **7:1 이상** (AAA 등급)

**Emotional Mapping**:
- 🔥 Gold: 중요성, 신비로움, 가치
- 🟡 Yellow: 활력, 긍정, 주목
- 🟢 Green: 성장, 행동, 에너지
- 🔵 Blue: 성찰, 깊이, 직관
- 🔴 Orange: 주의, 경계, 균형

**Color Limitation**:
- 한 화면에 최대 **3가지 색상**까지 사용
- 과도한 색상 사용은 인지 부하 증가

---

## Typography System

### Emphasis Levels

CLI 환경에서 사용 가능한 4단계 강조 시스템:

| Level | Name | ANSI Code | Visual | 용도 | 예시 |
|-------|------|-----------|--------|------|------|
| **Level 1** | Section Title | `\033[1;33m` | **Bold + Gold** | 섹션 헤드라인 | `🔮 타로 리딩 결과` |
| **Level 2** | Core Message | `\033[1m` | **Bold** | 핵심 문장 강조 | `지금은 당신의 열정이 빛을 발할 시기` |
| **Level 3** | Sub-emphasis | `\033[3m` | *Italic* | 보조 강조, 질문 | `가슴 뛰는 일을 가로막는 두려움은?` |
| **Level 4** | Body Text | `\033[0m` | Normal | 일반 본문 | `과거의 시련은 오히려...` |

### Typography Rules

**Visual Hierarchy**:
```
Level 1 (Section Title)
  ├─ Level 2 (Core Message)
  │   └─ Level 4 (Body Text)
  └─ Level 3 (Sub-emphasis)
```

**Line Length**:
- 최대 80자 (터미널 기본 너비)
- 긴 문장은 자동 줄바꿈 (단어 단위)

**Spacing**:
- 섹션 간 2줄 공백
- 항목 간 1줄 공백
- 밀집도 높은 정보는 0.5줄 공백

**Readability**:
- 한글/영문 혼용 시 자간 고려
- 이모지는 시각적 구분자로만 사용

---

## Visual Language

### Icons & Emoji

타로 테마와 정보 유형에 맞는 아이콘 시스템:

#### Section Icons

| 섹션 | 아이콘 | 의미 |
|------|--------|------|
| 결과 헤더 | 🔮 | 타로 리딩 (신비로움) |
| 핵심 메시지 | 🔥 | 중요성, 에너지 |
| 키워드 | 🟡 | 주제, 속성 |
| 흐름 해석 | 📖 | 이야기, 맥락 |
| 조언 | 🟢 | 액션, 성장 |
| 성찰 질문 | 🔵 | 깊이, 직관 |
| 경고 | ⚠️ | 주의, 균형 |

#### Inline Icons

| 아이콘 | 의미 | 사용 예시 |
|--------|------|----------|
| ✓ | 액션 아이템 | `✓ 작은 목표부터 설정하세요` |
| ❓ | 질문 | `❓ 진짜 두려움은 무엇인가요?` |
| → | 강조, 포인트 | `→ 지금 당장 액션!` |
| • | 리스트 | `• 새로운 시작 • 용기 • 열정` |

### Dividers & Decorative Elements

**Section Divider** (Level 1):
```
═══════════════════════════════════════════════
```
- 색상: Mystic Purple (`\033[35m`)
- 두께: 이중선 (`═`)
- 길이: 47자 (화면 절반)

**Sub-divider** (Level 2):
```
───────────────────────────────────────────────
```
- 색상: Silver (`\033[37m`)
- 두께: 단선 (`─`)
- 길이: 47자

**Minimal Divider** (Level 3):
```

```
- 공백 2줄로 섹션 구분 (색상 없음)

### Brand Tone

**Visual Voice**:
- **신비로움**: 아이콘과 색상으로 타로 테마 강화
- **따뜻함**: 강하율 페르소나의 에너지를 색상으로 표현
- **명확함**: 구조화된 레이아웃으로 정보 전달

**Consistency**:
- 모든 리딩 결과는 동일한 시각 구조 사용
- 페르소나별 색상 변화 없음 (일관성 우선)
- 스프레드 타입별 구조는 동일, 내용만 다름

---

## CLI Output Format

### ANSI Code Reference

```bash
# Color Codes
MYSTIC_GOLD="\033[1;33m"     # Bold Yellow (핵심 메시지)
BRIGHT_YELLOW="\033[93m"     # Bright Yellow (키워드)
ENERGY_GREEN="\033[92m"      # Bright Green (조언)
INTUITION_BLUE="\033[94m"    # Bright Blue (성찰 질문)
ALERT_ORANGE="\033[91m"      # Bright Red (경고)
MYSTIC_PURPLE="\033[35m"     # Magenta (구분선)
SILVER="\033[37m"            # White (아이콘)
RESET="\033[0m"              # Reset

# Text Styles
BOLD="\033[1m"
ITALIC="\033[3m"
UNDERLINE="\033[4m"
```

### Template Structure

#### Full Reading Display

```
<MYSTIC_PURPLE>═══════════════════════════════════════════════<RESET>
<MYSTIC_GOLD>🔮 타로 리딩 결과<RESET>
<MYSTIC_PURPLE>═══════════════════════════════════════════════<RESET>

<MYSTIC_GOLD>🔥 핵심 메시지<RESET>
  <BOLD>→ [종합 해석의 핵심 문장]<RESET>

<BRIGHT_YELLOW>🟡 키워드<RESET>
  <BRIGHT_YELLOW>• [키워드1]  • [키워드2]  • [키워드3]<RESET>

<SILVER>📖 흐름<RESET>
  [카드들의 흐름 해석, 여러 줄 가능]
  [과거-현재-미래의 맥락 연결]

<ENERGY_GREEN>🟢 조언<RESET>
  <ENERGY_GREEN>✓ [액션 아이템 1]<RESET>
  <ENERGY_GREEN>✓ [액션 아이템 2]<RESET>
  <ENERGY_GREEN>✓ [액션 아이템 3]<RESET>

<INTUITION_BLUE>🔵 성찰 질문<RESET>
  <ITALIC>❓ [깊이 있는 질문]<RESET>

<MYSTIC_PURPLE>═══════════════════════════════════════════════<RESET>
```

#### Individual Card Display (Optional)

```
<SILVER>───────────────────────────────────────────────<RESET>
<BOLD>[위치] - [카드명]<RESET>
<SILVER>───────────────────────────────────────────────<RESET>

<MYSTIC_GOLD>🔥 핵심<RESET>
  <BOLD>[핵심 문장]<RESET>

<BRIGHT_YELLOW>🟡 키워드<RESET>
  <BRIGHT_YELLOW>[키워드1], [키워드2], [키워드3]<RESET>

<SILVER>해석<RESET>
  [카드 해석 본문]

<ENERGY_GREEN>🟢 조언<RESET>
  [조언 내용]

<SILVER>───────────────────────────────────────────────<RESET>
```

### Example Output (ANSI Applied)

**Actual CLI Output** (sim-001.json 기반):

```bash
\033[35m═══════════════════════════════════════════════\033[0m
\033[1;33m🔮 타로 리딩 결과\033[0m
\033[35m═══════════════════════════════════════════════\033[0m

\033[1;33m🔥 핵심 메시지\033[0m
  \033[1m→ 지금은 과거의 아픔을 딛고 새로운 시작을 향해 힘차게
     나아갈 때입니다! 당신의 순수한 열정과 에너지가 태양처럼
     빛나는 미래를 만들 거예요!\033[0m

\033[93m🟡 키워드\033[0m
  \033[93m• 새로운 시작  • 용기  • 열정  • 긍정  • 성공\033[0m

\033[37m📖 흐름\033[0m
  과거의 시련은 오히려 당신을 단단하게 만들었어! 지금은
  '바보' 카드처럼 순수한 마음으로 새로운 일에 뛰어들 때!
  이 긍정적인 에너지가 미래의 '태양' 카드처럼 눈부신 성공을
  가져다줄 거라구! 과거의 아픔은 이제 당신의 발목을 잡을 수
  없어!

\033[92m🟢 조언\033[0m
  \033[92m✓ 작은 목표부터 설정하세요\033[0m
  \033[92m✓ 하나씩 클리어하는 거야!\033[0m
  \033[92m✓ 자신감을 갖고 밀어붙이면 못할 게 없다니까?!\033[0m

\033[94m🔵 성찰 질문\033[0m
  \033[3m❓ 가슴 뛰는 일을 향해 나아가는 당신을 가로막는
     진짜 '두려움'은 무엇인가요?\033[0m

\033[35m═══════════════════════════════════════════════\033[0m
```

**Visual Preview** (색상 시뮬레이션):

<img src="https://via.placeholder.com/600x400/000000/D4AF37?text=CLI+Reading+Result" alt="CLI Output Preview" />

_(실제 터미널에서는 ANSI 색상으로 렌더링됨)_

---

## Information Architecture

### Reading Mode Hierarchy

사용자가 결과를 읽는 3가지 모드를 지원합니다:

#### Mode 1: Scan (3초)

**목표**: 핵심만 빠르게 파악

**표시 요소**:
- 🔥 핵심 메시지
- 🟡 키워드

**시각적 특징**:
- Bold + 색상으로 시선 집중
- 나머지는 시각적으로 흐릿하게

#### Mode 2: Explore (30초)

**목표**: 조언과 질문 탐색

**표시 요소**:
- 🔥 핵심 메시지
- 🟡 키워드
- 🟢 조언
- 🔵 성찰 질문

**시각적 특징**:
- 액션 아이템에 체크박스 (✓)
- 질문은 이탤릭으로 부드럽게

#### Mode 3: Deep Dive (3분+)

**목표**: 전체 해석 깊이 읽기

**표시 요소**:
- 전체 섹션 모두 표시
- 개별 카드 해석 포함 (옵션)

**시각적 특징**:
- 흐름(📖) 섹션으로 맥락 이해
- 구분선으로 섹션 분리

### Progressive Disclosure

```
┌─────────────────────────────────────────┐
│  Scan (3초)                              │
│  ┌─────────────────────────────────┐    │
│  │ 핵심 메시지 + 키워드             │    │
│  └─────────────────────────────────┘    │
│                                          │
│  Explore (30초)                          │
│  ┌─────────────────────────────────┐    │
│  │ + 조언 + 성찰 질문               │    │
│  └─────────────────────────────────┘    │
│                                          │
│  Deep Dive (3분+)                        │
│  ┌─────────────────────────────────┐    │
│  │ + 흐름 + 개별 카드 해석          │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

**기본 표시**: Explore 모드 (핵심 + 조언 + 질문)
**플래그 옵션**:
- `--scan`: Scan 모드만 표시
- `--full`: Deep Dive 모드 (개별 카드 포함)

---

## Accessibility Considerations

### Terminal Compatibility

**Color Support Detection**:
```bash
# 256-color 터미널 감지
if [ "$TERM" = "xterm-256color" ]; then
  USE_COLORS=true
else
  USE_COLORS=false
fi
```

**Fallback for No-Color**:
- 색상 없이도 구조 유지 (아이콘 + 구분선)
- ANSI 코드 제거 시에도 가독성 확보

### Screen Reader Support

**Plain Text Alternative**:
- 색상 정보는 보조, 의미는 텍스트로 전달
- 아이콘은 텍스트 레이블 병행 (예: `🔥 핵심 메시지`)

### Cognitive Accessibility

**Information Chunking**:
- 한 번에 3-5개 정보만 제시
- 긴 문장은 2-3줄로 분할

**Reduce Noise**:
- 필수 정보만 표시
- 장식 요소 최소화

---

## Implementation Guidelines

### JSON Schema Extension

기존 `sim-001.json` 구조에 시각 정보 추가:

```json
{
  "results": {
    "synthesis": {
      "visual": {
        "coreMessage": {
          "text": "지금은 과거를 딛고 새로운 시작을 향해 나아갈 때!",
          "emphasis": "highest",
          "color": "#D4AF37",
          "icon": "🔥"
        },
        "keywords": [
          { "text": "새로운 시작", "color": "#FFD700" },
          { "text": "용기", "color": "#FFD700" },
          { "text": "열정", "color": "#FFD700" }
        ],
        "advice": {
          "items": [
            "작은 목표부터 설정하세요",
            "하나씩 클리어하는 거야!"
          ],
          "color": "#00D787",
          "icon": "✓"
        },
        "reflection": {
          "question": "가슴 뛰는 일을 가로막는 진짜 두려움은?",
          "color": "#87CEEB",
          "icon": "❓"
        }
      }
    }
  }
}
```

### CLI Renderer

**Rendering Pipeline**:
```
JSON Result → Parser → ANSI Formatter → Terminal Output
```

**Sample Code** (TypeScript):

```typescript
const COLORS = {
  MYSTIC_GOLD: '\x1b[1;33m',
  BRIGHT_YELLOW: '\x1b[93m',
  ENERGY_GREEN: '\x1b[92m',
  INTUITION_BLUE: '\x1b[94m',
  MYSTIC_PURPLE: '\x1b[35m',
  RESET: '\x1b[0m'
}

function renderReading(result: ReadingResult, mode: 'scan' | 'explore' | 'full' = 'explore') {
  const { coreMessage, keywords, advice, reflection } = result.synthesis.visual

  console.log(COLORS.MYSTIC_PURPLE + '═'.repeat(47) + COLORS.RESET)
  console.log(COLORS.MYSTIC_GOLD + '🔮 타로 리딩 결과' + COLORS.RESET)
  console.log(COLORS.MYSTIC_PURPLE + '═'.repeat(47) + COLORS.RESET)
  console.log()

  // 핵심 메시지 (모든 모드)
  console.log(COLORS.MYSTIC_GOLD + '🔥 핵심 메시지' + COLORS.RESET)
  console.log(`  \x1b[1m→ ${coreMessage.text}\x1b[0m`)
  console.log()

  // 키워드 (모든 모드)
  console.log(COLORS.BRIGHT_YELLOW + '🟡 키워드' + COLORS.RESET)
  const keywordText = keywords.map(k => k.text).join('  • ')
  console.log(COLORS.BRIGHT_YELLOW + `  • ${keywordText}` + COLORS.RESET)
  console.log()

  if (mode === 'scan') return

  // 조언 (explore, full)
  console.log(COLORS.ENERGY_GREEN + '🟢 조언' + COLORS.RESET)
  advice.items.forEach(item => {
    console.log(COLORS.ENERGY_GREEN + `  ✓ ${item}` + COLORS.RESET)
  })
  console.log()

  // 성찰 질문 (explore, full)
  console.log(COLORS.INTUITION_BLUE + '🔵 성찰 질문' + COLORS.RESET)
  console.log(`  \x1b[3m❓ ${reflection.question}\x1b[0m`)
  console.log()

  if (mode === 'full') {
    // 개별 카드 해석 추가
    renderIndividualCards(result.individual)
  }

  console.log(COLORS.MYSTIC_PURPLE + '═'.repeat(47) + COLORS.RESET)
}
```

---

## Design Decisions

### Why These Colors?

| Color | Reason |
|-------|--------|
| Gold | 타로의 신비로움, 높은 대비율 (AAA), 따뜻한 느낌 |
| Yellow | 에너지, 주목성, 강하율 페르소나와 매칭 |
| Green | 행동 지향성, 성장 의미, CLI에서 흔히 사용 (익숙함) |
| Blue | 성찰, 직관, 차분함 (질문에 적합) |
| Orange | 주의 환기, 레드보다 부드러움 |

### Why This Structure?

**Progressive Disclosure**: 사용자가 원하는 깊이만큼 읽을 수 있도록
**Top-Heavy Design**: 핵심 정보를 상단에 배치 (스크롤 최소화)
**Icon-First**: 아이콘으로 섹션 즉시 인지

### Trade-offs

**Color Overload 위험**:
- **Solution**: 섹션당 1-2개 색상만 사용, 나머지는 Silver/White
- **Test**: 5명 사용자 테스트 후 조정

**Terminal 호환성**:
- **Solution**: Color support detection + fallback
- **Target**: 256-color 터미널 기준 (대부분의 모던 터미널)

**Long Text Wrapping**:
- **Solution**: 80자 기준 자동 줄바꿈, 들여쓰기 유지
- **Test**: 다양한 터미널 크기에서 검증

---

## Testing & Validation

### Visual Quality Checklist

- [ ] **Contrast Ratio**: 모든 색상이 4.5:1 이상 (WCAG AA)
- [ ] **Color Blind Safe**: 색맹 시뮬레이터 테스트 (Deuteranopia, Protanopia)
- [ ] **Terminal Compatibility**: iTerm2, macOS Terminal, VS Code Terminal에서 테스트
- [ ] **Scan Test**: 3초 안에 핵심 메시지 파악 가능 (5명 테스트)
- [ ] **Long Text**: 200자 이상 텍스트에서 줄바꿈 올바름

### User Testing Protocol

**Scenario 1: Quick Scan**
- 3초 보여주고 핵심 메시지 recall
- 성공률 80% 이상 목표

**Scenario 2: Action Finding**
- "무엇을 해야 하나요?" 질문
- 조언 섹션을 10초 안에 찾는지 확인

**Scenario 3: Deep Reading**
- 전체 읽고 "어떤 느낌인가요?" 인터뷰
- 타로 테마 느껴지는지 확인

---

## Future Enhancements

### Phase 2: Interactive CLI

**Planned Features**:
- 색상 테마 선택 (Classic / Neon / Minimal)
- 폰트 크기 조정 (Small / Medium / Large)
- 애니메이션 효과 (타이핑 효과, fade-in)

### Phase 3: Rich Output

**Planned Features**:
- ASCII Art 타로 카드
- 그래프/차트 (과거-현재-미래 타임라인)
- QR 코드 (웹에서 자세히 보기)

---

## References

**Design System**:
- `/Users/sonjunhyek/works/zenga/apps/web/src/app/tarot/_design/tokens/tarot.css` (Web 색상 토큰 참조)
- ANSI Color Codes: [https://en.wikipedia.org/wiki/ANSI_escape_code](https://en.wikipedia.org/wiki/ANSI_escape_code)

**User Research**:
- Subtopic 05: Reading Quality Agent (정보 계층 요구사항)
- sim-001.json (실제 결과 데이터)

**Collaboration**:
- **ux-expert**: 정보 계층 구조 설계 협업
- **content-strategist**: 타로 브랜드 톤 협업

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-04 | Initial design system |

---

**Status**: ✅ Ready for Implementation
**Next Steps**:
1. JSON schema extension (architect-advisor)
2. CLI renderer implementation (content-strategist)
3. User testing (ux-expert)

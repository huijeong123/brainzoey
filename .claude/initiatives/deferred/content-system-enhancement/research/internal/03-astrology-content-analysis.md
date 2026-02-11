# 점성술 콘텐츠 하드코딩 분석

> **작성일**: 2026-02-01
> **Subtopic**: #03 점성술 콘텐츠 스키마 설계
> **목적**: 기존 Arcana 스키마 분석 및 점성술 콘텐츠 하드코딩 현황 파악

---

## 1. 기존 Arcana 콘텐츠 스키마 분석

### 1.1 파일 구조

```
src/app/tarot/
├── _docs/05-data/cards/          # 실제 JSON 콘텐츠
│   ├── major/
│   │   ├── 00_fool.json
│   │   ├── 01_magician.json
│   │   └── ... (22개)
│   ├── wands/
│   ├── cups/
│   ├── swords/
│   └── pentacles/
├── _data/cards/
│   ├── all-cards.ts              # Auto-generated imports
│   ├── types.ts                  # TypeScript types
│   └── index.ts                  # Public API
└── _lib/types/card.ts            # 기존 호환 타입
```

### 1.2 JSON 스키마 구조 (`00_fool.json` 예시)

```json
{
  "id": "00_fool",
  "number": 0,
  "suit": "major",
  "name": {
    "en": "The Fool",
    "ko": "바보"
  },
  "image": {
    "path": "/images/tarot/major/00_fool.webp",
    "alt": "The Fool - 바보"
  },
  "meta": {
    "element": "air",
    "astrology": "천왕성 (Uranus)",
    "keywords": ["새로운 시작", "순수함", ...]
  },
  "meanings": {
    "upright": {
      "core": "새로운 여정의 시작, 순수한 잠재력",
      "summary": "오... 바보 카드입니다.\n새로운 시작...",
      "message": "절벽 끝에 서 있는 젊은이가...",
      "points": ["새로운 시작...", ...],
      "soulMessage": "두려워 마! 첫 발만..."
    },
    "reversed": { ... }
  },
  "narrative": {
    "imageDescription": "절벽 끝에 서 있는...",
    "reflectionQuestions": ["지금 당신이..."],
    "relatedCards": [
      { "id": "21_world", "relation": "대극", "note": "..." }
    ],
    "sources": [
      { "title": "...", "url": "...", "lang": "en" }
    ]
  },
  "prompts": {
    "imageGeneration": "A young traveler..."
  },
  "_meta": {
    "version": "1.2.0",
    "createdAt": "2025-01-06T00:00:00Z",
    "updatedAt": "2026-01-23T02:33:23.461Z",
    "updatedBy": "inject-soul-messages.cjs"
  }
}
```

### 1.3 TypeScript 타입 시스템

**위치**: `src/app/tarot/_data/cards/types.ts`

```typescript
export interface TarotCardData {
  id: string
  number: number
  suit: Suit
  name: CardName          // { en: string, ko: string }
  image: CardImage        // { path: string, alt: string }
  meta: CardMeta          // { element, astrology, keywords }
  meanings: CardMeanings  // { upright, reversed }
  narrative: CardNarrative
  prompts: CardPrompts
  _meta: CardMetaInfo     // 버전 관리
}
```

**핵심 패턴**:
- 다국어 지원 (`name.en`, `name.ko`)
- 2-Layer 구조 (`summary` + `message`)
- 메타데이터 분리 (`_meta`)
- 타입 안전성 (TypeScript interfaces)

---

## 2. 점성술 콘텐츠 하드코딩 현황

### 2.1 Moon Phase 콘텐츠 (8개)

**위치**: `src/app/tarot/_lib/features/zodiac/utils/calculate-moon-phase.ts` (lines 25-61)

```typescript
const MOON_PHASE_DATA: Record<
  MoonPhase,
  { energy: string; tarotImplication: string }
> = {
  'New Moon': {
    energy: '시작, 의도 설정',
    tarotImplication: '새 프로젝트/시작 질문에 긍정적 해석',
  },
  'Waxing Crescent': {
    energy: '성장 시작, 행동 개시',
    tarotImplication: '작은 첫걸음 격려',
  },
  // ... 8개 위상
}
```

**문제점**:
- 코드 내부에 하드코딩
- 간단한 2개 필드만 (확장 불가)
- 상세 설명 부재
- 다국어 지원 없음

**필요 필드** (Arcana 수준 확장):
- `id`: `"new-moon"`, `"waxing-crescent"`, ...
- `name`: `{ en: "New Moon", ko: "초승달" }`
- `energy`: `"시작, 의도 설정"`
- `tarotImplication`: `"새 프로젝트/시작..."`
- `description`: 상세 설명 (스토리텔링)
- `keywords`: `["시작", "의도", "잠재력"]`
- `advice`: 구체적 조언
- `_meta`: 버전 관리

### 2.2 Element Compatibility 콘텐츠 (16개)

**위치**: `src/app/tarot/_lib/features/zodiac/constants/element-compatibility.ts` (lines 32-160)

```typescript
export const ELEMENT_COMPATIBILITY: ElementCompatibility[] = [
  {
    userElement: 'fire',
    todayElement: 'fire',
    score: 1.3,
    description: '열정이 배가되는 날',
    keyword: '확장',
  },
  // ... 16개 조합 (4×4)
]
```

**문제점**:
- 매우 짧은 설명 (한 줄)
- 키워드 1개만
- 타로 적용 컨텍스트 부재
- 사용자에게 보여주기 부적합 (AI 프롬프트용만)

**필요 필드**:
- `id`: `"fire-fire"`, `"fire-air"`, ...
- `userElement`: `"fire"`
- `todayElement`: `"fire"`
- `score`: `1.3`
- `energyLevel`: `"high"` | `"medium"` | `"low"` (computed)
- `keyword`: `"확장"`
- `summary`: `"열정이 배가되는 날"` (짧은 요약)
- `description`: 상세 설명 (스토리텔링)
- `tarotAdvice`: 타로 리딩 시 조언
- `keywords`: 추가 키워드 배열
- `_meta`: 버전 관리

### 2.3 Mercury Retrograde 콘텐츠 (2개)

**위치**: `src/app/tarot/_lib/features/zodiac/constants/mercury-retrograde.ts` (lines 95-99)

```typescript
export function getMercuryRetrogradeMessage(isRetrograde: boolean): string {
  return isRetrograde
    ? '⚠️ 현재 수성 역행 기간입니다. 소통 주의, 계약/결정 신중히.'
    : '✅ 수성이 순행 중입니다. 새로운 시작에 적합한 시기.'
}
```

**문제점**:
- 함수 내부에 하드코딩
- 이모지 포함 (콘텐츠 분리 필요)
- 상세 조언 부재

**필요 필드**:
- `id`: `"retrograde"`, `"prograde"`
- `status`: `"retrograde"` | `"prograde"`
- `name`: `{ en: "Mercury Retrograde", ko: "수성 역행" }`
- `message`: `"⚠️ 현재 수성 역행..."`
- `description`: 상세 설명
- `keywords`: `["소통 주의", "재검토", "과거"]`
- `tarotAdvice`: 타로 리딩 조언
- `advice`: 구체적 행동 지침
- `_meta`: 버전 관리

---

## 3. 스키마 설계 방향

### 3.1 Arcana 패턴 재사용

기존 Arcana 스키마의 장점:
1. **이중 레이어 구조**: 간단한 요약(`summary`) + 상세 스토리(`message`)
2. **다국어 지원**: `{ en: string, ko: string }`
3. **메타데이터 분리**: `_meta` 필드로 버전 관리
4. **타입 안전성**: TypeScript interfaces + Zod validation

### 3.2 점성술 콘텐츠 특화

차이점:
- **수량 차이**: Arcana 78개 vs 점성술 26개 (8 + 16 + 2)
- **구조 단순화**: 정방향/역방향 없음 (점성술은 단방향)
- **계산 로직 통합**: Moon Phase, Element는 계산 + 콘텐츠 조합

### 3.3 제안 디렉토리 구조

```
src/app/tarot/_docs/05-data/astrology/
├── moon-phases/
│   ├── new-moon.json
│   ├── waxing-crescent.json
│   ├── first-quarter.json
│   ├── waxing-gibbous.json
│   ├── full-moon.json
│   ├── waning-gibbous.json
│   ├── last-quarter.json
│   └── waning-crescent.json        (8개)
├── element-compatibility/
│   ├── fire-fire.json
│   ├── fire-air.json
│   ├── fire-earth.json
│   ├── fire-water.json
│   ├── earth-fire.json
│   ├── ...                         (16개)
│   └── water-water.json
└── mercury-retrograde/
    ├── retrograde.json
    └── prograde.json               (2개)
```

**Auto-generated imports** (Arcana 패턴):
```
src/app/tarot/_data/astrology/
├── all-astrology-content.ts       # Auto-generated
├── types.ts                       # TypeScript types
└── index.ts                       # Public API
```

---

## 4. 주요 결정 사항

### ✅ Decision 1: Arcana와 동일한 이중 레이어 구조 채택

**근거**:
- 기존 패턴 재사용으로 학습 비용 최소화
- SSG, Zod, Admin 파이프라인 재사용 가능
- 콘텐츠 일관성 유지

### ✅ Decision 2: JSON 파일 위치 `_docs/05-data/astrology/`

**근거**:
- 콘텐츠 종류별 격리 (cards vs astrology)
- 향후 확장성 확보 (numerology, runes 등)
- 기존 구조와 병렬 배치

### ✅ Decision 3: 계산 로직과 콘텐츠 분리

**기존**:
```typescript
// 계산 + 콘텐츠가 혼재
const phase = getMoonPhase(date)
const phaseData = MOON_PHASE_DATA[phase] // 하드코딩
```

**새 구조**:
```typescript
// 1. 계산 (기존 유지)
const phase = getMoonPhase(date) // 'New Moon'

// 2. 콘텐츠 로드 (새로 추가)
const content = getMoonPhaseContent(phase) // JSON에서 로드

// 3. AI 프롬프트 주입
const context = buildMoonPhaseContext(content)
```

---

## 5. 다음 단계

### 5.1 Zod 스키마 정의

- `MoonPhaseContentSchema`
- `ElementCompatibilityContentSchema`
- `MercuryRetrogradeContentSchema`

### 5.2 타입 정의

- TypeScript interfaces
- Branded types (필요 시)

### 5.3 마이그레이션 계획

기존 하드코딩 코드:
1. `MOON_PHASE_DATA` → JSON 파일로 이동
2. `ELEMENT_COMPATIBILITY` → JSON 파일로 이동
3. `getMercuryRetrogradeMessage()` → JSON 파일로 이동

새 함수:
- `getMoonPhaseContent(phase: MoonPhase): MoonPhaseContent`
- `getElementCompatibilityContent(userEl, todayEl): ElementCompatibilityContent`
- `getMercuryRetrogradeContent(status): MercuryRetrogradeContent`

---

## 6. 참고 파일 위치

### Arcana 시스템
- JSON 콘텐츠: `src/app/tarot/_docs/05-data/cards/`
- 타입 정의: `src/app/tarot/_data/cards/types.ts`
- Auto-generated: `src/app/tarot/_data/cards/all-cards.ts`
- Public API: `src/app/tarot/_data/cards/index.ts`

### 점성술 시스템 (현재 하드코딩)
- Moon Phase: `src/app/tarot/_lib/features/zodiac/utils/calculate-moon-phase.ts` (lines 25-61)
- Element: `src/app/tarot/_lib/features/zodiac/constants/element-compatibility.ts` (lines 32-160)
- Mercury: `src/app/tarot/_lib/features/zodiac/constants/mercury-retrograde.ts` (lines 95-99)

---

_이 분석을 기반으로 Subtopic #03의 상세 스키마 설계를 진행합니다._

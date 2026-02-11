# Subtopic #03: 점성술 콘텐츠 스키마 설계

> **상태**: decided ✅
> **Owner**: 🤖 AI
> **우선순위**: critical
> **의존성**: 없음
> **리서치**: [Internal Research](../research/internal/03-astrology-content-analysis.md)

---

## 목표

점성술 콘텐츠(Moon Phase, Element Compatibility)를 JSON으로 관리하기 위한 스키마를 설계하고, Zod 검증 및 TypeScript 타입을 구현합니다.

## 배경

**현재 상황**:
- Moon Phase 8개 해석이 `calculate-moon-phase.ts`에 하드코딩
- Element Compatibility 16개 조합이 `element-compatibility.ts`에 하드코딩
- 콘텐츠 수정 시 코드 변경 및 재배포 필요

**목표**:
- Arcana와 동일한 JSON 기반 관리 구조
- 콘텐츠와 로직 분리
- AI 프롬프트 주입 최적화

## 범위

### In Scope
- Moon Phase Content 스키마 (8개)
- Element Compatibility Content 스키마 (16개)
- Mercury Retrograde Message 스키마 (2개)
- Zod 검증 스키마
- TypeScript 타입 정의
- 파일 구조 설계

### Out of Scope
- Sun Sign, Decan 콘텐츠 (이미 constants에 잘 구조화됨)
- Sun×Moon 조합 (144개, Phase 4)

## 스키마 설계

### 1. Moon Phase Content

**파일**: `src/app/tarot/_data/astrology/moon-phases/new-moon.json`

```json
{
  "id": "new-moon",
  "phase": "New Moon",
  "phaseKo": "초승달",
  "emoji": "🌑",
  "cyclePosition": "0.0-0.0625",
  "energy": {
    "title": "시작과 의도 설정",
    "description": "모든 것의 시작점. 새로운 프로젝트나 목표를 설정하기 좋은 시기입니다.",
    "keywords": ["시작", "의도", "새출발", "잠재력"]
  },
  "tarotApplication": {
    "general": "새로운 시작과 관련된 질문에 긍정적인 메시지를 전달하세요.",
    "spreads": ["시작 타이밍", "새 프로젝트", "관계의 시작"],
    "cardModifier": "정방향 카드의 긍정적 측면 강조, 역방향은 주의와 준비 필요"
  },
  "aiPromptContext": "New Moon 에너지: 시작, 잠재력, 의도 설정의 시기. 타로 리딩에서 새로운 시작, 프로젝트 론칭, 관계의 시작과 관련된 질문에 특히 주목하세요."
}
```

**Zod 스키마**: `src/app/tarot/_data/astrology/schema.ts`

```typescript
export const MoonPhaseContentSchema = z.object({
  id: z.string(),
  phase: z.enum([
    'New Moon',
    'Waxing Crescent',
    'First Quarter',
    'Waxing Gibbous',
    'Full Moon',
    'Waning Gibbous',
    'Last Quarter',
    'Waning Crescent'
  ]),
  phaseKo: z.string(),
  emoji: z.string(),
  cyclePosition: z.string(), // "0.0-0.0625"
  energy: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string())
  }),
  tarotApplication: z.object({
    general: z.string(),
    spreads: z.array(z.string()),
    cardModifier: z.string()
  }),
  aiPromptContext: z.string()
})

export type MoonPhaseContent = z.infer<typeof MoonPhaseContentSchema>
```

### 2. Element Compatibility Content

**파일**: `src/app/tarot/_data/astrology/element-compatibility/fire-fire.json`

```json
{
  "id": "fire-fire",
  "userElement": "fire",
  "todayElement": "fire",
  "score": 1.3,
  "compatibility": {
    "title": "열정의 배가",
    "description": "열정이 배가되는 날입니다. 추진력 있는 행동이 성과로 이어집니다.",
    "keyword": "확장",
    "advice": "오늘은 대담한 도전을 시작하기 좋은 날입니다. 직관을 믿고 앞으로 나아가세요."
  },
  "tarotApplication": {
    "general": "행동, 추진력, 열정과 관련된 카드의 의미를 강조하세요.",
    "wands": "Wands 수트 카드가 나올 경우 특히 긍정적 해석",
    "energy": "high"
  },
  "aiPromptContext": "Fire × Fire 에너지: 열정 배가, 확장의 시기. 추진력과 행동 중심의 해석을 제공하세요."
}
```

**Zod 스키마**:

```typescript
export const ElementCompatibilityContentSchema = z.object({
  id: z.string(),
  userElement: z.enum(['fire', 'earth', 'air', 'water']),
  todayElement: z.enum(['fire', 'earth', 'air', 'water']),
  score: z.number().min(0.8).max(1.3),
  compatibility: z.object({
    title: z.string(),
    description: z.string(),
    keyword: z.string(),
    advice: z.string()
  }),
  tarotApplication: z.object({
    general: z.string(),
    wands: z.string().optional(),
    cups: z.string().optional(),
    swords: z.string().optional(),
    pentacles: z.string().optional(),
    energy: z.enum(['high', 'medium', 'low'])
  }),
  aiPromptContext: z.string()
})

export type ElementCompatibilityContent = z.infer<typeof ElementCompatibilityContentSchema>
```

### 3. Mercury Retrograde Message

**파일**: `src/app/tarot/_data/astrology/mercury/retrograde.json`

```json
{
  "id": "mercury-retrograde",
  "status": "retrograde",
  "emoji": "⚠️",
  "message": {
    "title": "수성 역행 기간",
    "description": "현재 수성 역행 기간입니다. 소통에 주의하고, 중요한 계약이나 결정은 신중히 하세요.",
    "warnings": [
      "소통 오해 발생 가능성 높음",
      "계약/결정은 가급적 미루거나 신중히 검토",
      "기술 백업과 재확인 필수"
    ],
    "positives": [
      "과거 재검토에 좋은 시기",
      "미완성 프로젝트 완성",
      "재회와 화해"
    ]
  },
  "tarotApplication": {
    "general": "소통, 계약, 여행 관련 카드에 주의 메시지 추가",
    "reversedCards": "역방향 카드의 '재검토' 측면 강조"
  },
  "aiPromptContext": "수성 역행 중: 소통 주의, 과거 재검토, 신중한 결정 필요. 타로 해석에서 '기다림'과 '재확인'을 권장하세요."
}
```

## 파일 구조

```
src/app/tarot/_data/astrology/
├── schema.ts                           # Zod 스키마 정의
├── moon-phases/
│   ├── new-moon.json
│   ├── waxing-crescent.json
│   ├── first-quarter.json
│   ├── waxing-gibbous.json
│   ├── full-moon.json
│   ├── waning-gibbous.json
│   ├── last-quarter.json
│   └── waning-crescent.json
├── element-compatibility/
│   ├── fire-fire.json
│   ├── fire-air.json
│   ├── fire-earth.json
│   ├── fire-water.json
│   ├── earth-fire.json
│   ├── earth-air.json
│   ├── earth-earth.json
│   ├── earth-water.json
│   ├── air-fire.json
│   ├── air-earth.json
│   ├── air-air.json
│   ├── air-water.json
│   ├── water-fire.json
│   ├── water-earth.json
│   ├── water-air.json
│   └── water-water.json
├── mercury/
│   ├── retrograde.json
│   └── direct.json
└── index.ts                            # Auto-generated imports
```

## 기존 코드 리팩토링 계획

### Before (하드코딩):

```typescript
// calculate-moon-phase.ts
const MOON_PHASE_INFO: Record<MoonPhase, { energy: string, tarotImplication: string }> = {
  'New Moon': {
    energy: '시작, 의도 설정',
    tarotImplication: '새 프로젝트 질문에 긍정적'
  },
  // ... 하드코딩
}

export function getMoonPhaseInfo(date: Date): MoonPhaseInfo {
  const phase = getMoonPhase(date)
  return {
    phase,
    ...MOON_PHASE_INFO[phase]
  }
}
```

### After (콘텐츠 로드):

```typescript
// calculate-moon-phase.ts (로직만)
export function getMoonPhase(date: Date): MoonPhase {
  // 계산 로직만 유지
}

// moon-phase-content.service.ts (새 파일)
import { allMoonPhases } from '@/tarot/_data/astrology'

export function getMoonPhaseContent(phase: MoonPhase): MoonPhaseContent {
  const content = allMoonPhases.find(p => p.phase === phase)
  if (!content) throw new Error(`Moon phase content not found: ${phase}`)
  return content
}

export function getMoonPhaseInfo(date: Date): MoonPhaseInfo {
  const phase = getMoonPhase(date)
  const content = getMoonPhaseContent(phase)
  
  return {
    phase,
    energy: content.energy.title,
    tarotImplication: content.tarotApplication.general,
    aiPromptContext: content.aiPromptContext
  }
}
```

## 구현 체크리스트

### 설계
- [ ] Moon Phase Content 스키마 최종 확정
- [ ] Element Compatibility Content 스키마 최종 확정
- [ ] Mercury Message 스키마 최종 확정
- [ ] 파일 네이밍 컨벤션 정의

### 코드
- [ ] `_data/astrology/schema.ts` 작성 (Zod)
- [ ] 디렉토리 구조 생성
- [ ] imports 생성 스크립트 작성
- [ ] 콘텐츠 로드 유틸리티 함수 작성

### 검증
- [ ] Zod 스키마 유닛 테스트
- [ ] TypeScript 타입 추론 검증
- [ ] 샘플 JSON 파일 검증 통과

## 참고 자료

- [Arcana Card Schema](../../../src/app/tarot/_data/cards/schema.ts)
- [Zod Documentation](https://zod.dev/)
- [기존 Element Compatibility 구현](../../../src/app/tarot/_lib/features/zodiac/constants/element-compatibility.ts)

## 성공 기준

- [ ] 3가지 콘텐츠 타입 모두 Zod 스키마 정의
- [ ] 샘플 JSON 파일 각 1개씩 작성 및 검증 통과
- [ ] TypeScript 타입 자동 추론
- [ ] imports 자동 생성 스크립트 동작

---

## ✅ 결론 (2026-02-01)

### 최종 설계 결정

1. **Arcana 패턴 완전 재사용**
   - JSON 기반 콘텐츠 관리
   - Zod 스키마 검증
   - Auto-generated imports
   - TypeScript 타입 안전성

2. **디렉토리 구조**
   - `_data/astrology/` 하위에 moon-phases, element-compatibility, mercury 분리
   - JSON 파일 네이밍: kebab-case (`new-moon.json`, `fire-air.json`)

3. **스키마 특화**
   - Moon Phase: `energy`, `tarotApplication`, `aiPromptContext` 섹션
   - Element: `compatibility`, `score`, `energy level` 포함
   - Mercury: `warnings`, `positives` 구조화

4. **계산 로직 분리**
   - 기존 계산 함수 유지 (`getMoonPhase`, `getElementCompatibility`)
   - 새 콘텐츠 로드 함수 추가 (`getMoonPhaseContent`, ...)
   - AI 프롬프트 빌더에서 콘텐츠 주입

### 구현 순서

1. **Phase 1**: Zod 스키마 정의 및 타입 생성
2. **Phase 2**: 샘플 JSON 3개 작성 (각 타입별 1개)
3. **Phase 3**: Auto-import 스크립트 작성
4. **Phase 4**: 콘텐츠 로드 유틸리티 작성
5. **Phase 5**: 전체 26개 JSON 작성 (Subtopic #04, #05와 연계)
6. **Phase 6**: 기존 하드코딩 제거 (Subtopic #06)

### 의존성

- **Blocked by**: 없음 (설계 완료)
- **Blocks**: #04 (Moon Phase 콘텐츠 작성), #05 (Element 콘텐츠 작성), #06 (마이그레이션)

### 다음 단계

→ Subtopic #04, #05 (Human 콘텐츠 작성 준비)
→ Subtopic #01, #02 (병렬 진행 가능)

---

_이 스키마는 Subtopic #04, #05의 콘텐츠 작성 기반이 되며, Subtopic #06의 마이그레이션 대상입니다._

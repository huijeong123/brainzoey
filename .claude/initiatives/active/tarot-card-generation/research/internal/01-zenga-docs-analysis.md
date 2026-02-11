# zenga _docs 분석 리포트

> **Source**: `src/app/tarot/_docs` (프로젝트 내부)
> **Date**: 2026-02-03
> **Purpose**: 타로 카드 이미지 생성 파이프라인을 위한 기존 자료 분석

---

## 요약

zenga 프로젝트의 `_docs` 폴더에서 **타로 카드 이미지 생성에 직접 활용 가능한 완성된 자료**를 발견했습니다.

| 항목 | 상태 | 위치 |
|-----|------|------|
| 78장 카드 데이터 (JSON) | ✅ 완성 | `05-data/cards/` |
| 이미지 생성 프롬프트 | ✅ 78장 모두 존재 | 각 카드의 `prompts.imageGeneration` |
| 이미지 설명 | ✅ 상세 설명 포함 | 각 카드의 `narrative.imageDescription` |
| 디자인 시스템 | ✅ 완성 | `01-design/visual.md` |
| 서비스 원칙 | ✅ 완성 | `01-design/principles.md` |

---

## 1. 카드 데이터 구조

### 1.1 파일 구조

```
05-data/cards/
├── index.json        # 전체 카드 인덱스
├── major/            # 대아르카나 22장 (0-21)
├── wands/            # 완드 14장 (Fire)
├── cups/             # 컵 14장 (Water)
├── swords/           # 검 14장 (Air)
└── pentacles/        # 펜타클 14장 (Earth)
```

### 1.2 카드 분류

| 분류 | 카드 수 | 번호 범위 | 원소 |
|-----|--------|---------|------|
| Major Arcana | 22장 | 0-21 | Mixed |
| Wands | 14장 | 1-14 | Fire 🔥 |
| Cups | 14장 | 1-14 | Water 💧 |
| Swords | 14장 | 1-14 | Air 🌬️ |
| Pentacles | 14장 | 1-14 | Earth 🌍 |
| **Total** | **78장** | | |

### 1.3 JSON 스키마 (이미지 생성 관련 필드)

```typescript
interface TarotCardData {
  id: string;                    // "00_fool", "01_wand" 형식
  name: {
    en: string;                  // 영문 이름
    ko: string;                  // 한글 이름
  };
  image: {
    path: string;                // 출력 경로 (예: "/images/tarot/major/00_fool.webp")
    alt: string;                 // 대체 텍스트
  };
  meta: {
    element: 'air' | 'fire' | 'water' | 'earth';
    keywords: string[];          // 핵심 키워드
  };
  narrative: {
    imageDescription: string;    // 🔑 이미지 상세 설명 (한글)
  };
  prompts: {
    imageGeneration: string;     // 🔑 이미지 생성 프롬프트 (영문)
  };
}
```

---

## 2. 기존 프롬프트 분석

### 2.1 프롬프트 구조 패턴

분석된 프롬프트들의 공통 구조:

```
[주체/인물] + [자세/동작] + [의상/소품] + [배경/환경] + [스타일] + [색상/분위기]
```

### 2.2 샘플 프롬프트

**The Fool (00_fool)**
```
A young traveler standing at the edge of a cliff, wearing colorful
medieval clothing, holding a white rose, carrying a small bundle on
a stick over shoulder, a small white dog jumping at their feet,
mountains in the background, bright sun in the sky, art nouveau style,
golden and warm colors, mystical atmosphere
```

**The Magician (01_magician)**
```
A robed magician standing at a table with four elemental tools
(wand, cup, sword, pentacle), one hand raised to the sky holding a wand,
the other pointing down to earth, infinity symbol above head, red cloak
and white robe, roses and lilies surrounding, golden mystical background,
art nouveau style
```

**Ace of Cups (01_cup)**
```
A hand emerging from clouds holding a golden chalice, five streams of
water overflowing from the cup into a lotus pond below, white dove
descending with a wafer toward the cup, water lilies floating on the pond,
divine and emotional atmosphere, art nouveau style, soft blue and golden tones
```

### 2.3 공통 스타일 요소

| 요소 | 값 | 일관성 |
|-----|-----|-------|
| Art Style | `art nouveau style` | ✅ 일관 |
| Primary Color | Golden tones | 🟡 대부분 |
| Atmosphere | Mystical | ✅ 일관 |
| Color Mode | Warm/Soft tones | 🟡 카드별 다름 |

### 2.4 개선 포인트

1. **일관성 부족**: 색상 표현이 카드마다 다름 (`golden and warm colors` vs `soft blue and golden tones`)
2. **스타일 키워드 부족**: "art nouveau style"만 사용, 더 구체적인 스타일 지정 필요
3. **해상도/비율 미지정**: 카드 비율(2:3) 정보가 프롬프트에 포함되지 않음
4. **테두리/프레임 미포함**: 카드 테두리 디자인이 프롬프트에 없음

---

## 3. 디자인 시스템

### 3.1 Visual Style (01-design/visual.md)

**Art Direction**: 클림트(Klimt) + 애니메이션 융합

- **Gold leaf patterns**: 황금빛 장식 요소
- **Art nouveau**: 유기적인 곡선과 식물 모티프
- **Byzantine mosaic**: 기하학적 패턴
- **Jewel tones**: 깊고 풍부한 보석 색상

### 3.2 Color Palette

**Background**
| Name | Hex | Usage |
|------|-----|-------|
| Deep Night | `#0A0A0F` | 페이지 배경 |
| Midnight | `#14141F` | 카드/패널 배경 |

**Gold Accent**
| Name | Hex | Usage |
|------|-----|-------|
| Antique Gold | `#C4A962` | 주요 강조 |
| Warm Gold | `#D4B96C` | 호버 상태 |
| Pale Gold | `#E8D9A0` | 테두리 |

**Suit Colors (Jewel Tones)**
| Suit | Element | Color | Hex |
|------|---------|-------|-----|
| Wands | Fire | Amber | `#F59E0B` |
| Cups | Water | Sapphire | `#3B82F6` |
| Swords | Air | Amethyst | `#8B5CF6` |
| Pentacles | Earth | Emerald | `#10B981` |
| Major | - | Gold | `#C4A962` |

### 3.3 Card Display

**Aspect Ratio**: 2:3 (width:height)

```typescript
const cardSizes = {
  sm: { width: 80, height: 120 },
  md: { width: 120, height: 180 },
  lg: { width: 160, height: 240 },
  xl: { width: 240, height: 360 },
};
```

**Front Structure**
```
┌──────────────────────────┐
│  ╔══════════════════╗   │ ← gold border
│  ║                  ║   │
│  ║    AI 생성       ║   │
│  ║     이미지       ║   │
│  ║                  ║   │
│  ╚══════════════════╝   │
│    ── 카드 이름 ──       │
└──────────────────────────┘
```

---

## 4. 서비스 포지셔닝

### 4.1 Vision

> "타로는 점술이 아닌, 구조화된 자기 대화입니다."

- 신비주의를 배제하고, 심리학적 프레임으로 접근
- 사용자가 카드를 통해 **자신의 무의식적 인식을 표면화**하도록 돕는 도구

### 4.2 이미지 스타일 방향

| 요소 | 방향 |
|-----|------|
| 톤 | 신비롭지만 모호하지 않음 |
| 접근 | 성찰 도구로서의 타로 |
| 스타일 | 클래식하면서도 현대적 |
| 테마 | Dark Only (어둠 속의 신비) |

---

## 5. 파이프라인 설계를 위한 핵심 인사이트

### 5.1 Input으로 활용 가능한 데이터

1. **`prompts.imageGeneration`**: 기존 프롬프트 (영문)
2. **`narrative.imageDescription`**: 상세 이미지 설명 (한글) → 프롬프트 강화 가능
3. **`meta.element`**: 원소 정보 → Suit별 색상 자동 매핑
4. **`meta.keywords`**: 키워드 → 프롬프트 보강

### 5.2 필요한 추가 작업

1. **프롬프트 표준화**
   - 일관된 스타일 키워드 세트 정의
   - Suit별 색상 팔레트 적용 규칙
   - 카드 비율(2:3) 및 테두리 포함

2. **생성 파이프라인**
   - 프롬프트 템플릿 + 카드별 변수 조합
   - 품질 검증 체크리스트
   - 배치 생성 워크플로우

3. **Output 경로**
   - `public/images/tarot/{suit}/{id}.webp`
   - 해상도: 최소 512x768 (2:3 비율)

---

## 6. 다음 단계

1. **API/도구 리서치**: DALL-E, Midjourney, Stable Diffusion, Flux 비교 분석
2. **프롬프트 표준화**: 기존 프롬프트 개선 및 템플릿화
3. **소규모 실험**: 3-5장 카드로 프롬프트/모델 조합 테스트

---

## References

- [zenga _docs 전체 구조](src/app/tarot/_docs)
- [카드 데이터 overview](src/app/tarot/_docs/05-data/overview.md)
- [비주얼 디자인 가이드](src/app/tarot/_docs/01-design/visual.md)
- [디자인 원칙](src/app/tarot/_docs/01-design/principles.md)

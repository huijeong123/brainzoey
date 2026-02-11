# Subtopic 01: 타로 카드 구조 및 디자인 레퍼런스 조사

> **Status**: done
> **Owner**: 🤖 AI
> **Category**: reference-collection
> **Priority**: high
> **Updated**: 2026-02-04

---

## 목표

78장 타로 카드의 구조를 분석하고, zenga 프로젝트 내 기존 자료를 조사하여 이미지 생성 파이프라인의 기초 데이터를 확보한다.

---

## 리서치 결과 요약

### 핵심 발견

zenga 프로젝트의 `_docs` 폴더에서 **이미지 생성에 직접 활용 가능한 완성된 자료**를 발견했습니다.

| 항목 | 상태 | 위치 |
|-----|------|------|
| 78장 카드 데이터 (JSON) | ✅ 완성 | `05-data/cards/` |
| 이미지 생성 프롬프트 | ✅ 78장 모두 존재 | 각 카드의 `prompts.imageGeneration` |
| 이미지 설명 | ✅ 상세 설명 포함 | 각 카드의 `narrative.imageDescription` |
| 디자인 시스템 | ✅ 완성 | `01-design/visual.md` |

### 카드 분류

| 분류 | 카드 수 | 번호 범위 | 원소 |
|-----|--------|---------|------|
| Major Arcana | 22장 | 0-21 | Mixed |
| Wands | 14장 | 1-14 | Fire 🔥 |
| Cups | 14장 | 1-14 | Water 💧 |
| Swords | 14장 | 1-14 | Air 🌬️ |
| Pentacles | 14장 | 1-14 | Earth 🌍 |
| **Total** | **78장** | | |

### 디자인 시스템 분석

**Art Direction**: 클림트(Klimt) + 애니메이션 융합

- **Gold leaf patterns**: 황금빛 장식 요소
- **Art nouveau**: 유기적인 곡선과 식물 모티프
- **Byzantine mosaic**: 기하학적 패턴
- **Jewel tones**: 깊고 풍부한 보석 색상

**Aspect Ratio**: 2:3 (width:height)

**Suit별 색상 (Jewel Tones)**:

| Suit | Element | Color | Hex |
|------|---------|-------|-----|
| Wands | Fire | Amber | `#F59E0B` |
| Cups | Water | Sapphire | `#3B82F6` |
| Swords | Air | Amethyst | `#8B5CF6` |
| Pentacles | Earth | Emerald | `#10B981` |
| Major | - | Gold | `#C4A962` |

### 기존 프롬프트 패턴

분석된 프롬프트들의 공통 구조:

```
[주체/인물] + [자세/동작] + [의상/소품] + [배경/환경] + [스타일] + [색상/분위기]
```

**공통 스타일 요소**:

| 요소 | 값 | 일관성 |
|-----|-----|-------|
| Art Style | `art nouveau style` | ✅ 일관 |
| Primary Color | Golden tones | 🟡 대부분 |
| Atmosphere | Mystical | ✅ 일관 |
| Color Mode | Warm/Soft tones | 🟡 카드별 다름 |

---

## 핵심 인사이트

### 파이프라인 Input으로 활용 가능

1. **`prompts.imageGeneration`**: 기존 프롬프트 (영문)
2. **`narrative.imageDescription`**: 상세 이미지 설명 (한글) → 프롬프트 강화 가능
3. **`meta.element`**: 원소 정보 → Suit별 색상 자동 매핑
4. **`meta.keywords`**: 키워드 → 프롬프트 보강

### 개선 포인트

1. **일관성 부족**: 색상 표현이 카드마다 다름 → 표준화 필요
2. **스타일 키워드 부족**: "art nouveau style"만 사용 → 더 구체적인 스타일 지정 필요
3. **해상도/비율 미지정**: 카드 비율(2:3) 정보가 프롬프트에 포함되지 않음
4. **테두리/프레임 미포함**: 카드 테두리 디자인이 프롬프트에 없음

---

## 다음 단계

1. **API/도구 리서치**: DALL-E, Midjourney, Stable Diffusion, Flux 비교 분석 → Subtopic 02
2. **프롬프트 표준화**: 기존 프롬프트 개선 및 템플릿화 → Subtopic 04
3. **소규모 실험**: 3-5장 카드로 프롬프트/모델 조합 테스트 → Subtopic 04

---

## Artifacts

- [research/internal/01-zenga-docs-analysis.md](../research/internal/01-zenga-docs-analysis.md)

---

## 결론

✅ zenga 프로젝트에는 이미 78장 카드의 프롬프트와 디자인 시스템이 완성되어 있어, 이미지 생성 파이프라인 구축의 핵심 기초 자료로 활용할 수 있습니다.

다음 단계로 이미지 생성 API/도구를 리서치하여 최적의 기술 스택을 선정해야 합니다.

# 프롬프트 엔지니어링 실험 (소규모)

> **Subtopic**: 04
> **Date**: 2026-02-04
> **Purpose**: 3-5장 카드로 프롬프트, 모델, 파라미터 조합 테스트 및 평가

---

## 요약

78장 전체 생성 전에 소규모 실험을 통해:
1. **프롬프트 템플릿 검증**
2. **모델 선택 확정** (Flux 2 vs Imagen 4)
3. **파라미터 최적화**
4. **스타일 일관성 확인**

---

## 1. 실험 대상 카드 선정 (5장)

### 선정 기준
- 다양한 복잡도
- Suit별 골고루 (Major + 4 Suits)
- 기존 프롬프트 품질 다양

### 선정된 카드

| ID | 이름 | Suit | 복잡도 | 선정 이유 |
|----|------|------|-------|----------|
| **00_fool** | The Fool | Major | 중간 | 대표적인 카드, 인물+배경+소품 |
| **01_magician** | The Magician | Major | 높음 | 4가지 원소 도구, 상징 많음 |
| **01_wand** | Ace of Wands | Wands (Fire) | 낮음 | 단순 구성, Fire 원소 테스트 |
| **05_cup** | Five of Cups | Cups (Water) | 중간 | 감정 표현, Water 원소 |
| **knight_sword** | Knight of Swords | Swords (Air) | 높음 | 동적 동작, Air 원소, 말 |

---

## 2. 프롬프트 템플릿 설계

### 2.1 기존 프롬프트 문제점

1. **일관성 부족**: 색상 표현이 카드마다 다름
2. **스타일 키워드 부족**: "art nouveau style"만 사용
3. **해상도/비율 미지정**: 2:3 비율 정보 없음
4. **테두리 미포함**: 골드 테두리 디자인 없음

### 2.2 개선된 프롬프트 구조

```
[Core Elements] + [Style Direction] + [Color Palette] + [Technical Specs] + [Frame]
```

#### 템플릿 A: Flux 2 최적화

```
Tarot card illustration of {subject}, {pose/action}, {objects/symbols},
{background}, {atmosphere}.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: {suit_color_primary} with antique gold (#C4A962) accents,
deep midnight background (#14141F), warm gold highlights (#D4B96C).

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with {suit} symbols.

Mood: {mood_keywords}.
```

#### 템플릿 B: Imagen 4 최적화

```
A tarot card featuring {subject} in {pose/action}, holding {objects},
surrounded by {environment}.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style with
organic flowing lines, Byzantine geometric patterns, rich jewel tones.

Visual elements: Elaborate gold leaf decorations, intricate floral motifs,
{suit}-themed ornamental border, {element} symbolic imagery.

Color scheme: Dominated by {suit_color} ({hex}), complemented by antique gold
(#C4A962), set against deep midnight blue (#14141F) background.

Composition: Vertical 2:3 tarot card format, subject centered, ornate golden
frame with corner decorations, suit symbol at top and bottom.

Atmosphere: {atmosphere_description}.
```

### 2.3 Suit별 Color Mapping

| Suit | Element | Primary Color | Hex | Secondary |
|------|---------|---------------|-----|-----------|
| **Major** | Mixed | Antique Gold | #C4A962 | Pale Gold #E8D9A0 |
| **Wands** | Fire 🔥 | Amber | #F59E0B | Golden Orange |
| **Cups** | Water 💧 | Sapphire | #3B82F6 | Deep Blue |
| **Swords** | Air 🌬️ | Amethyst | #8B5CF6 | Purple Violet |
| **Pentacles** | Earth 🌍 | Emerald | #10B981 | Forest Green |

---

## 3. 실험 조합

### 3.1 변수

| 변수 | 옵션 |
|-----|------|
| **모델** | Flux 2 Dev, Flux 2 Max, Imagen 4 |
| **프롬프트** | 템플릿 A (Flux 최적화), 템플릿 B (Imagen 최적화) |
| **해상도** | 512×768, 768×1152, 1024×1536 |
| **Seed** | 고정 (재현성 확보) |

### 3.2 실험 매트릭스 (5장 × 6 조합 = 30장)

| 카드 | 조합 1 | 조합 2 | 조합 3 | 조합 4 | 조합 5 | 조합 6 |
|-----|--------|--------|--------|--------|--------|--------|
| 00_fool | Flux2 Dev + A + 768 | Flux2 Max + A + 1024 | Imagen4 + B + 768 | Flux2 Dev + B + 768 | Flux2 Max + A + 768 | Imagen4 + B + 1024 |
| 01_magician | 동일 조합 반복 | ... | ... | ... | ... | ... |
| 01_wand | ... | ... | ... | ... | ... | ... |
| 05_cup | ... | ... | ... | ... | ... | ... |
| knight_sword | ... | ... | ... | ... | ... | ... |

**총 생성 비용 예상**:
- Flux 2: $0.03/img × 20장 = $0.60
- Imagen 4: ~$0.04/img × 10장 = $0.40
- **합계**: ~$1.00

---

## 4. 평가 기준

### 4.1 정량 평가

| 기준 | 척도 | 가중치 |
|-----|------|-------|
| **프롬프트 충실도** | 1-5 (요소 얼마나 포함?) | 30% |
| **스타일 일관성** | 1-5 (클림트+Art Nouveau) | 30% |
| **기술적 품질** | 1-5 (해상도, 노이즈) | 20% |
| **색상 정확도** | 1-5 (Suit 컬러 팔레트) | 20% |

**총점**: 5점 만점

### 4.2 정성 평가

| 기준 | 확인 사항 |
|-----|----------|
| **상징 정확성** | 타로 고유 상징이 올바르게 표현되었나? |
| **분위기** | "신비롭지만 모호하지 않음" 달성? |
| **테두리** | 골드 테두리가 자연스럽게 표현되었나? |
| **일관성** | 5장이 같은 덱처럼 보이는가? |

### 4.3 비교 분석

**모델별**:
- Flux 2 Dev vs Max: 품질 차이 vs 비용 차이
- Flux 2 vs Imagen 4: 스타일 제어 vs 디테일

**프롬프트별**:
- 템플릿 A vs B: 어느 구조가 더 효과적?

**해상도별**:
- 768 vs 1024 vs 1536: 최소 필요 해상도 결정

---

## 5. 실험 실행 계획

### 5.1 API 준비

**Flux 2** (fal.ai):
1. 계정 생성: [fal.ai](https://fal.ai/)
2. API 키 발급
3. 크레딧 충전 ($5-10)

**Imagen 4** (Google Vertex AI):
1. GCP 프로젝트 생성
2. Vertex AI API 활성화
3. 서비스 계정 인증 설정

### 5.2 실행 스크립트 구조

```typescript
// 실험 실행 스크립트 (예시)
interface ExperimentConfig {
  card: CardData;
  model: 'flux2-dev' | 'flux2-max' | 'imagen4';
  promptTemplate: 'A' | 'B';
  resolution: '512x768' | '768x1152' | '1024x1536';
  seed: number; // 고정값 (예: 42)
}

async function runExperiment(config: ExperimentConfig) {
  const prompt = generatePrompt(config.card, config.promptTemplate);
  const image = await generateImage({
    model: config.model,
    prompt,
    width: config.resolution.split('x')[0],
    height: config.resolution.split('x')[1],
    seed: config.seed,
  });

  await saveResult({
    ...config,
    imagePath: `experiments/results/${config.card.id}_${config.model}_${config.promptTemplate}_${config.resolution}.png`,
    prompt,
  });
}
```

### 5.3 실행 순서

1. **00_fool 단일 테스트** (6조합)
   - 모든 조합 빠르게 생성
   - 결과 확인 후 조정

2. **나머지 4장 배치 생성**
   - 최적 조합 2-3개 선정
   - 모든 카드에 동일 조합 적용

3. **평가 및 분석**
   - 정량/정성 평가 수행
   - 최종 모델 및 템플릿 확정

---

## 6. 결과 정리

### 6.1 생성 이미지 저장 구조

```
experiments/
├── results/
│   ├── 00_fool_flux2dev_A_768x1152.png
│   ├── 00_fool_flux2max_A_1024x1536.png
│   ├── 00_fool_imagen4_B_768x1152.png
│   ├── ...
│   └── metadata.json
└── analysis/
    ├── evaluation-scores.csv
    ├── comparison-grid.png (5×6 비교 그리드)
    └── final-recommendation.md
```

### 6.2 metadata.json 스키마

```json
{
  "experimentId": "prompt-eng-001",
  "date": "2026-02-04",
  "totalImages": 30,
  "totalCost": 1.0,
  "results": [
    {
      "imagePath": "00_fool_flux2dev_A_768x1152.png",
      "card": "00_fool",
      "model": "flux2-dev",
      "promptTemplate": "A",
      "resolution": "768x1152",
      "seed": 42,
      "prompt": "...",
      "scores": {
        "promptFidelity": 4.5,
        "styleConsistency": 4.0,
        "technicalQuality": 4.5,
        "colorAccuracy": 4.0,
        "total": 4.25
      },
      "notes": "골드 테두리가 자연스럽게 표현됨. Fire 원소 강조 잘 됨."
    }
  ]
}
```

---

## 7. 다음 단계 (실험 완료 후)

### 성공 시나리오
- **모델 확정**: Flux 2 Dev 또는 Max
- **프롬프트 템플릿 확정**: A 또는 B 또는 하이브리드
- **해상도 확정**: 최소 768×1152 또는 1024×1536
- → **Subtopic 05로 진행**: 파이프라인 아키텍처 설계

### 실패/불만족 시나리오
- 추가 프롬프트 엔지니어링 필요
- LoRA 학습 필요 (레퍼런스 이미지 수집)
- 다른 모델 탐색 (Stable Diffusion 3.5)

---

## 8. 체크리스트

**실행 전**:
- [ ] fal.ai 계정 생성 및 크레딧 충전
- [ ] (선택) Vertex AI 설정
- [ ] 5장 카드 데이터 추출 (JSON에서)
- [ ] 프롬프트 템플릿 A, B 최종 검토
- [ ] Seed 값 결정 (예: 42)

**실행 중**:
- [ ] 00_fool 6조합 생성 (파일럿)
- [ ] 초기 결과 확인 후 조정
- [ ] 나머지 4장 배치 생성
- [ ] metadata.json 자동 기록

**실행 후**:
- [ ] 정량 평가 (점수 매기기)
- [ ] 정성 평가 (노트 작성)
- [ ] 비교 그리드 이미지 생성
- [ ] 최종 추천안 문서 작성
- [ ] state.json 업데이트 (status: done)

---

## References

- [기존 프롬프트 분석](../research/internal/01-zenga-docs-analysis.md#2-기존-프롬프트-분석)
- [디자인 시스템 색상](../research/internal/01-zenga-docs-analysis.md#32-color-palette)
- [Flux 2 가이드](../research/external/02-image-generation-api-research.md#4-flux-black-forest-labs)
- [Imagen 4 특성](../research/external/03-extended-research.md#11-imagen-4)
- [프롬프트 템플릿](./prompt-templates.md)
- [평가 기준 상세](./evaluation-criteria.md)

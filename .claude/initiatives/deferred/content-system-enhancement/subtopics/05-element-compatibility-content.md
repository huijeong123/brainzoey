# Subtopic #05: Element Compatibility 콘텐츠 작성

> **상태**: decided ✅
> **Owner**: 👤 Human
> **우선순위**: medium
> **의존성**: #03 (스키마 설계 완료 후)

---

## 목표

16가지 원소 궁합 조합에 대한 해석 콘텐츠를 JSON 파일로 작성합니다.

## 배경

**참고 자료**:
- [Element Compatibility Theory](../../../../_docs/03-features/astrology/research.md#원소-궁합-이론)
- 기존 하드코딩 데이터: `element-compatibility.ts` ELEMENT_COMPATIBILITY

**작성 원칙**:
- 전통 점성술 이론 기반
- 긍정적/건설적 표현 (긴장도 성장의 기회로)
- 실용적 조언 포함

## 작성 대상 (16개)

| 조합 | 점수 | 키워드 | 에너지 레벨 |
|------|------|--------|------------|
| Fire × Fire | 1.3 | 확장 | high |
| Fire × Air | 1.2 | 실행 | high |
| Fire × Earth | 0.9 | 조율 | low |
| Fire × Water | 0.8 | 절제 | low |
| Earth × Fire | 0.9 | 균형 | low |
| Earth × Air | 0.9 | 계획 | low |
| Earth × Earth | 1.2 | 안정 | high |
| Earth × Water | 1.2 | 조화 | high |
| Air × Fire | 1.2 | 연결 | high |
| Air × Earth | 0.9 | 조율 | low |
| Air × Air | 1.3 | 소통 | high |
| Air × Water | 0.9 | 조율 | low |
| Water × Fire | 0.8 | 긴장 | low |
| Water × Earth | 1.2 | 조화 | high |
| Water × Air | 0.9 | 균형 | low |
| Water × Water | 1.3 | 교류 | high |

## 작성 가이드

### 각 JSON 파일에 포함할 내용

1. **score**: 궁합 점수 (0.8 ~ 1.3)
2. **compatibility.title**: 궁합 제목 (2-4단어)
3. **compatibility.description**: 오늘의 에너지 설명 (1-2문장)
4. **compatibility.keyword**: 핵심 키워드 (1단어)
5. **compatibility.advice**: 실용적 조언 (1-2문장)
6. **tarotApplication.general**: 타로 해석 가이드 (1문장)
7. **tarotApplication.[suit]**: 각 수트별 추가 조언 (선택적)
8. **tarotApplication.energy**: 에너지 레벨 (high/medium/low)
9. **aiPromptContext**: AI 프롬프트용 요약 (1문장)

### 예시: Fire × Fire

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
    "advice": "오늘은 대담한 도전을 시작하기 좋은 날입니다. 직관을 믿고 앞으로 나아가세요. 단, 지나친 성급함은 주의하세요."
  },
  "tarotApplication": {
    "general": "행동, 추진력, 열정과 관련된 카드의 의미를 강조하세요.",
    "wands": "Wands 수트 카드가 나올 경우 특히 긍정적으로 해석합니다. 창의성과 리더십이 빛을 발하는 날입니다.",
    "energy": "high"
  },
  "aiPromptContext": "Fire × Fire 에너지: 열정 배가, 확장의 시기. 추진력과 행동 중심의 해석을 제공하세요. Wands 수트와 강한 시너지."
}
```

### 예시: Fire × Water (긴장)

```json
{
  "id": "fire-water",
  "userElement": "fire",
  "todayElement": "water",
  "score": 0.8,
  "compatibility": {
    "title": "열정과 감정의 긴장",
    "description": "감정을 다스려야 하는 날입니다. 충동적 결정을 피하고 한 박자 쉬어가세요.",
    "keyword": "절제",
    "advice": "감정과 직관 사이에서 균형을 찾으세요. 중요한 결정은 하루 정도 시간을 두고 생각해보는 것이 좋습니다."
  },
  "tarotApplication": {
    "general": "감정 조절, 인내, 신중함을 강조하세요. 역방향 카드도 긍정적 의미로 재해석 가능합니다.",
    "wands": "Wands 수트는 '행동 전 생각'을 권장합니다.",
    "cups": "Cups 수트는 '감정 인정 후 행동'을 조언합니다.",
    "energy": "low"
  },
  "aiPromptContext": "Fire × Water 에너지: 긴장, 절제 필요. 감정과 행동 사이의 균형을 조언하세요. 신중함을 강조."
}
```

## 작성 체크리스트

### Fire × Element (4개)
- [ ] fire-fire.json
- [ ] fire-air.json
- [ ] fire-earth.json
- [ ] fire-water.json

### Earth × Element (4개)
- [ ] earth-fire.json
- [ ] earth-air.json
- [ ] earth-earth.json
- [ ] earth-water.json

### Air × Element (4개)
- [ ] air-fire.json
- [ ] air-earth.json
- [ ] air-air.json
- [ ] air-water.json

### Water × Element (4개)
- [ ] water-fire.json
- [ ] water-earth.json
- [ ] water-air.json
- [ ] water-water.json

### 검증
- [ ] Zod 검증 통과 (16개 파일)
- [ ] 점수 범위 확인 (0.8 ~ 1.3)
- [ ] 에너지 레벨 일관성 (score >= 1.2 → high, <= 0.9 → low)
- [ ] 리뷰 및 최종 승인

## 파일 위치

```
src/app/tarot/_data/astrology/element-compatibility/
├── fire-fire.json
├── fire-air.json
├── fire-earth.json
├── fire-water.json
├── earth-fire.json
├── earth-air.json
├── earth-earth.json
├── earth-water.json
├── air-fire.json
├── air-earth.json
├── air-air.json
├── air-water.json
├── water-fire.json
├── water-earth.json
├── water-air.json
└── water-water.json
```

## 검증 방법

```bash
# Zod 스키마 검증
npm run validate:astrology-content

# 점수 범위 검증
node -e "
const fs = require('fs');
const files = fs.readdirSync('./src/app/tarot/_data/astrology/element-compatibility');
files.forEach(file => {
  const content = JSON.parse(fs.readFileSync(`./src/app/tarot/_data/astrology/element-compatibility/${file}`));
  if (content.score < 0.8 || content.score > 1.3) {
    console.error(`❌ ${file}: score out of range (${content.score})`);
  } else {
    console.log(`✅ ${file}: score OK (${content.score})`);
  }
});
"
```

## 성공 기준

- [ ] 16개 JSON 파일 모두 작성 완료
- [ ] Zod 검증 통과
- [ ] 점수와 에너지 레벨 일관성 확인
- [ ] 긍정적/건설적 표현 사용
- [ ] 실용적 조언 포함

---

## ✅ 결론 (2026-02-01)

### 최종 작업 가이드

1. **작성 대상**: 16개 Element Compatibility JSON 파일
2. **스키마 기반**: Subtopic #03에서 정의한 `ElementCompatibilityContentSchema`
3. **참고 자료**: 기존 하드코딩 데이터 (`element-compatibility.ts`)
4. **작성 원칙**: 전통 점성술 이론, 긍정적/건설적 표현, 실용적 조언

### Human 작업 범위

- JSON 파일 16개 작성 (4×4 조합)
- 점수 범위 (0.8 ~ 1.3) 준수
- 에너지 레벨 일관성 (score >= 1.2 → high, <= 0.9 → low)
- Zod 검증 통과 확인

### 의존성

- **Blocked by**: #03 (스키마 설계 완료)
- **Blocks**: #06 (마이그레이션은 이 콘텐츠가 있어야 가능)

### 다음 단계

→ PRD 생성 후, Human이 콘텐츠 작성

---

_이 콘텐츠는 Subtopic #06에서 기존 `element-compatibility.ts`의 하드코딩 배열을 대체합니다._

# Subtopic #04: Moon Phase 콘텐츠 작성

> **상태**: decided ✅
> **Owner**: 👤 Human
> **우선순위**: medium
> **의존성**: #03 (스키마 설계 완료 후)

---

## 목표

8가지 달 위상에 대한 해석 콘텐츠를 JSON 파일로 작성합니다.

## 배경

**참고 자료**:
- [Astrology Interpretation Guide](../../../../_docs/03-features/astrology/interpretation.md)
- 기존 하드코딩 데이터: `calculate-moon-phase.ts` MOON_PHASE_INFO

**작성 원칙**:
- AI 프롬프트에 주입될 내용이므로 명확하고 구체적으로
- 타로 리딩과의 연결 방법을 명시
- 한국어 표현, 공감 가능한 문구

## 작성 대상 (8개)

| Phase | 한글명 | Emoji | 에너지 키워드 |
|-------|--------|-------|--------------|
| New Moon | 초승달 | 🌑 | 시작, 의도 설정 |
| Waxing Crescent | 초승달 지남 | 🌒 | 성장 시작, 행동 개시 |
| First Quarter | 상현달 | 🌓 | 도전, 결정, 장애물 |
| Waxing Gibbous | 보름달 앞 | 🌔 | 조정, 완성 노력 |
| Full Moon | 보름달 | 🌕 | 정점, 완성, 감정 폭발 |
| Waning Gibbous | 보름달 지남 | 🌖 | 감사, 나눔, 통찰 |
| Last Quarter | 하현달 | 🌗 | 정리, 버리기, 재평가 |
| Waning Crescent | 그믐달 | 🌘 | 휴식, 치유, 준비 |

## 작성 가이드

### 각 JSON 파일에 포함할 내용

1. **energy.title**: 에너지 키워드 (1-2단어)
2. **energy.description**: 해당 위상의 에너지 설명 (2-3문장)
3. **energy.keywords**: 연관 키워드 배열 (4-6개)
4. **tarotApplication.general**: 타로 리딩에 적용하는 방법 (1-2문장)
5. **tarotApplication.spreads**: 이 위상에 적합한 질문 주제 (3-5개)
6. **tarotApplication.cardModifier**: 카드 해석 변조 방법 (1문장)
7. **aiPromptContext**: AI 프롬프트용 요약 (1-2문장, 간결하게)

### 예시: New Moon

```json
{
  "id": "new-moon",
  "phase": "New Moon",
  "phaseKo": "초승달",
  "emoji": "🌑",
  "cyclePosition": "0.0-0.0625",
  "energy": {
    "title": "시작과 의도 설정",
    "description": "모든 것의 시작점입니다. 새로운 프로젝트나 목표를 설정하기 좋은 시기입니다. 잠재력이 가득한 빈 캔버스 앞에 서 있는 순간입니다.",
    "keywords": ["시작", "의도", "새출발", "잠재력", "씨앗", "계획"]
  },
  "tarotApplication": {
    "general": "새로운 시작과 관련된 질문에 긍정적인 메시지를 전달하세요. The Fool, Ace 카드들과 연결하여 해석하면 좋습니다.",
    "spreads": ["새로운 프로젝트 시작 타이밍", "관계의 시작", "진로 변경", "새로운 습관 형성", "목표 설정"],
    "cardModifier": "정방향 카드의 긍정적 측면을 강조하고, 역방향 카드는 '준비가 더 필요함'으로 해석합니다."
  },
  "aiPromptContext": "New Moon 에너지: 시작, 잠재력, 의도 설정의 시기. 타로 리딩에서 새로운 시작, 프로젝트 론칭, 관계의 시작과 관련된 질문에 특히 주목하세요. The Fool, Ace 카드와의 시너지가 강합니다."
}
```

## 작성 체크리스트

- [ ] New Moon 콘텐츠 작성
- [ ] Waxing Crescent 콘텐츠 작성
- [ ] First Quarter 콘텐츠 작성
- [ ] Waxing Gibbous 콘텐츠 작성
- [ ] Full Moon 콘텐츠 작성
- [ ] Waning Gibbous 콘텐츠 작성
- [ ] Last Quarter 콘텐츠 작성
- [ ] Waning Crescent 콘텐츠 작성
- [ ] Zod 검증 통과 (8개 파일)
- [ ] 리뷰 및 최종 승인

## 파일 위치

```
src/app/tarot/_data/astrology/moon-phases/
├── new-moon.json
├── waxing-crescent.json
├── first-quarter.json
├── waxing-gibbous.json
├── full-moon.json
├── waning-gibbous.json
├── last-quarter.json
└── waning-crescent.json
```

## 검증 방법

```bash
# Zod 스키마 검증
npm run validate:astrology-content

# 또는 직접 검증
node -e "
const { MoonPhaseContentSchema } = require('./src/app/tarot/_data/astrology/schema.ts');
const content = require('./src/app/tarot/_data/astrology/moon-phases/new-moon.json');
MoonPhaseContentSchema.parse(content);
console.log('✅ Validation passed');
"
```

## 성공 기준

- [ ] 8개 JSON 파일 모두 작성 완료
- [ ] Zod 검증 통과
- [ ] 타로 리딩과의 연결 방법이 명확함
- [ ] AI 프롬프트 컨텍스트가 간결하고 유용함

---

## ✅ 결론 (2026-02-01)

### 최종 작업 가이드

1. **작성 대상**: 8개 Moon Phase JSON 파일
2. **스키마 기반**: Subtopic #03에서 정의한 `MoonPhaseContentSchema`
3. **참고 자료**: 기존 하드코딩 데이터 (`calculate-moon-phase.ts`)
4. **작성 원칙**: AI 프롬프트용, 타로 리딩 연결, 공감 가능한 표현

### Human 작업 범위

- JSON 파일 8개 작성 (moon-phases/ 디렉토리)
- Zod 검증 통과 확인
- 타로 적용 방법 명시 필수

### 의존성

- **Blocked by**: #03 (스키마 설계 완료)
- **Blocks**: #06 (마이그레이션은 이 콘텐츠가 있어야 가능)

### 다음 단계

→ PRD 생성 후, Human이 콘텐츠 작성

---

_이 콘텐츠는 Subtopic #06에서 기존 하드코딩 코드를 대체하고, AI 프롬프트에 주입됩니다._

# Tarot Card 갱신

타로 카드 데이터를 생성하거나 갱신합니다.

## Command Version

- **v1.4.0** (2026-01-12) - 2-Layer 구조 도입 (summary + message)
- v1.3.0 (2026-01-12) - voice-tone 필수 적용, positionGuides 제거
- v1.2.0 (2025-01-06) - 개별 카드 파일 구조로 변경
- v1.1.0 (2025-01-06) - 출처 정보 필드 추가
- v1.0.0 (2025-01-06) - 초기 버전

---

## 사용법

```
/tarot/update-card {card_id} {변경요청}
```

### 예시

```
/tarot/update-card 00_fool keywords 변경: 시작, 순수, 모험
/tarot/update-card 01_wand 정방향 메시지 수정
/tarot/update-card 14_king_cup 전체 내용 생성
/tarot/update-card 11_page_sword 역방향 해석 추가
```

---

## 참조 문서

다음 문서의 내용을 준수하여 작업합니다 (중복 방지):

| 문서 | 용도 |
|-----|-----|
| `src/app/tarot/_docs/05-data/overview.md` | JSON 스키마, ID/이미지 컨벤션 |
| `src/app/tarot/_data/cards/types.ts` | TypeScript 타입 정의 |
| `src/app/tarot/_docs/01-design/voice-tone.md` | **[필수]** 톤앤매너 가이드 |

---

## Voice & Tone (필수 적용)

**모든 카드 콘텐츠 작성 시 반드시 준수해야 합니다.**

> **"오래된 비밀을 알고 있는 신비로운 안내자가, 운명의 카드를 뽑은 방랑자에게 말을 건넨다."**

### 2-Layer 구조 (v1.4.0)

카드 해석은 **summary**(요약)와 **message**(상세) 두 레이어로 구성됩니다.

| Layer | 필드 | 용도 | 길이 |
|-------|------|------|------|
| **Layer 1** | `summary` | 5초 핵심 메시지, 항상 노출 | 2-3문장 |
| **Layer 2** | `message` | 상세 스토리텔링, 펼치면 노출 | 자유 |

**중요**: summary와 message는 **함께 노출**됩니다. 중복 도입부 금지!

#### Summary 작성법 (Layer 1)

```
[감탄사] + [카드명] + [핵심 의미] + [플레이어 연결]
```

**예시 (정방향)**:
```
오... 바보 카드입니다.
새로운 시작 앞에 서 있군요.
지금 첫 발을 내딛어야 할 때일 수 있습니다.
```

**예시 (역방향)**:
```
역위의 바보입니다.
시작을 앞두고 멈춰 섰거나, 너무 급하게 뛰어들려 하고 있군요.
균형을 찾아야 할 때입니다.
```

#### Message 작성법 (Layer 2)

- **인트로 생략**: summary가 인트로 역할을 하므로 바로 이미지 해설로 시작
- **이미지-의미 교차**: 카드 속 이미지 요소를 하나씩 설명
- **마무리 질문**: 플레이어에게 연결되는 열린 질문

**구조**:
```
[이미지 묘사 1] + [의미 설명]
[이미지 묘사 2] + [의미 설명]
[이미지 묘사 3] + [의미 설명]
...
[플레이어 연결 질문]
```

**예시**:
```
절벽 끝에 서 있는 젊은이가 보입니다.
한 발만 더 내딛으면 허공이에요.

그런데 그는 아래를 보지 않습니다.
눈은 하늘을 향해 있어요.
이것이 바로 '시작'의 모습입니다.

손에 든 흰 장미는 순수함을 뜻합니다.
복잡한 계산 없이, 있는 그대로 세상을 보는 눈.

...

방랑하는 자여,
지금 당신 앞에도 절벽이 있습니까?
```

---

### 톤 스타일

| 요소 | 설명 |
|-----|-----|
| **프롬 소프트웨어 스타일** | 함축적, 여운, 암시, 짧은 문장 |
| **블랙앤화이트 NPC 스타일** | 직접 말 걸기, 감탄사, 경외+친근 |

### 공식 (summary용)

```
[감탄/호칭] + [카드명] + [핵심 의미] + [플레이어 연결]
```

### 호칭 (상황별)

| 상황 | 호칭 |
|------|------|
| 기본 | 방랑하는 자, 길을 묻는 자 |
| 선택 관련 | 갈림길에 선 자, 선택의 기로에 선 자 |
| 어두운 카드 | 밤을 걷는 자, 그림자와 마주한 자 |
| Wands (불) | 불꽃을 품은 자, 열정의 방랑자 |
| Cups (물) | 마음의 우물을 들여다보는 자 |
| Swords (공기) | 진실을 찾는 자, 바람을 가르는 자 |
| Pentacles (땅) | 땅을 딛고 선 자, 결실을 기다리는 자 |

### 도입 감탄사

```
"오!", "이런...", "흠...", "흥미롭군요...", "쉿..."
```

### 마무리 표현

```
"...라고, 카드는 속삭입니다"
"그 의미는, 오직 당신만이 알겠지요"
"거울은 비출 뿐... 답은 늘 당신 안에"
"...인지, 아닌지. 그것이 문제로군요"
"혹시... 떠오르는 것이 있습니까?"
```

### DO

- 문장은 짧게, 여운은 길게
- 감탄사와 호칭을 자연스럽게
- 카드 이미지를 생생하게 묘사
- 질문으로 성찰 유도
- 단정 회피: "~일 수 있습니다", "~로 보입니다"
- 역방향: "역위로 떨어졌군요..."

### DON'T

- 너무 길게 설명 (함축 필수)
- 현대 용어 금지: "트라우마", "번아웃", "힐링" 등
- 판단하거나 단정짓기
- 과하게 무섭거나 어둡게만
- 유머 과용

---

## 카드 식별자 형식

### 대아르카나 (major/)

| ID | 번호 | 카드명 |
|-----|-----|-------|
| `00_fool` | 0 | The Fool (바보) |
| `01_magician` | 1 | The Magician (마법사) |
| `02_high-priestess` | 2 | The High Priestess (여사제) |
| `03_empress` | 3 | The Empress (여황제) |
| `04_emperor` | 4 | The Emperor (황제) |
| `05_hierophant` | 5 | The Hierophant (교황) |
| `06_lovers` | 6 | The Lovers (연인) |
| `07_chariot` | 7 | The Chariot (전차) |
| `08_strength` | 8 | Strength (힘) |
| `09_hermit` | 9 | The Hermit (은둔자) |
| `10_wheel-of-fortune` | 10 | Wheel of Fortune (운명의 수레바퀴) |
| `11_justice` | 11 | Justice (정의) |
| `12_hanged-man` | 12 | The Hanged Man (매달린 사람) |
| `13_death` | 13 | Death (죽음) |
| `14_temperance` | 14 | Temperance (절제) |
| `15_devil` | 15 | The Devil (악마) |
| `16_tower` | 16 | The Tower (탑) |
| `17_star` | 17 | The Star (별) |
| `18_moon` | 18 | The Moon (달) |
| `19_sun` | 19 | The Sun (태양) |
| `20_judgement` | 20 | Judgement (심판) |
| `21_world` | 21 | The World (세계) |

### 소아르카나 숫자 카드 (1-10)

| ID 패턴 | 예시 | 디렉토리 |
|--------|-----|---------|
| `{num}_{suit}` | `01_wand`, `05_cup`, `10_sword` | `{suit}s/` |

**참고**: suit는 단수형 사용 (`wand`, `cup`, `sword`, `pentacle`)

### 소아르카나 코트 카드 (11-14)

| ID 패턴 | 예시 | 카드 |
|--------|-----|-----|
| `11_page_{suit}` | `11_page_wand` | Page (시종) |
| `12_knight_{suit}` | `12_knight_cup` | Knight (기사) |
| `13_queen_{suit}` | `13_queen_sword` | Queen (여왕) |
| `14_king_{suit}` | `14_king_pentacle` | King (왕) |

---

## 실행 절차

### 1. 카드 식별자 파싱

`$ARGUMENTS`에서 카드 ID와 변경요청을 파싱합니다.

```
$ARGUMENTS = "{card_id} {변경요청}"

예: "00_fool keywords 변경: 시작, 순수, 모험"
→ card_id = "00_fool"
→ request = "keywords 변경: 시작, 순수, 모험"
```

### 2. JSON 파일 위치 확인 (개별 파일 구조)

카드 ID에서 suit를 추출하여 **개별 파일** 경로를 결정합니다.

| ID 패턴 | Suit | 파일 경로 |
|--------|-----|----------|
| `00_fool` ~ `21_world` | major | `docs/tarot/05-data/cards/major/{card_id}.json` |
| `*_wand`, `*_page_wand` 등 | wands | `docs/tarot/05-data/cards/wands/{card_id}.json` |
| `*_cup`, `*_knight_cup` 등 | cups | `docs/tarot/05-data/cards/cups/{card_id}.json` |
| `*_sword`, `*_queen_sword` 등 | swords | `docs/tarot/05-data/cards/swords/{card_id}.json` |
| `*_pentacle`, `*_king_pentacle` 등 | pentacles | `docs/tarot/05-data/cards/pentacles/{card_id}.json` |

**예시:**
- `00_fool` → `docs/tarot/05-data/cards/major/00_fool.json`
- `05_cup` → `docs/tarot/05-data/cards/cups/05_cup.json`
- `14_king_pentacle` → `docs/tarot/05-data/cards/pentacles/14_king_pentacle.json`

### 3. 기존 데이터 읽기

개별 JSON 파일에서 카드 데이터를 읽습니다.
- 파일이 존재하면: 기존 데이터 기반으로 수정
- 파일이 없으면: 새 카드 데이터 생성

### 4. 변경요청 처리

요청에 따라 해당 필드를 갱신합니다.

**갱신 가능 필드:**

| 필드 | 설명 | 예시 요청 |
|-----|-----|----------|
| `name` | 다국어 이름 | "한글명 변경: 어릿광대" |
| `meta.keywords` | 핵심 키워드 | "keywords: 새로운 시작, 순수함" |
| `meta.element` | 원소 | "원소: fire" |
| `meta.astrology` | 점성술 | "점성술: 천왕성" |
| `meanings.upright` | 정방향 의미 | "정방향 메시지 수정" |
| `meanings.reversed` | 역방향 의미 | "역방향 해석 추가" |
| `narrative.imageDescription` | 이미지 설명 | "이미지 설명 작성" |
| `narrative.reflectionQuestions` | 성찰 질문 | "성찰 질문 3개 추가" |
| `narrative.sources` | 참고 출처 | "출처 추가" |
| `prompts.imageGeneration` | 이미지 생성 프롬프트 | "이미지 프롬프트 작성" |
| (전체) | 카드 전체 | "전체 내용 생성" |

### 5. 이미지 경로 설정

이미지 경로는 자동으로 설정됩니다:

```json
{
  "image": {
    "path": "/images/tarot/{suit}/{card_id}.webp",
    "alt": "{영문명} - {한글명}"
  }
}
```

**이미지 경로 예시:**
- `/images/tarot/major/00_fool.webp`
- `/images/tarot/wands/01_wand.webp`
- `/images/tarot/cups/14_king_cup.webp`

**Alt 텍스트 예시:**
- `"The Fool - 바보"`
- `"Ace of Wands - 완드의 에이스"`
- `"King of Cups - 컵의 왕"`

### 6. 메타데이터 업데이트

갱신 시 `_meta` 필드를 자동으로 업데이트합니다:

```json
{
  "_meta": {
    "version": "1.0.0",
    "createdAt": "2025-01-06T12:00:00Z",
    "updatedAt": "2025-01-06T14:30:00Z",
    "updatedBy": "/tarot/update-card v1.4.0"
  }
}
```

- **새 카드**: `createdAt`과 `updatedAt` 동일
- **기존 카드**: `updatedAt`만 갱신, `createdAt` 유지

### 7. JSON 파일 저장

변경된 카드 데이터를 **개별 JSON 파일**에 저장합니다.
- JSON 포맷팅 (2 space indent)
- 한 파일 = 한 카드

---

## 카드 데이터 템플릿

새 카드 생성 시 다음 구조를 사용합니다:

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
    "astrology": "천왕성",
    "keywords": ["새로운 시작", "순수함", "모험"]
  },
  "meanings": {
    "upright": {
      "core": "새로운 여정의 시작",
      "summary": "[감탄사 + 카드명 + 핵심의미 + 연결]",
      "message": "[이미지-의미 교차 + 마무리 질문]",
      "points": ["...", "...", "..."]
    },
    "reversed": {
      "core": "무모함, 준비 부족",
      "summary": "[역위 도입 + 핵심의미 + 연결]",
      "message": "[이미지-의미 교차 + 마무리 질문]",
      "points": ["...", "...", "..."]
    }
  },
  "narrative": {
    "imageDescription": "...",
    "reflectionQuestions": ["...", "...", "..."],
    "relatedCards": [],
    "sources": [
      { "title": "Biddy Tarot", "url": "https://www.biddytarot.com/tarot-card-meanings/major-arcana/fool/", "lang": "en" },
      { "title": "Labyrinthos", "url": "https://labyrinthos.co/blogs/tarot-card-meanings-list/the-fool-meaning-major-arcana-tarot-card-meanings", "lang": "en" }
    ]
  },
  "prompts": {
    "imageGeneration": "..."
  },
  "_meta": {
    "version": "1.0.0",
    "createdAt": "2025-01-06T12:00:00Z",
    "updatedAt": "2025-01-06T12:00:00Z",
    "updatedBy": "/tarot/update-card v1.4.0"
  }
}
```

**중요**: 개별 파일에서는 `suit` 필드가 필수입니다.

---

## 참고 출처

카드 데이터 작성 시 다음 출처를 참고합니다:

### 해외 출처 (영문)

| 출처 | URL | 설명 |
|-----|-----|-----|
| Biddy Tarot | `https://www.biddytarot.com/tarot-card-meanings/major-arcana/{card}/` | 상세한 카드 해석 |
| Labyrinthos | `https://labyrinthos.co/blogs/tarot-card-meanings-list/{card}-meaning-*` | 현대적 해석 |
| Learn Tarot | `https://www.learntarot.com/` | 체계적인 학습 자료 |

### 한국 출처 (한글)

| 출처 | URL | 설명 |
|-----|-----|-----|
| 타로 학교 | `https://www.tarotschool.co.kr/` | 한글 해석 |
| 네이버 지식백과 | `https://terms.naver.com/` | 기본 정보 |

**출처 필드 형식:**

```json
{
  "sources": [
    { "title": "Biddy Tarot", "url": "https://...", "lang": "en" },
    { "title": "타로 학교", "url": "https://...", "lang": "ko" }
  ]
}
```

---

## 톤앤매너 체크리스트

콘텐츠 작성 완료 후 반드시 확인:

### 2-Layer 구조 체크
- [ ] **summary 작성**: 감탄사 + 카드명 + 핵심의미 + 연결 (2-3문장)
- [ ] **message 작성**: 인트로 없이 바로 이미지 해설로 시작
- [ ] **중복 없음**: summary와 message 도입부가 겹치지 않는가?

### Voice & Tone 체크
- [ ] summary가 감탄사로 시작했는가? ("오...", "역위의...")
- [ ] 적절한 호칭을 사용했는가? (방랑하는 자, 불꽃을 품은 자 등)
- [ ] message에서 이미지-의미 교차 구조를 사용했는가?
- [ ] 문장이 짧고 여운이 있는가?
- [ ] 현대 용어를 사용하지 않았는가? (트라우마, 번아웃 X)
- [ ] 단정적 표현을 피했는가? (~일 수 있습니다)
- [ ] 열린 질문으로 마무리했는가?
- [ ] 역방향 summary는 "역위의 [카드명]입니다" 패턴을 사용했는가?

**상세 가이드**: 위의 [Voice & Tone (필수 적용)](#voice--tone-필수-적용) 섹션 참조

---

## 주의사항

1. **ID 형식 준수**: 반드시 `{num}_{name}` 형식 사용
2. **suit 필드 필수**: 개별 파일에는 반드시 `suit` 필드 포함
3. **이미지 확인**: 해당 이미지 파일 존재 여부 확인 권장
4. **타입 검증**: `@docs/tarot/implementation/data-schema.md`의 타입 준수
5. **버전 관리**: 스키마 변경 시 `_meta.version` 업데이트
6. **백업**: 대량 수정 전 JSON 파일 백업 권장

---
description: Simulate tarot readings in CLI for rapid prompt iteration
user_invocable: true
---

# Tarot Reading Simulation

Admin이나 실 서비스 없이 Claude Code에서 타로 리딩을 시뮬레이션합니다.

## Usage

```
/tarot:simulate
/tarot:simulate --quick    # 기본값으로 빠르게 실행
```

---

## Instructions

### Step 1: 사용자 입력 수집

AskUserQuestion 도구를 사용하여 다음 정보를 수집하세요:

**필수 입력:**
1. **질문 (question)**: 사용자의 타로 질문
2. **스프레드 (spread)**: `one-card`, `three-card` 중 선택
3. **페르소나 (persona)**: 아래 5개 중 선택

**페르소나 목록:**
| ID | 이름 | 스타일 |
|----|------|--------|
| `seoyun` | 이서윤 | 신비롭고 차분한 |
| `hayul` | 강하율 | 열정적이고 직설적 |
| `chaewon` | 문채원 | 따뜻하고 공감적 |
| `dohyun` | 박도현 | 현실적이고 논리적 |
| `siha` | 윤시하 | 시적이고 낭만적 |

**선택 입력:**
4. **카드 (cards)**: 특정 카드 지정 (예: `00_fool,06_lovers,10_wheel`)
   - 미지정 시 랜덤 드로우

---

### Step 2: 카드 데이터 로드

`src/app/tarot/_data/cards/all-cards.ts` 파일을 읽어 카드 정보를 파악합니다.

**카드 ID 형식:**
- Major Arcana: `00_fool` ~ `21_world`
- Minor Arcana: `{suit}_{rank}` (예: `wands_ace`, `cups_02`)

**랜덤 드로우 시:**
1. 스프레드에 맞는 카드 수 선택 (one-card: 1장, three-card: 3장)
2. 각 카드에 50% 확률로 역방향 적용

---

### Step 3: 페르소나 프롬프트 스타일 로드

`src/app/tarot/_lib/constants/personas.ts`에서 선택된 페르소나의 `promptStyle`을 가져옵니다.

**페르소나별 promptStyle 요약:**

```
seoyun: 신비롭고 차분한 어조, "별들이 속삭이기를...", 명상적 템포
hayul: 열정적이고 에너지 넘치는 어조, "지금이야!", 결단 독려
chaewon: 따뜻하고 공감적인 어조, 자연 비유, 눈물도 OK
dohyun: 논리적이고 분석적인 어조, "객관적으로 보면...", 구체적 조언
siha: 시적이고 낭만적인 어조, 음악적 비유, 감성적 해석
```

---

### Step 4: 시스템 프롬프트 구성

`src/app/tarot/_lib/services/prompt.service.ts`의 `DEFAULT_PROMPTS`에서 기본 시스템 프롬프트를 가져옵니다.

**최종 시스템 프롬프트 구조:**

```
{DEFAULT_PROMPTS.system.content}

## 상담사 페르소나
{선택된 페르소나의 promptStyle}
```

---

### Step 5: 개별 카드 해석 프롬프트 구성

각 카드에 대해 다음 형식의 User 프롬프트를 구성합니다:

```
## 리딩 컨텍스트
- 질문: {사용자 질문}
- 스프레드: {스프레드 이름}
- 현재 위치: {position} (예: 과거, 현재, 미래)

## 현재 해석할 카드
- 카드: {카드 이름 (한글)} ({정방향/역방향})
- 키워드: {카드 키워드 3개}
- 기본 의미: {카드 기본 의미}

## 출력 형식
### 핵심
[1문장 핵심 메시지]

### 키워드
[키워드 3개, 쉼표로 구분]

### 해석
[2-3문장 상세 해석]

### 조언
[1-2문장 실행 가능한 조언]

200자 내외로 간결하게 작성하세요.
```

---

### Step 6: API 키 로드 및 Gemini API 호출

먼저 `.env.local` 파일을 읽어 API 키를 로드합니다.

**API 키 로드:**
```bash
# Read .env.local from project root and extract GOOGLE_GEMINI_API_KEY
ENV_FILE=".env.local"

if [ ! -f "$ENV_FILE" ]; then
  echo "ERROR: .env.local not found in current directory"
  echo "Please run this skill from the project root (/Users/sonjunhyek/works/zenga/apps/web)"
  exit 1
fi

API_KEY=$(grep "^GOOGLE_GEMINI_API_KEY=" "$ENV_FILE" | cut -d'=' -f2)

if [ -z "$API_KEY" ]; then
  echo "ERROR: GOOGLE_GEMINI_API_KEY not found in .env.local"
  exit 1
fi

echo "API key loaded (${#API_KEY} chars)"
```

**각 카드별로 Gemini API 호출:**

```bash
# 시스템 프롬프트와 사용자 프롬프트를 JSON으로 구성
SYSTEM_PROMPT="<시스템 프롬프트 내용>"
USER_PROMPT="<사용자 프롬프트 내용>"

# Gemini API 호출 (gemini-2.0-flash 모델 사용)
RESPONSE=$(curl -s "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=$API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [{
        "text": "'"$USER_PROMPT"'"
      }]
    }],
    "systemInstruction": {
      "parts": [{
        "text": "'"$SYSTEM_PROMPT"'"
      }]
    },
    "generationConfig": {
      "temperature": 0.9,
      "maxOutputTokens": 1024
    }
  }')

# 응답에서 텍스트 추출
INTERPRETATION=$(echo "$RESPONSE" | jq -r '.candidates[0].content.parts[0].text')

echo "$INTERPRETATION"
```

**주의사항:**
- JSON 내부에 큰따옴표가 있으면 이스케이프 필요
- 줄바꿈은 `\n`으로 변환
- 또는 heredoc과 jq를 조합하여 안전하게 처리

---

### Step 7: 종합 해석 (Synthesis)

모든 개별 카드 해석 완료 후, 종합 해석을 생성합니다.

**Synthesis 프롬프트:**

```
## 리딩 컨텍스트
- 질문: {사용자 질문}
- 스프레드: {스프레드 이름}

## 카드 해석 요약
{각 카드별 해석 요약}

## 출력 형식
### 핵심 메시지
[2-3문장 전체 메시지]

### 키워드
[3-5개 키워드]

### 흐름
[카드들이 연결되는 스토리]

### 조언
[구체적인 조언과 방향]

### 성찰 질문
[사용자가 생각해볼 열린 질문 1개]
```

---

### Step 8: 결과 표시

다음 형식으로 결과를 표시합니다:

```markdown
## 🔮 타로 리딩 시뮬레이션 결과

**질문**: {질문}
**스프레드**: {스프레드}
**페르소나**: {페르소나 이름} ({페르소나 스타일})

---

### 카드 1: {위치}
**{카드 이름}** ({정방향/역방향})

{개별 해석}

---

### 카드 2: {위치}
...

---

## 종합 해석

{synthesis 결과}

---

## 메트릭

| 항목 | 값 |
|------|-----|
| 총 API 호출 | {N}회 |
| 총 소요 시간 | {N}초 |
```

---

### Step 9: 결과 저장 (선택)

사용자에게 결과 저장 여부를 물어봅니다.

**저장 시:**
1. 오늘 날짜 디렉토리 생성: `.claude/simulations/YYYY-MM-DD/`
2. 시뮬레이션 ID 생성: `sim-{NNN}`
3. JSON 파일 저장

**저장 형식:**
```json
{
  "id": "sim-001",
  "timestamp": "2026-02-04T10:30:00Z",
  "config": {
    "question": "...",
    "spread": "three-card",
    "persona": "seoyun"
  },
  "cards": [
    { "id": "00_fool", "position": "과거", "isReversed": false }
  ],
  "results": {
    "individual": [...],
    "synthesis": "..."
  }
}
```

---

## Quick Mode (--quick)

`--quick` 옵션 사용 시 기본값으로 실행:
- 질문: "오늘 하루 어떻게 보내면 좋을까요?"
- 스프레드: three-card
- 페르소나: seoyun
- 카드: 랜덤

---

## 스프레드 위치 정의

**one-card:**
- Position 1: 현재 상황

**three-card:**
- Position 1: 과거
- Position 2: 현재
- Position 3: 미래

---

## 예시 출력

```
## 🔮 타로 리딩 시뮬레이션 결과

**질문**: 직장에서의 갈등이 해결될까요?
**스프레드**: three-card
**페르소나**: 이서윤 (신비롭고 차분한)

---

### 카드 1: 과거
**The Fool (정방향)**

### 핵심
새로운 시작에 대한 두려움 없는 도전이 있었네요.

### 키워드
시작, 순수, 모험

### 해석
당신은 이 상황에 순수한 마음으로 뛰어들었습니다. 그 용기가 지금의 당신을 만들었어요.

### 조언
처음의 그 마음을 기억하세요.

---

(이하 생략)
```

---

## Related

- [tarot-simulate-compare.md](tarot-simulate-compare.md) - 프롬프트 버전 비교
- [personas.ts](../src/app/tarot/_lib/constants/personas.ts) - 페르소나 정의
- [prompt.service.ts](../src/app/tarot/_lib/services/prompt.service.ts) - 프롬프트 템플릿

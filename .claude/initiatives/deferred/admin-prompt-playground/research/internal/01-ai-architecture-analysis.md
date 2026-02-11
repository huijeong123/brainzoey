# 01. 현재 AI 아키텍처 분석 결과

## 조사일: 2025-01-28

---

## 전체 Flow

```
User Request
    ↓
API Route (/api/tarot/interpretation)
    ↓
[Load User Context]
    ├─→ Profile Service → Astrology Context
    ├─→ Profile Service → Age Group Context
    └─→ Reading Repository → Persona ID
    ↓
[Build Prompt]
    ├─→ Prompt Service (Firestore + Cache) → System/Individual/Synthesis Prompt
    ├─→ Card Data (JSON files) → Card meanings
    └─→ Spread Data → Position info
    ↓
AIServiceFactory.getProvider('gemini')
    ↓
LoggingAIProvider (wrapper)
    ↓
GeminiProvider.generateResponse()
    ↓
[Response Processing + Token Usage]
    ↓
[Automatic Logging → Firestore ai_api_logs]
    ↓
Return to Client
```

---

## 1. AI Interpretation API

**파일**: `src/app/api/tarot/interpretation/route.ts`

- **Type-based routing**: `type: 'individual' | 'synthesis'`
- Individual: 카드별 해석 (JSON output)
- Synthesis: 종합 해석 (Markdown streaming)
- User context 자동 로딩 (astrology, age, persona)

**Request 구조**:
```typescript
{
  type: 'individual' | 'synthesis',
  context: { question, userThoughts },
  spread: { id, name, positions },
  cards: CardForInterpretation[],
  userId?, sessionId?
}
```

---

## 2. 프롬프트 템플릿

### 저장 위치
- **Primary**: Firestore `prompts` 컬렉션
- **Fallback**: 코드 내 기본값

### 관리 파일
| 파일 | 역할 |
|------|------|
| `src/app/tarot/_lib/services/prompt.service.ts` | 서비스 레이어 (5분 캐시) |
| `src/app/tarot/_lib/repositories/firestore/prompt.repository.ts` | Firestore CRUD + 버전 히스토리 |
| `src/app/tarot/_lib/types/db/prompt.ts` | 타입 정의 |

### 프롬프트 타입 (5종)
| Type | 용도 | Output Format |
|------|------|---------------|
| `system` | 기본 시스템 프롬프트 (역할, 원칙) | - |
| `refine` | 질문 다듬기 | Text |
| `individual` | 카드별 해석 | JSON |
| `synthesis` | 종합 해석 | Markdown |
| `follow-up` | 후속 질문 응답 | Text |

### 기본 시스템 프롬프트 핵심
```
역할: 타로 카드를 통해 질문에 대한 통찰을 제공하는 안내자
원칙: 질문 중심 / 결론 우선 / 구체적 통찰 / 70% 명확 + 30% 시적 표현
```

### 버전 관리
- Firestore subcollection `versions`로 변경 이력 추적
- Rollback 지원

---

## 3. AI Factory

**파일**: `src/shared/libs/ai/factory.ts`

### Provider 구조
| Provider | 파일 | 상태 |
|----------|------|------|
| Gemini (default) | `src/shared/libs/ai/providers/gemini.ts` | 주 사용 |
| OpenAI | `src/shared/libs/ai/providers/openai.ts` | 대기 |
| Anthropic | `src/shared/libs/ai/providers/anthropic.ts` | 대기 |

### 사용 패턴
```typescript
const provider = AIServiceFactory.getProvider('gemini', {
  userId, sessionId, endpoint: 'interpretation',
  metadata: { question, cardCount, spreadId }
})
const response = await provider.generateResponse(messages, options)
// → LoggingAIProvider가 자동으로 Firestore에 로그 기록
```

---

## 4. 토큰 계산 방식

### Gemini API Response
- `usageMetadata.promptTokenCount`
- `usageMetadata.candidatesTokenCount`
- `usageMetadata.totalTokenCount`

### Streaming Fallback
- `Math.ceil(textLength / 4)` (1 token ≈ 4 chars 추정)

### 비용 산정
**파일**: `src/features/admin/config/model-pricing.ts`
```typescript
'gemini-2.0-flash': {
  inputPricePer1M: 0.075,
  outputPricePer1M: 0.30
}
```

### 로깅
**파일**: `src/features/admin/utils/ai-logging.ts`
- Firestore `ai_api_logs` 컬렉션
- 필드: userId, endpoint, provider, model, promptTokens, completionTokens, totalTokens, estimatedCostUSD, metadata

---

## 5. 상담사 (Persona)

**파일**: `src/app/tarot/_lib/constants/personas.ts`

| ID | 이름 | 스타일 |
|----|------|--------|
| `seoyun` | 이서윤 (달빛 점술사) | 신비롭고 차분한 |
| `hayul` | 강하율 (불꽃의 예언자) | 열정적이고 직설적 |
| `chaewon` | 문채원 (숲의 치유사) | 따뜻하고 공감적 |
| `dohyun` | 박도현 (이성의 해석자) | 현실적이고 논리적 |
| `siha` | 윤시하 (방랑하는 음유시인) | 시적이고 낭만적 |

### 구조
```typescript
interface CounselorPersona {
  id, name, title, emoji, style,
  catchphrase, shortBio, fullBio,
  promptStyle,    // ← AI 프롬프트에 주입되는 스타일 지시사항
  suitableFor
}
```

### 로딩 우선순위
1. Reading session → `getReadingRepository().getPersonaId(sessionId)`
2. User profile → `profile.counselorPersona`
3. Default: `seoyun`

---

## 6. 카드 데이터

**위치**: `src/app/tarot/_docs/05-data/cards/` (78개 JSON)
- major/00_fool.json ~ major/21_world.json (22장)
- wands, cups, swords, pentacles (각 14장)

**로딩**: `src/app/tarot/_data/cards/all-cards.ts` (auto-generated)

### 카드 스키마
```json
{
  "id": "08_wand",
  "name": { "en": "Eight of Wands", "ko": "완드 8" },
  "meta": { "element": "fire", "astrology": "...", "keywords": [...] },
  "meanings": {
    "upright": { "core": "...", "message": "...", "summary": "...", "soulMessage": "..." },
    "reversed": { ... }
  }
}
```

---

## 7. 스프레드 데이터

**파일**: `src/app/tarot/_lib/utils/spread-data.ts`

| ID | 이름 | 카드 수 | Luna |
|----|------|---------|------|
| `one-card` | 원 카드 | 1 | 10 |
| `three-card` | 쓰리 카드 | 3 | 20 |
| `celtic-cross` | 켈틱 크로스 | 10 | 50 |

---

## 8. User Context Enrichment

### Astrology
**파일**: `src/app/tarot/_lib/features/zodiac/types/astrology-profile.ts`
- sunSign, moonSign, risingSign
- combinedKeywords, elementDistribution
- `promptDescription` → AI 프롬프트에 주입

### Age Group
**파일**: `src/app/tarot/_lib/constants/age-context.ts`
- 10s ~ 60s+ 세대별 관심사
- `promptDescription` → AI 프롬프트에 주입

---

## 9. 추가 API Routes

| Route | 역할 | 비용 |
|-------|------|------|
| `/api/tarot/refine-question` | 질문 다듬기 | 무료 |
| `/api/tarot/follow-up` | 후속 질문 | 5 Luna/건 (최대 5건) |

---

## Playground 구현 시 핵심 포인트

### 이미 있는 것 (재사용 가능)
- ✅ 프롬프트 버전 관리 (Firestore versions subcollection)
- ✅ Multi-provider 지원 (Gemini, OpenAI, Anthropic)
- ✅ 토큰 카운팅 + 비용 산정
- ✅ 자동 로깅 (ai_api_logs)
- ✅ 상담사/카드/스프레드 데이터

### 필요한 것 (새로 구현)
- ❌ Admin UI에서 프롬프트 편집
- ❌ AI 파라미터 (temperature, maxTokens) 동적 설정 (현재 하드코딩)
- ❌ 결과 JSON 추출 기능
- ❌ 테스트 히스토리 저장/비교
- ❌ 결제 스킵 모드

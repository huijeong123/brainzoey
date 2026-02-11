# 03. AI 설정 및 파라미터 UI

## 목적

Playground에서 AI 모델, temperature, maxTokens 등 생성 파라미터를 조정할 수 있는 UI 및 API 오버라이드 설계.

## 현재 AI 파라미터 구조 분석

### GenerationOptions 인터페이스
```typescript
// src/shared/libs/ai/types.ts
interface GenerationOptions {
  model?: AIModel
  temperature?: number
  maxTokens?: number
  stream?: boolean
}
```

### 지원 모델
| Model | Provider | Input $/1M | Output $/1M |
|-------|----------|-----------|-------------|
| gemini-2.0-flash | Google | 0.075 | 0.30 |
| gemini-1.5-pro | Google | 1.25 | 5.00 |
| gpt-4o | OpenAI | 2.50 | 10.00 |
| gpt-4o-mini | OpenAI | 0.15 | 0.60 |
| claude-3-5-sonnet | Anthropic | 3.00 | 15.00 |
| claude-3-haiku | Anthropic | 0.25 | 1.25 |

### 현재 기본값 (endpoint별)
| Endpoint | Model | Temperature | MaxTokens |
|----------|-------|-------------|-----------|
| Individual Interpretation | gemini-2.0-flash | 0.7 | 1536 |
| Synthesis | gemini-2.0-flash | 0.7 | 1024 |
| Refine Question | gemini-2.0-flash | 0.7 | 2048 |
| Follow-up | gemini-2.0-flash | 0.7 | 1024 |

### 파라미터 흐름
```
API Route → AIServiceFactory.getProvider() → LoggingAIProvider
  → baseProvider.generateResponse(messages, GenerationOptions)
    → HTTP call with model/temperature/maxTokens
```

## AI 설정 패널 설계

### UI 레이아웃

입력 패널 하단에 위치 (접을 수 있는 섹션):

```
┌─ AI 설정 ──────────────────────────────┐
│                                         │
│ 모델     [gemini-2.0-flash      ▼]     │
│          Google · $0.075/$0.30 per 1M   │
│                                         │
│ Temperature  [====●=====] 0.7           │
│              일관적 ←→ 창의적            │
│                                         │
│ Max Tokens   [====●=====] 1536          │
│              256 ←→ 4096                │
│                                         │
│ [기본값으로 리셋]                        │
└─────────────────────────────────────────┘
```

### 컴포넌트 상세

#### 1. 모델 선택
```tsx
<Select value={model} onValueChange={setModel}>
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Google</SelectLabel>
      <SelectItem value="gemini-2.0-flash">
        gemini-2.0-flash · $0.075/$0.30
      </SelectItem>
      <SelectItem value="gemini-1.5-pro">
        gemini-1.5-pro · $1.25/$5.00
      </SelectItem>
    </SelectGroup>
    <SelectGroup>
      <SelectLabel>OpenAI</SelectLabel>
      <SelectItem value="gpt-4o">gpt-4o · $2.50/$10.00</SelectItem>
      <SelectItem value="gpt-4o-mini">gpt-4o-mini · $0.15/$0.60</SelectItem>
    </SelectGroup>
    <SelectGroup>
      <SelectLabel>Anthropic</SelectLabel>
      <SelectItem value="claude-3-5-sonnet">claude-3-5-sonnet · $3.00/$15.00</SelectItem>
      <SelectItem value="claude-3-haiku">claude-3-haiku · $0.25/$1.25</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

#### 2. Temperature 슬라이더
- **Range**: 0.0 ~ 2.0 (step 0.1)
- **기본값**: 0.7
- **라벨**: 좌측 "일관적", 우측 "창의적"
- **숫자 입력**: 직접 입력도 가능

```tsx
<div className="space-y-1">
  <div className="flex justify-between text-xs text-gray-500">
    <span>일관적 (0.0)</span>
    <span>창의적 (2.0)</span>
  </div>
  <input
    type="range"
    min="0" max="2" step="0.1"
    value={temperature}
    onChange={e => setTemperature(parseFloat(e.target.value))}
  />
  <div className="text-center text-sm font-mono">{temperature}</div>
</div>
```

#### 3. Max Tokens 슬라이더
- **Range**: 256 ~ 4096 (step 128)
- **기본값**: 1536
- **프리셋**: 512, 1024, 1536, 2048, 4096 버튼

```tsx
<div className="space-y-2">
  <input type="range" min="256" max="4096" step="128" value={maxTokens} ... />
  <div className="flex gap-1">
    {[512, 1024, 1536, 2048, 4096].map(v => (
      <button
        key={v}
        className={cn("px-2 py-0.5 text-xs rounded", maxTokens === v ? "bg-indigo-100" : "bg-gray-100")}
        onClick={() => setMaxTokens(v)}
      >{v}</button>
    ))}
  </div>
</div>
```

### State 타입

```typescript
interface AIConfig {
  model: AIModel
  temperature: number
  maxTokens: number
}

const DEFAULT_AI_CONFIG: AIConfig = {
  model: 'gemini-2.0-flash',
  temperature: 0.7,
  maxTokens: 1536,
}
```

### API 오버라이드 설계

Playground 실행 API에서 파라미터 오버라이드를 지원:

```typescript
// POST /api/admin/playground/run
interface PlaygroundRunRequest {
  input: PlaygroundInput     // 질문, 스프레드, 카드, 상담사
  aiConfig: AIConfig         // 모델, temperature, maxTokens
  templateId?: string        // 프롬프트 템플릿 (subtopic 04)
}
```

기존 `AIServiceFactory.getProvider()` → `provider.generateResponse(messages, options)` 흐름에서
`options`에 playground의 `AIConfig` 값을 주입:

```typescript
// playground 실행 시
const response = await provider.generateResponse(messages, {
  model: aiConfig.model,
  temperature: aiConfig.temperature,
  maxTokens: aiConfig.maxTokens,
})
```

이 구조는 기존 `GenerationOptions` 인터페이스와 완전히 호환된다.

### 비용 예측 표시

모델 선택 시 예상 비용을 표시:

```typescript
import { MODEL_PRICING } from '@/features/admin/config/model-pricing'

function estimateCost(model: string, maxTokens: number) {
  const pricing = MODEL_PRICING[model]
  if (!pricing) return null
  // 입력 토큰은 대략 프롬프트 길이로 추정
  const estimatedInputTokens = 2000 // 평균 프롬프트 크기
  const inputCost = (estimatedInputTokens / 1_000_000) * pricing.inputPricePer1M
  const outputCost = (maxTokens / 1_000_000) * pricing.outputPricePer1M
  return { inputCost, outputCost, total: inputCost + outputCost }
}
```

### 컴포넌트 파일

```
src/app/(admin)/admin/playground/_components/
└── ai-config-panel.tsx    # AI 설정 패널 (모델, temperature, maxTokens)
```

## 관련 Subtopic

- **02 (입력 UI)**: ai-config-panel은 입력 패널의 하단 섹션으로 포함
- **05 (시뮬레이션)**: AIConfig를 실행 API에 전달
- **06 (결과 추출)**: 사용된 AIConfig를 결과 JSON에 포함
- **08 (공통 인프라)**: 오버라이드 파라미터를 API에서 수용

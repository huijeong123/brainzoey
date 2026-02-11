# 파이프라인 아키텍처 초안 설계

> **Subtopic**: 05
> **Date**: 2026-02-04
> **Purpose**: 78장 타로 카드 자동 생성 파이프라인 설계

---

## 요약

**목표**: 기존 카드 데이터 (JSON) → AI 이미지 생성 → 검증 → 저장의 자동화 파이프라인

**핵심 원칙**:
1. **Batch Processing**: 78장을 효율적으로 일괄 생성
2. **Quality Control**: 각 단계에서 자동 검증
3. **Resumable**: 중단 시 재시작 가능 (체크포인트)
4. **Cost-Efficient**: 실패한 이미지만 재생성

---

## 1. 전체 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                     Tarot Card Generation Pipeline           │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  1. Input    │────▶│  2. Prompt   │────▶│  3. Generate │
│     Data     │     │    Builder   │     │     Image    │
└──────────────┘     └──────────────┘     └──────────────┘
     │                                             │
     │                                             ▼
     │                                      ┌──────────────┐
     │                                      │  4. Validate │
     │                                      │     Quality  │
     │                                      └──────────────┘
     │                                             │
     ▼                                             ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  6. Report   │◀────│  5. Post-    │◀────│   If Pass    │
│     & Log    │     │    Process   │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │  7. Save     │
                     │     File     │
                     └──────────────┘
```

---

## 2. 입력 데이터 구조

### 2.1 소스 데이터

**위치**: `src/app/tarot/_docs/05-data/cards/`

**구조**:
```
cards/
├── index.json        # 전체 카드 인덱스
├── major/            # 22장
│   ├── 00_fool.json
│   ├── 01_magician.json
│   └── ...
├── wands/            # 14장
├── cups/             # 14장
├── swords/           # 14장
└── pentacles/        # 14장
```

### 2.2 카드 JSON 스키마

```typescript
interface CardData {
  id: string;                    // "00_fool", "01_wand"
  name: {
    en: string;                  // "The Fool", "Ace of Wands"
    ko: string;                  // "광대", "완드 에이스"
  };
  meta: {
    suit: 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';
    element: 'air' | 'fire' | 'water' | 'earth' | 'mixed';
    keywords: string[];          // ['innocence', 'new beginnings']
  };
  narrative: {
    imageDescription: string;    // 한글 상세 설명
  };
  prompts: {
    imageGeneration: string;     // 기존 영문 프롬프트
  };
  image: {
    path: string;                // 출력 경로
    alt: string;                 // 대체 텍스트
  };
}
```

### 2.3 파이프라인 입력 준비

```typescript
// 1. 모든 카드 데이터 로드
const cards = await loadAllCards();

// 2. 생성 큐 준비
const queue: GenerationTask[] = cards.map(card => ({
  card,
  status: 'pending',
  attempts: 0,
  maxAttempts: 3,
}));
```

---

## 3. 프롬프트 빌더

### 3.1 템플릿 선택

**전략**: 실험 결과 기반 최적 템플릿 사용
- Flux 2 → 템플릿 A
- Imagen 4 → 템플릿 B

### 3.2 변수 치환 로직

```typescript
function buildPrompt(card: CardData, template: 'A' | 'B'): string {
  const variables = {
    subject: extractSubject(card.narrative.imageDescription),
    pose_action: extractPoseAction(card.prompts.imageGeneration),
    objects_symbols: extractObjects(card.prompts.imageGeneration),
    background: extractBackground(card.prompts.imageGeneration),
    atmosphere: extractAtmosphere(card.meta.keywords),
    suit_color_primary: getSuitColor(card.meta.suit),
    suit: card.meta.suit,
    element: card.meta.element,
    mood_keywords: card.meta.keywords.join(', '),
  };

  const templateText = loadTemplate(template);
  return replaceVariables(templateText, variables);
}
```

### 3.3 Suit 색상 매핑

```typescript
const SUIT_COLORS = {
  major: { name: 'Antique Gold', hex: '#C4A962' },
  wands: { name: 'Amber', hex: '#F59E0B' },
  cups: { name: 'Sapphire', hex: '#3B82F6' },
  swords: { name: 'Amethyst', hex: '#8B5CF6' },
  pentacles: { name: 'Emerald', hex: '#10B981' },
};
```

---

## 4. 이미지 생성 모듈

### 4.1 API 클라이언트

```typescript
interface ImageGenerationConfig {
  model: 'flux2-dev' | 'flux2-max' | 'imagen4';
  prompt: string;
  width: number;
  height: number;
  seed: number;
  apiKey: string;
}

async function generateImage(config: ImageGenerationConfig): Promise<Blob> {
  switch (config.model) {
    case 'flux2-dev':
    case 'flux2-max':
      return await generateWithFlux(config);
    case 'imagen4':
      return await generateWithImagen(config);
  }
}
```

### 4.2 배치 생성 전략

**옵션 1: 순차 생성** (Safest)
```typescript
for (const task of queue) {
  const image = await generateImage({
    model: 'flux2-dev',
    prompt: task.prompt,
    width: 768,
    height: 1152,
    seed: 42,
    apiKey: process.env.FAL_AI_KEY!,
  });

  await validateAndSave(task.card, image);
  await sleep(1000); // Rate limit 대응
}
```

**옵션 2: 병렬 생성** (Faster, but risky)
```typescript
const CONCURRENT_LIMIT = 5;
const batches = chunk(queue, CONCURRENT_LIMIT);

for (const batch of batches) {
  await Promise.all(batch.map(task =>
    generateImage({...}).then(img => validateAndSave(task.card, img))
  ));
  await sleep(2000); // Rate limit 대응
}
```

**추천**: 옵션 1 (순차 생성)
- 이유: 비용 관리, 실패 시 재시도 용이, Rate limit 안전

### 4.3 체크포인트 시스템

```typescript
interface Checkpoint {
  timestamp: string;
  completed: string[];  // 완료된 카드 ID 목록
  failed: string[];     // 실패한 카드 ID 목록
  pending: string[];    // 대기 중인 카드 ID 목록
  totalCost: number;    // 누적 비용
}

// 10장마다 또는 실패 시 체크포인트 저장
async function saveCheckpoint(checkpoint: Checkpoint) {
  await fs.writeFile(
    'pipeline-checkpoint.json',
    JSON.stringify(checkpoint, null, 2)
  );
}

// 재시작 시 체크포인트 로드
async function resumeFromCheckpoint(): Promise<GenerationTask[]> {
  const checkpoint = await loadCheckpoint();
  return queue.filter(task => checkpoint.pending.includes(task.card.id));
}
```

---

## 5. 품질 검증 모듈

### 5.1 자동 검증 기준

```typescript
interface ValidationResult {
  pass: boolean;
  scores: {
    technicalQuality: number;  // 1-5
    colorAccuracy: number;     // 1-5
    aspectRatio: number;       // 1-5
  };
  issues: string[];
}

async function validateImage(
  card: CardData,
  imageBlob: Blob
): Promise<ValidationResult> {
  const checks = [
    checkAspectRatio(imageBlob),      // 2:3 비율 확인
    checkResolution(imageBlob),       // 최소 768×1152
    checkColorPalette(imageBlob, card), // Suit 컬러 존재 확인
    checkNoiseLevel(imageBlob),       // 노이즈 검사
  ];

  const results = await Promise.all(checks);
  const pass = results.every(r => r.pass);

  return {
    pass,
    scores: calculateScores(results),
    issues: results.filter(r => !r.pass).map(r => r.issue),
  };
}
```

### 5.2 검증 세부 로직

#### 5.2.1 비율 검증
```typescript
async function checkAspectRatio(blob: Blob): Promise<ValidationCheck> {
  const dimensions = await getImageDimensions(blob);
  const ratio = dimensions.width / dimensions.height;
  const targetRatio = 2 / 3; // 0.6667
  const tolerance = 0.05;

  const pass = Math.abs(ratio - targetRatio) < tolerance;

  return {
    name: 'AspectRatio',
    pass,
    score: pass ? 5 : 1,
    issue: pass ? null : `Ratio ${ratio.toFixed(2)} ≠ 0.67`,
  };
}
```

#### 5.2.2 해상도 검증
```typescript
async function checkResolution(blob: Blob): Promise<ValidationCheck> {
  const { width, height } = await getImageDimensions(blob);
  const minWidth = 768;
  const minHeight = 1152;

  const pass = width >= minWidth && height >= minHeight;

  return {
    name: 'Resolution',
    pass,
    score: pass ? 5 : (width >= 512 ? 3 : 1),
    issue: pass ? null : `${width}×${height} < ${minWidth}×${minHeight}`,
  };
}
```

#### 5.2.3 색상 팔레트 검증
```typescript
async function checkColorPalette(
  blob: Blob,
  card: CardData
): Promise<ValidationCheck> {
  const dominantColors = await extractDominantColors(blob, 5);
  const expectedColor = SUIT_COLORS[card.meta.suit];

  // Hex 거리 계산 (RGB 공간)
  const hasExpectedColor = dominantColors.some(color =>
    colorDistance(color, expectedColor.hex) < 50
  );

  return {
    name: 'ColorPalette',
    pass: hasExpectedColor,
    score: hasExpectedColor ? 5 : 3,
    issue: hasExpectedColor ? null : `${expectedColor.name} not found`,
  };
}
```

### 5.3 실패 시 재시도 전략

```typescript
async function generateWithRetry(
  task: GenerationTask,
  maxAttempts: number = 3
): Promise<{ image: Blob; validation: ValidationResult }> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const image = await generateImage({...});
    const validation = await validateImage(task.card, image);

    if (validation.pass) {
      return { image, validation };
    }

    console.warn(`Attempt ${attempt} failed:`, validation.issues);

    // 마지막 시도가 아니면 seed 변경 후 재시도
    if (attempt < maxAttempts) {
      task.seed = generateNewSeed();
      await sleep(2000);
    }
  }

  throw new Error(`Failed after ${maxAttempts} attempts`);
}
```

---

## 6. 후처리 모듈

### 6.1 이미지 최적화

```typescript
async function postProcess(imageBlob: Blob): Promise<Blob> {
  const steps = [
    convertToWebP(),          // WebP 변환 (용량 -30%)
    optimizeForWeb(),         // 메타데이터 제거, 압축
    addWatermark(),           // (선택) 워터마크 추가
  ];

  let processed = imageBlob;
  for (const step of steps) {
    processed = await step(processed);
  }

  return processed;
}
```

### 6.2 파일 저장

```typescript
async function saveImage(card: CardData, imageBlob: Blob) {
  const outputPath = path.join(
    'public',
    card.image.path // "/images/tarot/major/00_fool.webp"
  );

  await fs.ensureDir(path.dirname(outputPath));
  await fs.writeFile(outputPath, Buffer.from(await imageBlob.arrayBuffer()));

  console.log(`✅ Saved: ${card.id} → ${outputPath}`);
}
```

---

## 7. 리포팅 & 로깅

### 7.1 진행 상황 로그

```typescript
interface ProgressLog {
  startTime: string;
  endTime: string | null;
  total: number;
  completed: number;
  failed: number;
  pending: number;
  totalCost: number;
  averageTimePerImage: number;
  estimatedTimeRemaining: number;
}

function updateProgress(log: ProgressLog, task: GenerationTask) {
  if (task.status === 'completed') {
    log.completed++;
  } else if (task.status === 'failed') {
    log.failed++;
  }

  log.pending = log.total - log.completed - log.failed;
  log.averageTimePerImage = calculateAverage(taskTimes);
  log.estimatedTimeRemaining = log.pending * log.averageTimePerImage;

  console.log(`
Progress: ${log.completed}/${log.total} (${((log.completed/log.total)*100).toFixed(1)}%)
Failed: ${log.failed}
Cost: $${log.totalCost.toFixed(2)}
ETA: ${formatDuration(log.estimatedTimeRemaining)}
  `);
}
```

### 7.2 최종 리포트

```markdown
# Tarot Card Generation Report

## Summary
- **Total Cards**: 78
- **Successful**: 76
- **Failed**: 2
- **Total Cost**: $23.40
- **Duration**: 2h 15m

## Failed Cards
1. **knight_pentacle** (knight_pentacles.json)
   - Attempts: 3
   - Last Error: "Aspect ratio validation failed (0.75 ≠ 0.67)"
   - Recommendation: Manual prompt adjustment needed

2. **10_sword** (10_sword.json)
   - Attempts: 3
   - Last Error: "Color palette validation failed (Amethyst not found)"
   - Recommendation: Increase color weight in prompt

## Quality Metrics
- Average Technical Quality: 4.7/5
- Average Color Accuracy: 4.5/5
- Aspect Ratio Compliance: 97.4% (76/78)

## Cost Breakdown
- Flux 2 Dev: 78 images × $0.03 = $2.34
- Retries: 15 images × $0.03 = $0.45
- Total: $2.79

## Next Steps
1. Manually fix 2 failed cards
2. Visual review of all 76 cards
3. Select final set for production
```

---

## 8. 실행 워크플로우

### 8.1 전체 프로세스

```typescript
async function runPipeline() {
  console.log('🚀 Starting Tarot Card Generation Pipeline\n');

  // 1. 초기화
  const cards = await loadAllCards();
  const checkpoint = await loadCheckpoint();
  const queue = checkpoint ? resumeQueue(checkpoint) : initQueue(cards);

  // 2. 설정 로드
  const config = {
    model: 'flux2-dev',
    template: 'A',
    resolution: { width: 768, height: 1152 },
    seed: 42,
  };

  console.log(`📋 Queue: ${queue.length} cards\n`);

  // 3. 배치 생성
  for (const task of queue) {
    try {
      console.log(`\n🎨 Generating: ${task.card.id} (${task.card.name.en})`);

      // 3.1. 프롬프트 빌드
      const prompt = buildPrompt(task.card, config.template);

      // 3.2. 이미지 생성 (재시도 포함)
      const { image, validation } = await generateWithRetry({
        ...task,
        prompt,
        ...config,
      });

      // 3.3. 후처리
      const processed = await postProcess(image);

      // 3.4. 저장
      await saveImage(task.card, processed);

      // 3.5. 로그 업데이트
      task.status = 'completed';
      updateProgress(progressLog, task);

      // 3.6. 체크포인트 저장 (10장마다)
      if (progressLog.completed % 10 === 0) {
        await saveCheckpoint(createCheckpoint(queue, progressLog));
      }

      // 3.7. Rate limit 대응
      await sleep(1000);

    } catch (error) {
      console.error(`❌ Failed: ${task.card.id}`, error);
      task.status = 'failed';
      task.error = error.message;
      updateProgress(progressLog, task);
    }
  }

  // 4. 최종 리포트
  await generateFinalReport(queue, progressLog);

  console.log('\n✅ Pipeline Complete!\n');
}
```

### 8.2 실행 명령어

```bash
# 전체 파이프라인 실행
npm run generate:cards

# 체크포인트에서 재개
npm run generate:cards --resume

# 실패한 카드만 재생성
npm run generate:cards --retry-failed

# 특정 카드만 생성 (테스트용)
npm run generate:cards --cards=00_fool,01_magician
```

---

## 9. 에러 핸들링

### 9.1 에러 유형별 대응

| 에러 유형 | 원인 | 대응 |
|----------|-----|------|
| **Rate Limit** | API 호출 제한 초과 | 자동 재시도 (exponential backoff) |
| **Validation Failure** | 품질 기준 미달 | Seed 변경 후 재생성 (최대 3회) |
| **Network Error** | 네트워크 불안정 | 자동 재시도 (최대 5회) |
| **API Error** | 서비스 장애 | 체크포인트 저장 후 중단, 알림 |
| **Out of Credits** | API 크레딧 소진 | 체크포인트 저장 후 중단, 알림 |

### 9.2 Rate Limit 전략

```typescript
async function withRateLimitRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 5
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.statusCode === 429) { // Rate Limit
        const waitTime = Math.pow(2, i) * 1000; // 1s, 2s, 4s, 8s, 16s
        console.warn(`⏳ Rate limited. Waiting ${waitTime}ms...`);
        await sleep(waitTime);
      } else {
        throw error;
      }
    }
  }

  throw new Error('Max retries exceeded');
}
```

---

## 10. 비용 관리

### 10.1 비용 추정

```typescript
function estimateCost(config: {
  totalCards: number;
  model: string;
  expectedRetryRate: number;
}): CostEstimate {
  const unitCost = {
    'flux2-dev': 0.03,
    'flux2-max': 0.05,
    'imagen4': 0.04,
  }[config.model];

  const baseCost = config.totalCards * unitCost;
  const retryCost = baseCost * config.expectedRetryRate;
  const total = baseCost + retryCost;

  return {
    base: baseCost,
    retry: retryCost,
    total,
    perCard: total / config.totalCards,
  };
}

// 예시: Flux 2 Dev, 20% 재시도율
// Base: 78 × $0.03 = $2.34
// Retry: $2.34 × 0.2 = $0.47
// Total: $2.81
```

### 10.2 비용 추적

```typescript
class CostTracker {
  private costs: { timestamp: string; amount: number; card: string }[] = [];

  recordCost(card: string, amount: number) {
    this.costs.push({ timestamp: new Date().toISOString(), amount, card });
  }

  getTotalCost(): number {
    return this.costs.reduce((sum, c) => sum + c.amount, 0);
  }

  async saveCostReport() {
    await fs.writeJSON('cost-report.json', {
      total: this.getTotalCost(),
      breakdown: this.costs,
      averagePerCard: this.getTotalCost() / this.costs.length,
    });
  }
}
```

---

## 11. 다음 단계

### 파이프라인 구현 완료 후

1. **Subtopic 06: 프로토타입 제작**
   - 5-10장으로 전체 파이프라인 테스트
   - 실제 API 호출 및 비용 확인
   - 품질 검증 및 조정

2. **Subtopic 07: 78장 전체 생성**
   - 최종 파라미터로 전체 생성
   - 수동 리뷰 및 최종 선택

---

## References

- [프롬프트 엔지니어링 실험](../experiments/04-prompt-engineering-experiment.md)
- [프롬프트 템플릿](../experiments/prompt-templates.md)
- [평가 기준](../experiments/evaluation-criteria.md)
- [기존 카드 데이터 분석](../research/internal/01-zenga-docs-analysis.md)
- [Flux 2 API 문서](https://docs.bfl.ai)

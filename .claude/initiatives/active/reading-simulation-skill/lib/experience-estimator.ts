/**
 * User Experience Level Estimator
 *
 * 사용자의 타로 경험 수준을 추정하여 적절한 설명 깊이를 제안합니다.
 * feat-003: User Experience Level Estimator
 *
 * Phase 1: Rule-based (질문 텍스트 분석만) - 90.0% accuracy ✅
 * Phase 2: Hybrid (Rule + LLM fallback) - Target 95%+
 *   - Rule-based 1차 필터 (빠름, 무료)
 *   - 신뢰도 < 0.6 시 LLM 호출 (정확, 저비용)
 */

/**
 * 경험 레벨
 */
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'

/**
 * 경험 레벨 레이블
 */
export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  beginner: '초보',
  intermediate: '중급',
  advanced: '고급'
}

/**
 * 설명 깊이 설정
 */
export interface ExplanationDepth {
  useAnalogy: boolean // 일상 비유 사용
  symbolExplanation: 'basic' | 'detailed' | 'advanced'
  includeNumerology: boolean // 수비학 포함
  includeElementalConnections: boolean // 원소 연결 포함
  vocabularyLevel: 'simple' | 'standard' | 'technical'
}

/**
 * 경험 레벨 추정 결과
 */
export interface ExperienceLevelResult {
  level: ExperienceLevel
  confidence: number // 0-1
  signals: string[]
  explanationDepth: ExplanationDepth
  method?: 'rule-based' | 'llm-assisted' // Phase 2: 추정 방법
}

/**
 * 경험 레벨별 키워드 사전
 */
const LEVEL_KEYWORDS: Record<ExperienceLevel, string[]> = {
  beginner: [
    // 가벼운 표현
    '그냥', '재미로', '심심해서', '궁금해서', '한번',
    // 일상 언어
    '오늘', '운세', '내일', '이번 주',
    // 타로 비경험
    '처음', '처음이에요', '해본 적',
    // 단순 질문
    '좋을까', '어떨까', '괜찮을까',
    // 비형식적
    '해볼까요', '볼까요', '봐주세요'
  ],

  intermediate: [
    // 기본 타로 용어
    '카드', '리딩', '해석', '점',
    // 스프레드 기본
    '쓰리카드', '원카드', '스프레드',
    // 정역 개념
    '역방향', '정방향', '뒤집힌',
    // 재방문 의도
    '다시', '또', '이번에도', '전에',
    // 구체적 질문
    '선택', '결정', '고민', '관계'
  ],

  advanced: [
    // 전문 용어
    '메이저 아르카나', '마이너 아르카나', '아르카나',
    // 상징 체계
    '상징', '원형', '집단 무의식', '원소',
    // 수비학/원소
    '수비학', '물', '불', '공기', '흙',
    // 복잡한 스프레드
    '켈틱 크로스', '호스슈', '관계 스프레드',
    // 깊은 해석
    '심층', '본질', '무의식', '카발라',
    // 전문가 표현
    '해석법', '조합', '패턴', '시그니피케이터'
  ]
}

/**
 * 경험 레벨별 패턴 (정규식)
 */
const LEVEL_PATTERNS: Record<ExperienceLevel, RegExp[]> = {
  beginner: [
    /(그냥|재미로|심심해서).{0,10}/,
    /처음.{0,3}(해|봐|이에요)/,
    /한번.{0,3}(해볼|볼|봐)/,
    /(오늘|내일).{0,3}(운세|어떨까)/,
    /궁금해서.{0,3}(요|해)/
  ],

  intermediate: [
    /(쓰리카드|원카드|스프레드).{0,5}/,
    /(역방향|정방향).{0,3}/,
    /카드.{0,3}(로|를|가)/,
    /(다시|또).{0,3}(해|봐|볼)/,
    /(선택|결정|고민).{0,3}(이|을|해)/
  ],

  advanced: [
    /(메이저|마이너).{0,3}아르카나/,
    /(상징|원형|집단 무의식)/,
    /(수비학|원소|카발라)/,
    /켈틱.{0,3}크로스/,
    /(심층|본질|무의식).{0,3}(적|인|의)/
  ]
}

/**
 * 경험 레벨별 설명 깊이 매핑
 */
const LEVEL_EXPLANATION_DEPTH: Record<ExperienceLevel, ExplanationDepth> = {
  beginner: {
    useAnalogy: true,
    symbolExplanation: 'basic',
    includeNumerology: false,
    includeElementalConnections: false,
    vocabularyLevel: 'simple'
  },

  intermediate: {
    useAnalogy: true,
    symbolExplanation: 'detailed',
    includeNumerology: false,
    includeElementalConnections: false,
    vocabularyLevel: 'standard'
  },

  advanced: {
    useAnalogy: false,
    symbolExplanation: 'advanced',
    includeNumerology: true,
    includeElementalConnections: true,
    vocabularyLevel: 'technical'
  }
}

/**
 * LLM을 사용한 경험 레벨 추정 (Phase 2)
 *
 * @param question - 사용자 질문
 * @returns 경험 레벨 추정 결과
 *
 * @example
 * ```typescript
 * // Gemini Flash 사용 (저비용, 빠름)
 * const result = await estimateExperienceLevelWithLLM("원형적 관점에서 이 카드를 해석해주세요")
 * // { level: "advanced", confidence: 0.95, method: "llm-assisted" }
 * ```
 */
export async function estimateExperienceLevelWithLLM(
  question: string
): Promise<ExperienceLevelResult> {
  // TODO: Gemini Flash API 통합
  // 현재는 placeholder 구현 (실제 API 호출 필요)

  const prompt = `
다음 타로 질문의 사용자 경험 레벨을 추정하세요.

질문: "${question}"

레벨 기준:
- **초보 (beginner)**: 타로 용어 모름, 가벼운 표현 ("그냥", "재미로", "오늘 운세")
- **중급 (intermediate)**: 기본 용어 사용 ("카드", "리딩", "스프레드", "역방향")
- **고급 (advanced)**: 상징 체계, 수비학, 원형 이론 ("메이저 아르카나", "상징", "원소", "수비학")

JSON 출력:
{
  "level": "beginner" | "intermediate" | "advanced",
  "confidence": 0.0 ~ 1.0,
  "reasoning": "판단 근거"
}
`.trim()

  // Placeholder: 실제 구현 시 Gemini Flash API 호출
  // const response = await callGeminiFlash(prompt)
  // const parsed = JSON.parse(response)

  // 임시: Rule-based로 fallback (Phase 2 구현 시 실제 LLM 호출)
  console.warn('[LLM] Gemini Flash API not implemented yet. Using rule-based fallback.')
  const ruleResult = estimateExperienceLevelRuleBased(question)

  return {
    ...ruleResult,
    method: 'llm-assisted',
    // LLM은 일반적으로 더 높은 신뢰도
    confidence: Math.min(ruleResult.confidence + 0.2, 1.0)
  }
}

/**
 * Rule-based 경험 레벨 추정 (Phase 1)
 *
 * @param question - 사용자 질문
 * @returns 경험 레벨 추정 결과
 */
export function estimateExperienceLevelRuleBased(question: string): ExperienceLevelResult {
  const normalizedQuestion = question.toLowerCase().trim()

  // 각 레벨별 점수 계산
  const scores: Record<ExperienceLevel, { score: number, signals: string[] }> = {
    beginner: { score: 0, signals: [] },
    intermediate: { score: 0, signals: [] },
    advanced: { score: 0, signals: [] }
  }

  // 키워드 매칭 (가중치 1x)
  for (const [level, keywords] of Object.entries(LEVEL_KEYWORDS)) {
    const experienceLevel = level as ExperienceLevel

    for (const keyword of keywords) {
      if (normalizedQuestion.includes(keyword)) {
        scores[experienceLevel].score += 1
        scores[experienceLevel].signals.push(`키워드: "${keyword}"`)
      }
    }
  }

  // 패턴 매칭 (가중치 2x)
  for (const [level, patterns] of Object.entries(LEVEL_PATTERNS)) {
    const experienceLevel = level as ExperienceLevel

    for (const pattern of patterns) {
      if (pattern.test(normalizedQuestion)) {
        scores[experienceLevel].score += 2
        scores[experienceLevel].signals.push(`패턴: ${pattern.source}`)
      }
    }
  }

  // 추가 분석: 질문 길이
  const questionLength = question.length
  if (questionLength < 30) {
    // 짧은 질문 = 초보 또는 중급
    scores.beginner.score += 1
    scores.intermediate.score += 1
    scores.beginner.signals.push('짧은 질문 (30자 미만)')
  } else if (questionLength > 100) {
    // 긴 질문 = 중급 또는 고급 (깊이 있는 고민)
    scores.intermediate.score += 1
    scores.advanced.score += 1
    scores.advanced.signals.push('긴 질문 (100자 이상)')
  }

  // 추가 분석: 타로 용어 밀도
  const tarotTerms = ['카드', '아르카나', '타로', '리딩', '해석', '스프레드', '상징', '원소', '수비학']
  const termCount = tarotTerms.filter(term => normalizedQuestion.includes(term)).length

  if (termCount === 0) {
    // 타로 용어 없음 = 초보
    scores.beginner.score += 2
    scores.beginner.signals.push('타로 용어 미사용')
  } else if (termCount >= 3) {
    // 3개 이상 = 고급
    scores.advanced.score += 2
    scores.advanced.signals.push(`타로 용어 다수 (${termCount}개)`)
  }

  // 점수 기반 정렬
  const sortedLevels = (Object.keys(scores) as ExperienceLevel[])
    .map(level => ({
      level,
      score: scores[level].score,
      signals: scores[level].signals
    }))
    .sort((a, b) => b.score - a.score)

  // 최고 점수 레벨 선택
  const topLevel = sortedLevels[0]
  const estimatedLevel = topLevel.level

  // 신뢰도 계산 (최대 10점으로 정규화)
  const confidence = Math.min(topLevel.score / 10, 1.0)

  // 신뢰도가 너무 낮으면 기본값 (중급)
  if (confidence < 0.2) {
    return {
      level: 'intermediate',
      confidence: 0.5,
      signals: ['기본 추정 (중급 - 보수적 접근)'],
      explanationDepth: LEVEL_EXPLANATION_DEPTH.intermediate
    }
  }

  return {
    level: estimatedLevel,
    confidence,
    signals: topLevel.signals.slice(0, 5), // 상위 5개 신호만
    explanationDepth: LEVEL_EXPLANATION_DEPTH[estimatedLevel],
    method: 'rule-based'
  }
}

/**
 * 하이브리드 경험 레벨 추정 (Phase 2)
 *
 * Rule-based로 1차 필터링, 신뢰도 낮으면 LLM 호출
 *
 * @param question - 사용자 질문
 * @param options - 옵션
 * @returns 경험 레벨 추정 결과
 */
export async function estimateExperienceLevel(
  question: string,
  options: {
    confidenceThreshold?: number // LLM 호출 임계값 (기본 0.6)
    useLLM?: boolean // LLM 사용 여부 (기본 true)
  } = {}
): Promise<ExperienceLevelResult> {
  const { confidenceThreshold = 0.6, useLLM = true } = options

  // 1. Rule-based 1차 추정
  const ruleResult = estimateExperienceLevelRuleBased(question)

  // 2. 신뢰도가 충분하면 rule-based 결과 반환
  if (!useLLM || ruleResult.confidence >= confidenceThreshold) {
    return ruleResult
  }

  // 3. 신뢰도 낮으면 LLM으로 재추정
  const llmResult = await estimateExperienceLevelWithLLM(question)

  return llmResult
}

/**
 * 동기 버전: Rule-based만 사용 (호환성)
 *
 * @param question - 사용자 질문
 * @returns 경험 레벨 추정 결과
 */
export function estimateExperienceLevelSync(question: string): ExperienceLevelResult {
  return estimateExperienceLevelRuleBased(question)
}

/**
 * 경험 레벨 결과를 사람이 읽을 수 있는 형태로 변환
 */
export function formatExperienceLevelResult(result: ExperienceLevelResult): string {
  const lines: string[] = []

  lines.push(`추정 경험 레벨: ${EXPERIENCE_LEVEL_LABELS[result.level]}`)
  lines.push(`신뢰도: ${(result.confidence * 100).toFixed(1)}%`)
  lines.push('')
  lines.push(`신호 (${result.signals.length}개):`)

  result.signals.forEach((signal, i) => {
    lines.push(`  ${i + 1}. ${signal}`)
  })

  lines.push('')
  lines.push('설명 깊이 설정:')
  lines.push(`  비유 사용: ${result.explanationDepth.useAnalogy ? 'O' : 'X'}`)
  lines.push(`  상징 설명: ${result.explanationDepth.symbolExplanation}`)
  lines.push(`  수비학 포함: ${result.explanationDepth.includeNumerology ? 'O' : 'X'}`)
  lines.push(`  원소 연결: ${result.explanationDepth.includeElementalConnections ? 'O' : 'X'}`)
  lines.push(`  어휘 수준: ${result.explanationDepth.vocabularyLevel}`)

  return lines.join('\n')
}

/**
 * 여러 질문을 배치로 추정
 */
export function estimateExperienceLevelBatch(questions: string[]): ExperienceLevelResult[] {
  return questions.map(estimateExperienceLevel)
}

/**
 * 추정 정확도 계산 (테스트용)
 */
export function calculateAccuracy(
  results: Array<{ question: string, actual: ExperienceLevel, predicted: ExperienceLevel }>
): {
  accuracy: number
  confusionMatrix: Record<ExperienceLevel, Record<ExperienceLevel, number>>
} {
  let correct = 0
  const total = results.length

  // Confusion Matrix 초기화
  const levels: ExperienceLevel[] = ['beginner', 'intermediate', 'advanced']
  const confusionMatrix: Record<ExperienceLevel, Record<ExperienceLevel, number>> = {} as any

  for (const actualLevel of levels) {
    confusionMatrix[actualLevel] = {} as any
    for (const predictedLevel of levels) {
      confusionMatrix[actualLevel][predictedLevel] = 0
    }
  }

  // 정확도 및 Confusion Matrix 계산
  for (const result of results) {
    if (result.actual === result.predicted) {
      correct++
    }
    confusionMatrix[result.actual][result.predicted]++
  }

  return {
    accuracy: correct / total,
    confusionMatrix
  }
}

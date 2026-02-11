/**
 * Depth Controller
 *
 * 질문의 깊이를 분석하여 적절한 해석 깊이를 제안합니다.
 * feat-006: Depth Controller
 *
 * Phase 1: Rule-based (키워드 + 컨텍스트 분석)
 * 목표 정확도: 70%+
 */

/**
 * 깊이 레벨
 */
export type DepthLevel = 'light' | 'balanced' | 'deep'

/**
 * 해석 길이
 */
export type InterpretationLength = 'short' | 'medium' | 'long'

/**
 * 상징 설명 깊이
 */
export type SymbolExplanation = 'minimal' | 'standard' | 'detailed'

/**
 * 철학적 깊이
 */
export type PhilosophicalDepth = 'low' | 'medium' | 'high'

/**
 * 미래 관점
 */
export type FuturePerspective = 'immediate' | 'medium-term' | 'long-term'

/**
 * 해석 가이드라인
 */
export interface InterpretationGuidelines {
  length: InterpretationLength
  symbolExplanation: SymbolExplanation
  reflectionQuestions: number // 0, 1, or 2-3
  actionItems: number // 1-2, 2-3, or 3-5
  philosophicalDepth: PhilosophicalDepth
  futurePerspective: FuturePerspective
}

/**
 * 깊이 분류 결과
 */
export interface DepthControllerResult {
  depthLevel: DepthLevel
  confidence: number // 0-1
  signals: string[] // 감지된 신호
  interpretationGuidelines: InterpretationGuidelines
}

/**
 * 깊이별 키워드 사전
 */
const DEPTH_KEYWORDS: Record<DepthLevel, string[]> = {
  light: [
    // 시간 한정
    '오늘', '이번 주', '주말', '당장', '지금',
    // 가벼운 표현
    '재미로', '궁금해서', '그냥', '한번', '심심해서',
    // 단순 질문
    '어때', '괜찮을까', '좋을까', '어떨까',
    // 일상적
    '운세', '오늘의', '이번'
  ],

  balanced: [
    // 일반적 결정
    '선택', '결정', '고민', '망설', '판단',
    // 현실적 문제
    '직장', '회사', '시험', '면접', '프로젝트',
    // 관계
    '사람', '관계', '친구', '연애', '가족',
    // 구체적 상황
    '이직', '창업', '이사', '결혼'
  ],

  deep: [
    // 실존적 키워드
    '인생', '방향', '의미', '진정한', '본질', '가치',
    // 내면 탐구
    '나는 누구', '진짜 나', '정체성', '자아',
    // 장기 관점
    '앞으로', '미래', '언젠가', '평생', '삶',
    // 고민 표현
    '길을 잃은', '모르겠', '혼란', '방황'
  ]
}

/**
 * 깊이별 패턴 (정규식)
 */
const DEPTH_PATTERNS: Record<DepthLevel, RegExp[]> = {
  light: [
    /(오늘|이번 주|주말).{0,5}(운세|어떨까|좋을까)/,
    /(재미로|궁금해서|그냥).{0,10}(해봐|볼)/,
    /어때요?$/,
    /좋을까요?$/
  ],

  balanced: [
    /(선택|결정|고민).{0,3}(이|하)/,
    /(직장|회사|이직).{0,5}(어떨|할까)/,
    /(관계|사람).{0,5}(고민|문제)/,
    /(~할까|~어떨까|~괜찮을까).{0,3}요$/
  ],

  deep: [
    /(인생|삶|미래).{0,5}(방향|의미|어떻게)/,
    /(진정한|진짜).{0,3}(나|내 모습|의미)/,
    /(길을 잃은|방황|혼란).{0,5}/,
    /(앞으로|평생|장기적).{0,5}(어떻게|무엇)/
  ]
}

/**
 * 깊이별 해석 가이드라인 매핑
 */
const DEPTH_GUIDELINES_MAP: Record<DepthLevel, InterpretationGuidelines> = {
  light: {
    length: 'short',
    symbolExplanation: 'minimal',
    reflectionQuestions: 0,
    actionItems: 2,
    philosophicalDepth: 'low',
    futurePerspective: 'immediate'
  },

  balanced: {
    length: 'medium',
    symbolExplanation: 'standard',
    reflectionQuestions: 1,
    actionItems: 3,
    philosophicalDepth: 'medium',
    futurePerspective: 'medium-term'
  },

  deep: {
    length: 'long',
    symbolExplanation: 'detailed',
    reflectionQuestions: 3,
    actionItems: 4,
    philosophicalDepth: 'high',
    futurePerspective: 'long-term'
  }
}

/**
 * 질문에서 깊이를 분류합니다
 *
 * @param question - 사용자 질문
 * @returns 깊이 분류 결과
 */
export function classifyDepth(question: string): DepthControllerResult {
  const normalizedQuestion = question.toLowerCase().trim()

  // 각 깊이별 점수 계산
  const scores: Record<DepthLevel, { score: number, signals: string[] }> = {
    light: { score: 0, signals: [] },
    balanced: { score: 0, signals: [] },
    deep: { score: 0, signals: [] }
  }

  // 키워드 매칭
  for (const [depth, keywords] of Object.entries(DEPTH_KEYWORDS)) {
    const depthLevel = depth as DepthLevel

    for (const keyword of keywords) {
      if (normalizedQuestion.includes(keyword)) {
        scores[depthLevel].score += 1
        scores[depthLevel].signals.push(`키워드: "${keyword}"`)
      }
    }
  }

  // 패턴 매칭 (가중치 2배)
  for (const [depth, patterns] of Object.entries(DEPTH_PATTERNS)) {
    const depthLevel = depth as DepthLevel

    for (const pattern of patterns) {
      if (pattern.test(normalizedQuestion)) {
        scores[depthLevel].score += 2
        scores[depthLevel].signals.push(`패턴: ${pattern.source}`)
      }
    }
  }

  // 질문 길이 분석 (긴 질문 = 심층적일 가능성)
  const questionLength = question.length
  if (questionLength > 100) {
    scores.deep.score += 1
    scores.deep.signals.push('긴 질문 (100자 이상)')
  } else if (questionLength < 30) {
    scores.light.score += 1
    scores.light.signals.push('짧은 질문 (30자 미만)')
  }

  // 물음표 개수 (많을수록 복잡한 질문)
  const questionMarks = (question.match(/\?|까|나요/g) || []).length
  if (questionMarks >= 2) {
    scores.balanced.score += 1
    scores.balanced.signals.push(`복수 질문 (${questionMarks}개)`)
  }

  // 최고 점수 깊이 찾기
  let depthLevel: DepthLevel = 'balanced' // 기본값
  let maxScore = 0

  for (const [depth, data] of Object.entries(scores)) {
    if (data.score > maxScore) {
      maxScore = data.score
      depthLevel = depth as DepthLevel
    }
  }

  // 신뢰도 계산 (0-1)
  // 최대 10점으로 정규화
  const confidence = Math.min(maxScore / 10, 1.0)

  // 신뢰도가 너무 낮으면 balanced로 기본 설정
  if (confidence < 0.2) {
    depthLevel = 'balanced'
  }

  return {
    depthLevel,
    confidence,
    signals: scores[depthLevel].signals,
    interpretationGuidelines: DEPTH_GUIDELINES_MAP[depthLevel]
  }
}

/**
 * 깊이 분류 결과를 사람이 읽을 수 있는 형태로 변환
 */
export function formatDepthResult(result: DepthControllerResult): string {
  const depthNames: Record<DepthLevel, string> = {
    light: '표면적 (가벼운)',
    balanced: '중간 (균형잡힌)',
    deep: '심층적 (깊이 있는)'
  }

  const lines: string[] = []

  lines.push(`깊이 레벨: ${depthNames[result.depthLevel]}`)
  lines.push(`신뢰도: ${(result.confidence * 100).toFixed(1)}%`)
  lines.push(`감지 신호 (${result.signals.length}개):`)

  result.signals.forEach((signal, i) => {
    lines.push(`  ${i + 1}. ${signal}`)
  })

  lines.push('')
  lines.push('해석 가이드라인:')
  lines.push(`  - 길이: ${result.interpretationGuidelines.length}`)
  lines.push(`  - 상징 설명: ${result.interpretationGuidelines.symbolExplanation}`)
  lines.push(`  - 성찰 질문: ${result.interpretationGuidelines.reflectionQuestions}개`)
  lines.push(`  - 액션 아이템: ${result.interpretationGuidelines.actionItems}개`)
  lines.push(`  - 철학적 깊이: ${result.interpretationGuidelines.philosophicalDepth}`)
  lines.push(`  - 미래 관점: ${result.interpretationGuidelines.futurePerspective}`)

  return lines.join('\n')
}

/**
 * 여러 질문을 배치로 분류
 */
export function classifyDepthBatch(questions: string[]): DepthControllerResult[] {
  return questions.map(classifyDepth)
}

/**
 * 분류 정확도 계산 (테스트용)
 */
export function calculateAccuracy(
  results: Array<{ question: string, actual: DepthLevel, predicted: DepthLevel }>
): {
  accuracy: number
  confusionMatrix: Record<DepthLevel, Record<DepthLevel, number>>
} {
  let correct = 0
  const total = results.length

  // Confusion Matrix 초기화
  const depthLevels: DepthLevel[] = ['light', 'balanced', 'deep']
  const confusionMatrix: Record<DepthLevel, Record<DepthLevel, number>> = {} as any

  for (const actualDepth of depthLevels) {
    confusionMatrix[actualDepth] = {} as any
    for (const predictedDepth of depthLevels) {
      confusionMatrix[actualDepth][predictedDepth] = 0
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

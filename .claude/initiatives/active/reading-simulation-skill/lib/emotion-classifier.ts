/**
 * Emotion Classifier
 *
 * 사용자 질문에서 감정 상태를 분류하여 적절한 톤 조정을 제안합니다.
 * feat-001: Emotion Classifier
 *
 * Phase 1: Rule-based (키워드 + 패턴 매칭)
 * 목표 정확도: 70%+
 */

/**
 * 감정 카테고리
 */
export type EmotionType = 'anxious' | 'hopeful' | 'desperate' | 'curious' | 'reflective'

/**
 * 공감 레벨
 */
export type EmpathyLevel = 'high' | 'medium' | 'low'

/**
 * 직접성 레벨
 */
export type DirectnessLevel = 'high' | 'medium' | 'low'

/**
 * 조언 구체성
 */
export type AdviceSpecificity = 'concrete' | 'balanced' | 'abstract'

/**
 * 톤 조정
 */
export interface ToneAdjustment {
  empathyLevel: EmpathyLevel
  directnessLevel: DirectnessLevel
  adviceSpecificity: AdviceSpecificity
  reassuranceNeeded: boolean
}

/**
 * 감정 분류 결과
 */
export interface EmotionClassifierResult {
  primaryEmotion: EmotionType
  confidence: number // 0-1
  signals: string[] // 감지된 신호 (키워드, 문장 패턴)
  suggestedTone: ToneAdjustment
}

/**
 * 감정별 키워드 사전
 */
const EMOTION_KEYWORDS: Record<EmotionType, string[]> = {
  anxious: [
    // 부정적 가정
    '끝날까', '실패하면', '틀렸', '망하', '안 될', '떨어질', '못 볼',
    // 불확실성
    '모르겠', '걱정', '불안', '두렵', '무섭',
    // 관계 불안
    '떠날까', '싫어할까', '미워할까', '배신', '헤어질까',
    // 미래 불안
    '어떻게 될', '괜찮을까', '문제',
    // 자기 의심
    '못할까', '부족', '자신 없', '할 수 있을까',
    // 상황 불안
    '면접', '시험', '사업이 망'
  ],

  hopeful: [
    // 긍정적 가정
    '성공할까', '잘 될까', '좋을까', '이뤄질까', '이룰 수',
    // 미래 지향
    '새로운', '시작', '기회', '가능성',
    // 기대
    '기대', '희망', '꿈', '바람',
    // 변화
    '변화', '발전', '성장', '나아질',
    // 에너지
    '도전', '시도', '해볼',
    // 구체적 상황
    '프로젝트', '사업에', '만남', '인연', '긍정적'
  ],

  desperate: [
    // 간청
    '제발', '꼭', '부탁', '간절',
    // 긴급성
    '어떻게 해야', '빨리', '당장', '지금',
    // 극단적 표현
    '죽을 것 같', '미칠 것 같', '견딜 수 없',
    // 막막함
    '막막', '답답', '힘들', '괴로',
    // 방향 상실
    '어디로', '뭘 해야', '알려주세요', '가르쳐주세요', '도와주세요'
  ],

  curious: [
    // 가벼운 표현
    '그냥', '재미로', '궁금해서', '한번',
    // 탐색
    '어떨까', '어떤지', '궁금',
    // 비형식적
    '심심해서', '해볼까',
    // 흥미
    '재미있', '신기', '흥미'
  ],

  reflective: [
    // 자기 성찰
    '돌아보', '반성', '뒤돌아보',
    // 이해 추구
    '이해하고 싶', '알고 싶', '파악하고 싶',
    // 잘못 인정
    '잘못', '실수', '후회',
    // 성장 의지
    '배우', '깨닫', '성장',
    // 내면 탐구
    '진짜 내', '나는 누구', '본질', '누구인지'
  ]
}

/**
 * 감정별 패턴 (정규식)
 */
const EMOTION_PATTERNS: Record<EmotionType, RegExp[]> = {
  anxious: [
    /(.+)(끝|헤어질|떠날|실패할|떨어질).{0,3}까/,
    /(.+)(안|못).{0,3}(될|할|볼).{0,3}까/,
    /(.+)걱정.{0,3}(이|돼|되)/,
    /(불안|두렵|무섭).{0,3}(어|습니다)/,
    /(.+)봐.{0,2}(불안|두려|무서)/,
    /(면접|시험).{0,5}(떨어질|못)/
  ],

  hopeful: [
    /(.+)(성공|잘|이뤄질).{0,3}될?.{0,3}까/,
    /새로운.{0,3}(일|시작|기회|만남)/,
    /(기대|희망).{0,3}(이|돼|되)/,
    /(프로젝트|사업).{0,3}(성공|잘)/,
    /(꿈|희망).{0,3}(이룰|있)/
  ],

  desperate: [
    /(제발|꼭|간절).{0,10}/,
    /어떻게.{0,3}(해야|하)/,
    /(빨리|당장|지금).{0,5}알려/,
    /도와주세요/
  ],

  curious: [
    /(그냥|재미로|심심해서).{0,10}/,
    /궁금해서.{0,3}(요|해)/,
    /한번.{0,3}(해볼|볼)/
  ],

  reflective: [
    /(돌아보|반성|뒤돌아보).{0,5}/,
    /(.+)(잘못|실수).{0,3}(한|했)/,
    /(배우|깨닫|성장).{0,3}(고 싶|하고 싶)/,
    /(누구|본질).{0,3}(인지|인가)/
  ]
}

/**
 * 감정별 톤 조정 매핑
 */
const EMOTION_TONE_MAP: Record<EmotionType, ToneAdjustment> = {
  anxious: {
    empathyLevel: 'high',
    directnessLevel: 'low',
    adviceSpecificity: 'balanced',
    reassuranceNeeded: true
  },

  hopeful: {
    empathyLevel: 'medium',
    directnessLevel: 'high',
    adviceSpecificity: 'concrete',
    reassuranceNeeded: false
  },

  desperate: {
    empathyLevel: 'high',
    directnessLevel: 'high',
    adviceSpecificity: 'concrete',
    reassuranceNeeded: true
  },

  curious: {
    empathyLevel: 'low',
    directnessLevel: 'medium',
    adviceSpecificity: 'balanced',
    reassuranceNeeded: false
  },

  reflective: {
    empathyLevel: 'medium',
    directnessLevel: 'low',
    adviceSpecificity: 'abstract',
    reassuranceNeeded: false
  }
}

/**
 * 질문에서 감정을 분류합니다
 *
 * @param question - 사용자 질문
 * @returns 감정 분류 결과
 */
export function classifyEmotion(question: string): EmotionClassifierResult {
  const normalizedQuestion = question.toLowerCase().trim()

  // 각 감정별 점수 계산
  const scores: Record<EmotionType, { score: number, signals: string[] }> = {
    anxious: { score: 0, signals: [] },
    hopeful: { score: 0, signals: [] },
    desperate: { score: 0, signals: [] },
    curious: { score: 0, signals: [] },
    reflective: { score: 0, signals: [] }
  }

  // 키워드 매칭
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    const emotionType = emotion as EmotionType

    for (const keyword of keywords) {
      if (normalizedQuestion.includes(keyword)) {
        scores[emotionType].score += 1
        scores[emotionType].signals.push(`키워드: "${keyword}"`)
      }
    }
  }

  // 패턴 매칭 (가중치 2배)
  for (const [emotion, patterns] of Object.entries(EMOTION_PATTERNS)) {
    const emotionType = emotion as EmotionType

    for (const pattern of patterns) {
      if (pattern.test(normalizedQuestion)) {
        scores[emotionType].score += 2
        scores[emotionType].signals.push(`패턴: ${pattern.source}`)
      }
    }
  }

  // 최고 점수 감정 찾기
  let primaryEmotion: EmotionType = 'curious' // 기본값
  let maxScore = 0

  for (const [emotion, data] of Object.entries(scores)) {
    if (data.score > maxScore) {
      maxScore = data.score
      primaryEmotion = emotion as EmotionType
    }
  }

  // 신뢰도 계산 (0-1)
  // 최대 10점으로 정규화 (키워드 5개 + 패턴 2개 * 2 = 최대 9점 가능)
  const confidence = Math.min(maxScore / 10, 1.0)

  // 신뢰도가 너무 낮으면 curious(탐색형)로 기본 설정
  if (confidence < 0.2) {
    primaryEmotion = 'curious'
  }

  return {
    primaryEmotion,
    confidence,
    signals: scores[primaryEmotion].signals,
    suggestedTone: EMOTION_TONE_MAP[primaryEmotion]
  }
}

/**
 * 감정 분류 결과를 사람이 읽을 수 있는 형태로 변환
 */
export function formatEmotionResult(result: EmotionClassifierResult): string {
  const emotionNames: Record<EmotionType, string> = {
    anxious: '불안형',
    hopeful: '기대형',
    desperate: '절박형',
    curious: '탐색형',
    reflective: '성찰형'
  }

  const lines: string[] = []

  lines.push(`감정 유형: ${emotionNames[result.primaryEmotion]}`)
  lines.push(`신뢰도: ${(result.confidence * 100).toFixed(1)}%`)
  lines.push(`감지 신호 (${result.signals.length}개):`)

  result.signals.forEach((signal, i) => {
    lines.push(`  ${i + 1}. ${signal}`)
  })

  lines.push('')
  lines.push('톤 조정:')
  lines.push(`  - 공감 레벨: ${result.suggestedTone.empathyLevel}`)
  lines.push(`  - 직접성: ${result.suggestedTone.directnessLevel}`)
  lines.push(`  - 조언 구체성: ${result.suggestedTone.adviceSpecificity}`)
  lines.push(`  - 위로 필요: ${result.suggestedTone.reassuranceNeeded ? '예' : '아니오'}`)

  return lines.join('\n')
}

/**
 * 여러 질문을 배치로 분류
 */
export function classifyEmotionBatch(questions: string[]): EmotionClassifierResult[] {
  return questions.map(classifyEmotion)
}

/**
 * 분류 정확도 계산 (테스트용)
 */
export function calculateAccuracy(
  results: Array<{ question: string, actual: EmotionType, predicted: EmotionType }>
): {
  accuracy: number
  confusionMatrix: Record<EmotionType, Record<EmotionType, number>>
} {
  let correct = 0
  const total = results.length

  // Confusion Matrix 초기화
  const emotionTypes: EmotionType[] = ['anxious', 'hopeful', 'desperate', 'curious', 'reflective']
  const confusionMatrix: Record<EmotionType, Record<EmotionType, number>> = {} as any

  for (const actualEmotion of emotionTypes) {
    confusionMatrix[actualEmotion] = {} as any
    for (const predictedEmotion of emotionTypes) {
      confusionMatrix[actualEmotion][predictedEmotion] = 0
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

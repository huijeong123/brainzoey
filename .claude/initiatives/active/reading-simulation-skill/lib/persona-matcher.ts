/**
 * Persona Matcher
 *
 * 질문의 톤과 감정을 분석하여 최적의 페르소나를 추천합니다.
 * feat-005: Persona Matcher
 *
 * Phase 1: Rule-based (키워드 + 패턴 분석)
 * 목표 정확도: 70%+
 */

/**
 * 페르소나 ID
 */
export type PersonaId = 'moon' | 'kang' | 'park' | 'yoon' | 'lee'

/**
 * 페르소나 이름 매핑
 */
export const PERSONA_NAMES: Record<PersonaId, string> = {
  moon: '문채원',
  kang: '강하율',
  park: '박도현',
  yoon: '윤시하',
  lee: '이서윤'
}

/**
 * 대안 페르소나 추천
 */
export interface AlternativeRecommendation {
  persona: PersonaId
  confidence: number // 0-1
  reason: string
}

/**
 * 페르소나 매칭 결과
 */
export interface PersonaMatcherResult {
  recommendedPersona: PersonaId
  confidence: number // 0-1
  matchReasons: string[]
  alternativePersonas: AlternativeRecommendation[]
}

/**
 * 페르소나별 키워드 사전
 */
const PERSONA_KEYWORDS: Record<PersonaId, string[]> = {
  moon: [
    // 감정 표현
    '슬퍼요', '힘들어요', '외로워요', '아파요', '우울',
    // 간청
    '제발', '도와주세요', '부탁',
    // 불안
    '걱정', '두려워요', '무서워', '불안',
    // 위로 필요
    '위로', '공감', '이해', '힘내',
    // 관계
    '외로', '혼자', '떠나', '헤어'
  ],

  kang: [
    // 시간 압박
    '빨리', '지금 당장', '서둘러', '급하',
    // 결단
    '결정해야', '해야 할지', '선택', '판단',
    // 에너지
    '열정', '도전', '성공', '이루',
    // 추진
    '실행', '행동', '움직', '시작',
    // 목표
    '성취', '달성', '해내'
  ],

  park: [
    // 객관성
    '객관적으로', '냉정하게', '이성적으로',
    // 비교
    '장단점', 'vs', '비교', '차이',
    // 논리
    '이유', '왜', '어떻게', '근거', '분석',
    // 구조
    '순서', '단계', '계획', '전략',
    // 판단
    '합리적', '논리적', '체계적'
  ],

  yoon: [
    // 감성
    '느낌이', '마음이', '감성', '영혼',
    // 열린 질문
    '어떻게 생각해요', '어떤 의미',
    // 추상
    '본질', '진실', '깊이',
    // 시적 표현
    '아름다', '고요', '평화', '내면',
    // 성찰
    '돌아보', '성찰', '깨달'
  ],

  lee: [
    // 타로 용어
    '카드', '운명', '별', '점',
    // 신비
    '우주', '에너지', '신비', '영적',
    // 호기심
    '궁금해요', '알고 싶어요', '재미있',
    // 타로 경험
    '타로', '리딩', '해석',
    // 미래
    '미래', '운세', '앞으로'
  ]
}

/**
 * 페르소나별 패턴 (정규식)
 */
const PERSONA_PATTERNS: Record<PersonaId, RegExp[]> = {
  moon: [
    /(슬프|힘들|외로|아프|우울).{0,3}(어|요|습니다)/,
    /(제발|도와주|부탁).{0,5}/,
    /(걱정|두려|무서|불안).{0,3}(워|요)/,
    /(혼자|외로).{0,5}/,
    /(떠나|헤어질).{0,3}까/
  ],

  kang: [
    /(빨리|지금|서둘러|급하).{0,5}/,
    /(결정|선택|판단).{0,3}(해야|할지)/,
    /(열정|도전|성공).{0,3}(하|할|적)/,
    /(실행|행동|움직|시작).{0,3}/,
    /(성취|달성|해내).{0,3}/
  ],

  park: [
    /(객관적|냉정하게|이성적).{0,5}/,
    /(장단점|비교|차이).{0,3}/,
    /(이유|왜|어떻게|근거|분석).{0,3}/,
    /(합리적|논리적|체계적).{0,3}/,
    /(계획|전략|단계).{0,3}/
  ],

  yoon: [
    /(느낌|마음|감성|영혼).{0,3}(이|을)/,
    /어떻게.{0,3}(생각|느끼)/,
    /(본질|진실|깊이).{0,3}/,
    /(아름다|고요|평화|내면).{0,3}/,
    /(돌아보|성찰|깨달).{0,3}/
  ],

  lee: [
    /(카드|운명|별|점).{0,3}/,
    /(우주|에너지|신비|영적).{0,3}/,
    /(궁금해|알고 싶).{0,3}(요|어)/,
    /(타로|리딩|해석).{0,3}/,
    /(미래|운세|앞으로).{0,3}/
  ]
}

/**
 * 페르소나별 특성 설명
 */
const PERSONA_CHARACTERISTICS: Record<PersonaId, string> = {
  moon: '따뜻한 공감과 위로',
  kang: '직설적인 추진력과 동기부여',
  park: '논리적 분석과 체계적 접근',
  yoon: '시적 해석과 내면 탐구',
  lee: '신비로운 타로 해석'
}

/**
 * 질문에서 최적 페르소나를 추천합니다
 *
 * @param question - 사용자 질문
 * @returns 페르소나 매칭 결과
 */
export function matchPersona(question: string): PersonaMatcherResult {
  const normalizedQuestion = question.toLowerCase().trim()

  // 각 페르소나별 점수 계산
  const scores: Record<PersonaId, { score: number, signals: string[] }> = {
    moon: { score: 0, signals: [] },
    kang: { score: 0, signals: [] },
    park: { score: 0, signals: [] },
    yoon: { score: 0, signals: [] },
    lee: { score: 0, signals: [] }
  }

  // 키워드 매칭
  for (const [persona, keywords] of Object.entries(PERSONA_KEYWORDS)) {
    const personaId = persona as PersonaId

    for (const keyword of keywords) {
      if (normalizedQuestion.includes(keyword)) {
        scores[personaId].score += 1
        scores[personaId].signals.push(`키워드: "${keyword}"`)
      }
    }
  }

  // 패턴 매칭 (가중치 2배)
  for (const [persona, patterns] of Object.entries(PERSONA_PATTERNS)) {
    const personaId = persona as PersonaId

    for (const pattern of patterns) {
      if (pattern.test(normalizedQuestion)) {
        scores[personaId].score += 2
        scores[personaId].signals.push(`패턴: ${pattern.source}`)
      }
    }
  }

  // 질문 길이 분석
  const questionLength = question.length
  if (questionLength > 100) {
    // 긴 질문 = 성찰형 (윤시하) 또는 공감형 (문채원)
    scores.yoon.score += 1
    scores.moon.score += 1
    scores.yoon.signals.push('긴 질문 (100자 이상)')
  } else if (questionLength < 30) {
    // 짧은 질문 = 신비형 (이서윤) 또는 추진형 (강하율)
    scores.lee.score += 1
    scores.kang.score += 1
    scores.lee.signals.push('짧은 질문 (30자 미만)')
  }

  // 물음표/의문형 어미 개수
  const questionMarks = (question.match(/\?|까요|ㄹ까|을까|나요/g) || []).length
  if (questionMarks >= 3) {
    // 많은 의문 = 분석형 (박도현) 또는 호기심형 (이서윤)
    scores.park.score += 1
    scores.lee.score += 1
    scores.park.signals.push(`복수 질문 (${questionMarks}개)`)
  }

  // 점수 기반 정렬
  const sortedPersonas = (Object.keys(scores) as PersonaId[])
    .map(persona => ({
      persona,
      score: scores[persona].score,
      signals: scores[persona].signals
    }))
    .sort((a, b) => b.score - a.score)

  // 최고 점수 페르소나 선택
  const topPersona = sortedPersonas[0]
  const recommendedPersona = topPersona.persona

  // 신뢰도 계산 (최대 10점으로 정규화)
  const confidence = Math.min(topPersona.score / 10, 1.0)

  // 신뢰도가 너무 낮으면 기본값 (이서윤 - 신비형)
  if (confidence < 0.2) {
    return {
      recommendedPersona: 'lee',
      confidence: 0.5,
      matchReasons: ['기본 추천 (신비로운 타로 해석)'],
      alternativePersonas: [
        { persona: 'moon', confidence: 0.4, reason: PERSONA_CHARACTERISTICS.moon },
        { persona: 'yoon', confidence: 0.3, reason: PERSONA_CHARACTERISTICS.yoon }
      ]
    }
  }

  // 매칭 이유
  const matchReasons = [
    `${PERSONA_NAMES[recommendedPersona]} - ${PERSONA_CHARACTERISTICS[recommendedPersona]}`,
    ...topPersona.signals.slice(0, 3) // 상위 3개 신호만
  ]

  // 대안 페르소나 (2순위, 3순위)
  const alternativePersonas: AlternativeRecommendation[] = sortedPersonas
    .slice(1, 3)
    .map(({ persona, score }) => ({
      persona,
      confidence: Math.min(score / 10, 1.0),
      reason: PERSONA_CHARACTERISTICS[persona]
    }))

  return {
    recommendedPersona,
    confidence,
    matchReasons,
    alternativePersonas
  }
}

/**
 * 페르소나 매칭 결과를 사람이 읽을 수 있는 형태로 변환
 */
export function formatPersonaResult(result: PersonaMatcherResult): string {
  const lines: string[] = []

  lines.push(`추천 페르소나: ${PERSONA_NAMES[result.recommendedPersona]}`)
  lines.push(`신뢰도: ${(result.confidence * 100).toFixed(1)}%`)
  lines.push('')
  lines.push(`매칭 이유 (${result.matchReasons.length}개):`)

  result.matchReasons.forEach((reason, i) => {
    lines.push(`  ${i + 1}. ${reason}`)
  })

  lines.push('')
  lines.push('대안 페르소나:')

  result.alternativePersonas.forEach((alt, i) => {
    lines.push(`  ${i + 1}. ${PERSONA_NAMES[alt.persona]} (${(alt.confidence * 100).toFixed(1)}%) - ${alt.reason}`)
  })

  return lines.join('\n')
}

/**
 * 여러 질문을 배치로 매칭
 */
export function matchPersonaBatch(questions: string[]): PersonaMatcherResult[] {
  return questions.map(matchPersona)
}

/**
 * 매칭 정확도 계산 (테스트용)
 */
export function calculateAccuracy(
  results: Array<{ question: string, actual: PersonaId, predicted: PersonaId }>
): {
  accuracy: number
  confusionMatrix: Record<PersonaId, Record<PersonaId, number>>
} {
  let correct = 0
  const total = results.length

  // Confusion Matrix 초기화
  const personaIds: PersonaId[] = ['moon', 'kang', 'park', 'yoon', 'lee']
  const confusionMatrix: Record<PersonaId, Record<PersonaId, number>> = {} as any

  for (const actualPersona of personaIds) {
    confusionMatrix[actualPersona] = {} as any
    for (const predictedPersona of personaIds) {
      confusionMatrix[actualPersona][predictedPersona] = 0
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

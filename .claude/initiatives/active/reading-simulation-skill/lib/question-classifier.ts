/**
 * Question Type Classifier
 *
 * 타로 리딩 질문을 5개 유형으로 분류
 * feat-002: Question Type Classifier
 */

import type {
  QuestionType,
  QuestionSubType,
  QuestionClassifierResult,
  ContextHint,
} from './types'

/**
 * 질문 유형별 키워드 사전
 */
const KEYWORD_DICTIONARY: Record<QuestionType, string[]> = {
  relationship: [
    '그 사람',
    '좋아하',
    '연락',
    '결혼',
    '이별',
    '친구',
    '가족',
    '상사',
    '동료',
    '연애',
    '사랑',
    '짝사랑',
    '남자친구',
    '여자친구',
    '부모',
    '형제',
    '자매',
    '관계',
    '만남',
    '소개팅',
    '데이트',
    '애인',
    '배우자',
    '이혼',
    '재회',
  ],
  career: [
    '회사',
    '이직',
    '창업',
    '학교',
    '시험',
    '승진',
    '퇴사',
    '취업',
    '직장',
    '면접',
    '일',
    '업무',
    '커리어',
    '진로',
    '전공',
    '자격증',
    '공부',
    '합격',
    '입사',
    '사업',
    '프로젝트',
    '팀',
  ],
  finance: [
    '돈',
    '투자',
    '사업',
    '주식',
    '부동산',
    '지출',
    '수입',
    '대출',
    '재정',
    '재테크',
    '저축',
    '빚',
    '금전',
    '월급',
    '보너스',
    '매출',
    '수익',
    '비용',
    '코인',
    '암호화폐',
  ],
  health: [
    '몸',
    '아프',
    '회복',
    '병원',
    '운동',
    '다이어트',
    '정신',
    '스트레스',
    '건강',
    '치료',
    '약',
    '수술',
    '질병',
    '체력',
    '피로',
    '우울',
    '불안',
    '심리',
    '상담',
    '마음',
  ],
  growth: [
    '방향',
    '의미',
    '나',
    '인생',
    '행복',
    '목표',
    '가치',
    '자아',
    '정체성',
    '꿈',
    '미래',
    '변화',
    '성장',
    '발전',
    '깨달음',
    '영적',
    '영성',
    '명상',
    '내면',
  ],
}

/**
 * 하위 유형별 키워드 사전
 */
const SUBTYPE_KEYWORDS: Record<QuestionSubType, string[]> = {
  // 관계
  romance: ['연애', '사랑', '좋아하', '남자친구', '여자친구', '애인', '짝사랑'],
  family: ['가족', '부모', '형제', '자매', '엄마', '아빠'],
  friendship: ['친구', '우정'],
  workplace: ['상사', '동료', '직장', '회사'],
  // 진로
  'job-change': ['이직', '퇴사', '회사'],
  startup: ['창업', '사업'],
  study: ['학교', '시험', '공부', '전공', '자격증'],
  promotion: ['승진', '진급'],
  // 재정
  investment: ['투자', '주식', '부동산', '코인', '암호화폐'],
  spending: ['지출', '비용', '돈'],
  business: ['사업', '매출', '수익'],
  // 건강
  physical: ['몸', '아프', '병원', '수술', '약', '치료'],
  mental: ['정신', '스트레스', '우울', '불안', '심리'],
  habits: ['운동', '다이어트', '습관'],
  // 자아 성장
  direction: ['방향', '진로', '미래'],
  meaning: ['의미', '가치', '행복'],
  identity: ['나', '자아', '정체성'],
}

/**
 * 유형별 해석 가이드
 */
const CONTEXT_HINTS: Record<QuestionType, ContextHint> = {
  relationship: {
    focus: '인간관계 역학, 감정 흐름, 상호 작용 패턴',
    avoidTopics: ['재정', '건강', '사업'],
    suggestedFraming:
      '감정과 관계 성장 관점으로 접근. 상대방의 감정과 내담자의 감정 모두 고려.',
  },
  career: {
    focus: '기회, 도전, 성장 가능성, 타이밍',
    avoidTopics: ['연애', '건강'],
    suggestedFraming:
      '커리어 성장과 기회 관점으로 접근. 장단기 전망과 구체적인 액션 아이템 제시.',
  },
  finance: {
    focus: '리스크, 타이밍, 현실적 조언, 재정 안정성',
    avoidTopics: ['연애', '건강', '영적 성장'],
    suggestedFraming:
      '재정 안정성과 리스크 관점으로 접근. 현실적이고 신중한 조언 제공.',
  },
  health: {
    focus: '회복, 균형, 자기 돌봄, 심신 건강',
    avoidTopics: ['재정', '사업'],
    suggestedFraming:
      '심신 건강과 균형 관점으로 접근. 회복과 자기 돌봄 강조. (의료 조언 제외)',
  },
  growth: {
    focus: '내면 탐색, 가치 발견, 인생 방향, 자아 정체성',
    avoidTopics: ['구체적 재정 조언', '의료 조언'],
    suggestedFraming:
      '영적 성장과 자아 발견 관점으로 접근. 내면의 목소리와 진정한 욕구 탐색.',
  },
}

/**
 * 질문 분류 메인 함수
 */
export function classifyQuestion(question: string): QuestionClassifierResult {
  const normalizedQuestion = question.toLowerCase()

  // 1단계: 키워드 매칭
  const typeScores = calculateTypeScores(normalizedQuestion)

  // 2단계: 문장 구조 분석 (가중치 추가)
  applyStructureBonus(normalizedQuestion, typeScores)

  // 3단계: 최고 점수 유형 선택
  const sortedTypes = Object.entries(typeScores)
    .sort(([, a], [, b]) => b - a)
    .map(([type]) => type as QuestionType)

  const primaryType = sortedTypes[0]
  const primaryScore = typeScores[primaryType]
  const secondaryType =
    typeScores[sortedTypes[1]] > 0 ? sortedTypes[1] : undefined

  // 확신도 계산
  const confidence = calculateConfidence(primaryScore, typeScores)

  // 하위 유형 감지
  const subType = detectSubType(normalizedQuestion, primaryType)

  // 감지된 키워드 추출
  const keywords = extractKeywords(normalizedQuestion, primaryType)

  // 해석 가이드
  const contextHints = CONTEXT_HINTS[primaryType]

  // 분류 근거
  const reasoning = generateReasoning(
    primaryType,
    primaryScore,
    keywords,
    confidence
  )

  return {
    primaryType,
    subType,
    secondaryType,
    confidence,
    keywords,
    contextHints,
    reasoning,
  }
}

/**
 * 유형별 키워드 매칭 점수 계산
 */
function calculateTypeScores(question: string): Record<QuestionType, number> {
  const scores: Record<QuestionType, number> = {
    relationship: 0,
    career: 0,
    finance: 0,
    health: 0,
    growth: 0,
  }

  for (const [type, keywords] of Object.entries(KEYWORD_DICTIONARY)) {
    for (const keyword of keywords) {
      if (question.includes(keyword)) {
        scores[type as QuestionType] += 1
      }
    }
  }

  return scores
}

/**
 * 문장 구조 기반 가중치 추가
 */
function applyStructureBonus(
  question: string,
  scores: Record<QuestionType, number>
): void {
  // "~와의 관계" → 관계
  if (/와의?\s*관계|과의?\s*관계/.test(question)) {
    scores.relationship += 2
  }

  // "~해야 할까" (회사/학교 맥락) → 진로
  if (
    /해야\s*할까|그만둬야|시작해야/.test(question) &&
    (question.includes('회사') || question.includes('학교'))
  ) {
    scores.career += 2
  }

  // "~에 투자" → 재정
  if (/투자|매수|매도/.test(question)) {
    scores.finance += 2
  }

  // "건강" 명시적 언급 → 건강
  if (/건강|회복|치료/.test(question)) {
    scores.health += 2
  }

  // "인생", "방향", "의미" → 자아 성장
  if (/인생|방향|의미|가치/.test(question)) {
    scores.growth += 2
  }
}

/**
 * 확신도 계산
 */
function calculateConfidence(
  primaryScore: number,
  scores: Record<QuestionType, number>
): number {
  const totalScore = Object.values(scores).reduce((sum, s) => sum + s, 0)

  if (totalScore === 0) {
    return 0.4 // 불분명한 질문
  }

  const ratio = primaryScore / totalScore

  if (ratio >= 0.8) {
    return 0.9 // 단일 유형 명확
  } else if (ratio >= 0.5) {
    return 0.7 // 주 유형 우세
  } else {
    return 0.5 // 복합 질문
  }
}

/**
 * 하위 유형 감지
 */
function detectSubType(
  question: string,
  primaryType: QuestionType
): QuestionSubType | undefined {
  // 주 유형과 관련된 하위 유형만 검사
  const relevantSubTypes: Record<QuestionType, QuestionSubType[]> = {
    relationship: ['romance', 'family', 'friendship', 'workplace'],
    career: ['job-change', 'startup', 'study', 'promotion'],
    finance: ['investment', 'spending', 'business'],
    health: ['physical', 'mental', 'habits'],
    growth: ['direction', 'meaning', 'identity'],
  }

  const candidates = relevantSubTypes[primaryType]
  let maxScore = 0
  let bestSubType: QuestionSubType | undefined

  for (const subType of candidates) {
    const keywords = SUBTYPE_KEYWORDS[subType]
    let score = 0

    for (const keyword of keywords) {
      if (question.includes(keyword)) {
        score += 1
      }
    }

    if (score > maxScore) {
      maxScore = score
      bestSubType = subType
    }
  }

  return maxScore > 0 ? bestSubType : undefined
}

/**
 * 감지된 키워드 추출
 */
function extractKeywords(
  question: string,
  primaryType: QuestionType
): string[] {
  const keywords = KEYWORD_DICTIONARY[primaryType]
  const detected: string[] = []

  for (const keyword of keywords) {
    if (question.includes(keyword)) {
      detected.push(keyword)
    }
  }

  return detected
}

/**
 * 분류 근거 생성
 */
function generateReasoning(
  primaryType: QuestionType,
  score: number,
  keywords: string[],
  confidence: number
): string {
  const typeNames: Record<QuestionType, string> = {
    relationship: '관계',
    career: '진로',
    finance: '재정',
    health: '건강',
    growth: '자아 성장',
  }

  if (keywords.length === 0) {
    return '명확한 키워드가 감지되지 않아 일반 해석을 제공합니다.'
  }

  const keywordList = keywords.slice(0, 3).join(', ')
  const typeName = typeNames[primaryType]

  if (confidence >= 0.8) {
    return `"${keywordList}" 등의 키워드로 ${typeName} 유형으로 명확히 분류되었습니다. (신뢰도: ${(confidence * 100).toFixed(0)}%)`
  } else if (confidence >= 0.6) {
    return `"${keywordList}" 등의 키워드로 ${typeName} 유형으로 분류되었습니다. (신뢰도: ${(confidence * 100).toFixed(0)}%)`
  } else {
    return `복합적인 질문입니다. "${keywordList}" 키워드를 중심으로 ${typeName} 관점에서 해석합니다. (신뢰도: ${(confidence * 100).toFixed(0)}%)`
  }
}

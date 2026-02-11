/**
 * Quality Metrics Calculator
 *
 * 5개 차원의 품질 메트릭을 계산하는 Rule-based 로직
 * feat-008: Multi-dimensional Quality Metrics
 */

import type {
  InterpretationInput,
  MetricScore,
  QualityMetrics,
  MetricBreakdown,
  Signal,
} from './types'
import { METRIC_WEIGHTS } from './types'

/**
 * 1. 구체성 점수 계산 (Specificity Score)
 *
 * 측정 항목:
 * - 액션 아이템 개수
 * - 시간 프레임 제시
 * - 구체적 방법 언급
 */
export function calculateSpecificity(input: InterpretationInput): MetricScore {
  const { text } = input
  const signals: Signal[] = []
  let score = 0

  // 액션 아이템 패턴
  const actionPatterns = [
    /목표.*설정/g,
    /계획.*세우/g,
    /시작하/g,
    /실행하/g,
    /작성하/g,
    /~을.*해.*보/g,
    /단계/g,
  ]

  const actionMatches = actionPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (actionMatches === 0) {
    signals.push({
      type: 'action_items',
      value: 0,
      contribution: 0,
      description: '액션 아이템 없음',
    })
  } else if (actionMatches <= 2) {
    score += 30
    signals.push({
      type: 'action_items',
      value: actionMatches,
      contribution: 30,
      description: `액션 아이템 ${actionMatches}개 발견`,
    })
  } else {
    score += 40
    signals.push({
      type: 'action_items',
      value: actionMatches,
      contribution: 40,
      description: `액션 아이템 ${actionMatches}개 발견 (풍부함)`,
    })
  }

  // 시간 프레임 패턴
  const timeFramePatterns = [
    /오늘/g,
    /내일/g,
    /이번 주/g,
    /다음 주/g,
    /한 달/g,
    /곧/g,
    /지금 당장/g,
    /바로/g,
  ]

  const timeMatches = timeFramePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (timeMatches > 0) {
    score += 20
    signals.push({
      type: 'time_frame',
      value: timeMatches,
      contribution: 20,
      description: `시간 프레임 ${timeMatches}회 포함`,
    })
  }

  // 구체적 방법 언급
  const specificMethodPatterns = [
    /목록/g,
    /노트/g,
    /일기/g,
    /명상/g,
    /운동/g,
    /대화/g,
    /만나/g,
    /연락/g,
    /검색/g,
  ]

  const methodMatches = specificMethodPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (methodMatches > 0) {
    score += 30
    signals.push({
      type: 'specific_method',
      value: methodMatches,
      contribution: 30,
      description: `구체적 방법 ${methodMatches}회 제시`,
    })
  }

  // 모호한 표현 감점
  const vaguePatterns = [/어쩌면/g, /아마도/g, /그럴 수도/g, /~일지도/g]

  const vagueMatches = vaguePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (vagueMatches > 2) {
    score -= 10
    signals.push({
      type: 'vague_expression',
      value: vagueMatches,
      contribution: -10,
      description: `모호한 표현 ${vagueMatches}회 (감점)`,
    })
  }

  // 최종 점수 정규화
  const finalScore = Math.max(0, Math.min(100, score))

  return {
    score: finalScore,
    confidence: 0.75, // Rule-based 신뢰도
    signals,
  }
}

/**
 * 2. 페르소나 일관성 점수 (Persona Consistency Score)
 *
 * 측정 항목:
 * - 대표 표현 사용 빈도
 * - 말투 일관성 (반말/존댓말)
 * - 페르소나 특유의 어휘
 */
export function calculatePersonaConsistency(
  input: InterpretationInput
): MetricScore {
  const { text, personaId } = input
  const signals: Signal[] = []
  let score = 50 // 기본 점수

  if (!personaId) {
    return {
      score: 50,
      confidence: 0.5,
      signals: [
        {
          type: 'no_persona',
          value: 'unknown',
          contribution: 0,
          description: '페르소나 정보 없음 (기본 점수)',
        },
      ],
    }
  }

  // 페르소나별 대표 표현
  const personaSignatures: Record<string, string[]> = {
    hayul: ['어머', '어머!', '~다니까', '~라니까', '그냥', '딱', '팍'],
    seoyun: ['~네요', '~하시는군요', '~하셨군요', '조심스럽', '천천히'],
    jiwon: ['실용적', '효율적', '전략', '계획', '단계별', '우선순위'],
    minjae: ['철학', '본질', '깊이', '의미', '성찰', '원형'],
    yuna: ['느낌', '직관', '에너지', '흐름', '자연스럽', '순수'],
  }

  const signatures = personaSignatures[personaId] || []

  // 대표 표현 사용 빈도
  const signatureMatches = signatures.reduce((count, signature) => {
    const regex = new RegExp(signature, 'g')
    const matches = text.match(regex)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (signatureMatches >= 3) {
    score += 30
    signals.push({
      type: 'signature_expression',
      value: signatureMatches,
      contribution: 30,
      description: `대표 표현 ${signatureMatches}회 사용 (우수)`,
    })
  } else if (signatureMatches >= 1) {
    score += 15
    signals.push({
      type: 'signature_expression',
      value: signatureMatches,
      contribution: 15,
      description: `대표 표현 ${signatureMatches}회 사용`,
    })
  } else {
    score -= 10
    signals.push({
      type: 'signature_expression',
      value: 0,
      contribution: -10,
      description: '대표 표현 부족 (감점)',
    })
  }

  // 말투 일관성 (반말/존댓말)
  const banmalPatterns = [/~야/g, /~지/g, /~어/g, /~아/g]
  const jonnaetmalPatterns = [/~요/g, /~습니다/g, /~세요/g]

  const banmalCount = banmalPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  const jonnaetmalCount = jonnaetmalPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  // 일관성 체크 (한쪽이 압도적이면 일관적)
  if (banmalCount > jonnaetmalCount * 2 || jonnaetmalCount > banmalCount * 2) {
    score += 20
    signals.push({
      type: 'tone_consistency',
      value: 'consistent',
      contribution: 20,
      description: '말투 일관성 유지',
    })
  } else if (banmalCount > 0 && jonnaetmalCount > 0) {
    score -= 15
    signals.push({
      type: 'tone_consistency',
      value: 'mixed',
      contribution: -15,
      description: '반말/존댓말 혼용 (감점)',
    })
  }

  // 최종 점수 정규화
  const finalScore = Math.max(0, Math.min(100, score))

  return {
    score: finalScore,
    confidence: 0.7,
    signals,
  }
}

/**
 * 3. 액션 지향성 점수 (Action Orientation Score)
 *
 * 측정 항목:
 * - "~하세요" 형태 권유
 * - 실행 가능한 조언
 * - 첫 단계 명확성
 */
export function calculateActionOrientation(
  input: InterpretationInput
): MetricScore {
  const { text } = input
  const signals: Signal[] = []
  let score = 0

  // "~하세요" 형태 권유
  const actionAdvicePatterns = [
    /~하세요/g,
    /~해보세요/g,
    /~해봐/g,
    /~해/g,
    /~하자/g,
    /~하는 게/g,
  ]

  const adviceMatches = actionAdvicePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (adviceMatches >= 5) {
    score += 40
    signals.push({
      type: 'action_advice',
      value: adviceMatches,
      contribution: 40,
      description: `액션 권유 ${adviceMatches}회 (풍부함)`,
    })
  } else if (adviceMatches >= 2) {
    score += 25
    signals.push({
      type: 'action_advice',
      value: adviceMatches,
      contribution: 25,
      description: `액션 권유 ${adviceMatches}회`,
    })
  } else {
    signals.push({
      type: 'action_advice',
      value: adviceMatches,
      contribution: 0,
      description: `액션 권유 ${adviceMatches}회 (부족)`,
    })
  }

  // 단계별 제시
  const stepPatterns = [/첫째/g, /둘째/g, /먼저/g, /그다음/g, /마지막/g]

  const stepMatches = stepPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (stepMatches >= 2) {
    score += 30
    signals.push({
      type: 'step_by_step',
      value: stepMatches,
      contribution: 30,
      description: '단계별 조언 제시',
    })
  }

  // 추상적 조언 감점
  const abstractPatterns = [
    /용기/g,
    /희망/g,
    /긍정적/g,
    /마음가짐/g,
    /자신감/g,
  ]

  const abstractMatches = abstractPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (abstractMatches > 3) {
    score -= 15
    signals.push({
      type: 'abstract_advice',
      value: abstractMatches,
      contribution: -15,
      description: `추상적 조언 ${abstractMatches}회 (감점)`,
    })
  }

  // 실행 가능한 동사
  const actionableVerbs = [
    /시작/g,
    /만들/g,
    /작성/g,
    /준비/g,
    /연습/g,
    /시도/g,
    /시행/g,
  ]

  const actionableMatches = actionableVerbs.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (actionableMatches >= 3) {
    score += 30
    signals.push({
      type: 'actionable_verbs',
      value: actionableMatches,
      contribution: 30,
      description: `실행 가능한 동사 ${actionableMatches}회`,
    })
  }

  // 최종 점수 정규화
  const finalScore = Math.max(0, Math.min(100, score))

  return {
    score: finalScore,
    confidence: 0.75,
    signals,
  }
}

/**
 * 4. 공감도 점수 (Empathy Score)
 *
 * 측정 항목:
 * - 감정 인정 표현
 * - 판단 없는 수용
 * - 공감 키워드
 */
export function calculateEmpathy(input: InterpretationInput): MetricScore {
  const { text } = input
  const signals: Signal[] = []
  let score = 0

  // 감정 인정 표현
  const emotionAcknowledgement = [
    /힘드/g,
    /어렵/g,
    /~셨군요/g,
    /~하셨네요/g,
    /~느끼/g,
    /마음/g,
  ]

  const emotionMatches = emotionAcknowledgement.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (emotionMatches >= 3) {
    score += 35
    signals.push({
      type: 'emotion_acknowledgement',
      value: emotionMatches,
      contribution: 35,
      description: `감정 인정 표현 ${emotionMatches}회 (우수)`,
    })
  } else if (emotionMatches >= 1) {
    score += 20
    signals.push({
      type: 'emotion_acknowledgement',
      value: emotionMatches,
      contribution: 20,
      description: `감정 인정 표현 ${emotionMatches}회`,
    })
  }

  // 판단 없는 수용
  const acceptancePatterns = [
    /당연/g,
    /그럴 수/g,
    /충분/g,
    /괜찮/g,
    /이해/g,
    /자연스럽/g,
  ]

  const acceptanceMatches = acceptancePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (acceptanceMatches >= 2) {
    score += 30
    signals.push({
      type: 'acceptance',
      value: acceptanceMatches,
      contribution: 30,
      description: `수용적 표현 ${acceptanceMatches}회`,
    })
  }

  // 공감 키워드
  const empathyKeywords = [
    /함께/g,
    /응원/g,
    /지지/g,
    /곁/g,
    /걱정/g,
    /안심/g,
  ]

  const empathyMatches = empathyKeywords.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (empathyMatches >= 2) {
    score += 25
    signals.push({
      type: 'empathy_keywords',
      value: empathyMatches,
      contribution: 25,
      description: `공감 키워드 ${empathyMatches}회 사용`,
    })
  }

  // 판단적 표현 감점
  const judgementalPatterns = [/~해야/g, /~안 돼/g, /잘못/g, /틀렸/g]

  const judgementalMatches = judgementalPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (judgementalMatches > 2) {
    score -= 20
    signals.push({
      type: 'judgemental',
      value: judgementalMatches,
      contribution: -20,
      description: `판단적 표현 ${judgementalMatches}회 (감점)`,
    })
  }

  // 최종 점수 정규화
  const finalScore = Math.max(0, Math.min(100, score))

  return {
    score: finalScore,
    confidence: 0.7,
    signals,
  }
}

/**
 * 5. 통찰력 점수 (Insight Score)
 *
 * 측정 항목:
 * - 질문 이면의 고민 파악
 * - 새로운 관점 제시
 * - 성찰 질문 품질
 */
export function calculateInsight(input: InterpretationInput): MetricScore {
  const { text, question } = input
  const signals: Signal[] = []
  let score = 0

  // 성찰 질문 패턴
  const reflectionPatterns = [
    /진짜.*무엇/g,
    /왜.*생각/g,
    /어떤.*의미/g,
    /스스로.*물어/g,
    /\?$/gm, // 물음표로 끝나는 문장
  ]

  const reflectionMatches = reflectionPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (reflectionMatches >= 2) {
    score += 30
    signals.push({
      type: 'reflection_questions',
      value: reflectionMatches,
      contribution: 30,
      description: `성찰 질문 ${reflectionMatches}개 제시`,
    })
  } else if (reflectionMatches >= 1) {
    score += 15
    signals.push({
      type: 'reflection_questions',
      value: reflectionMatches,
      contribution: 15,
      description: `성찰 질문 ${reflectionMatches}개 제시`,
    })
  }

  // 새로운 관점 제시
  const perspectivePatterns = [
    /다른 관점/g,
    /역설적/g,
    /사실은/g,
    /실제로는/g,
    /근본적/g,
    /본질/g,
  ]

  const perspectiveMatches = perspectivePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (perspectiveMatches >= 2) {
    score += 35
    signals.push({
      type: 'new_perspective',
      value: perspectiveMatches,
      contribution: 35,
      description: `새로운 관점 ${perspectiveMatches}회 제시`,
    })
  }

  // 깊이 있는 해석 키워드
  const depthKeywords = [
    /패턴/g,
    /연결/g,
    /관계/g,
    /흐름/g,
    /변화/g,
    /성장/g,
    /전환/g,
  ]

  const depthMatches = depthKeywords.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (depthMatches >= 3) {
    score += 25
    signals.push({
      type: 'depth_keywords',
      value: depthMatches,
      contribution: 25,
      description: `깊이 있는 해석 키워드 ${depthMatches}회`,
    })
  }

  // 질문 이면 파악 (선택적)
  if (question) {
    const questionKeywords = question.match(/\S+/g) || []
    const questionReflection = questionKeywords.some((keyword) =>
      text.includes(keyword)
    )

    if (questionReflection) {
      score += 10
      signals.push({
        type: 'question_reflection',
        value: 'yes',
        contribution: 10,
        description: '질문 맥락 반영',
      })
    }
  }

  // 최종 점수 정규화
  const finalScore = Math.max(0, Math.min(100, score))

  return {
    score: finalScore,
    confidence: 0.65,
    signals,
  }
}

/**
 * 전체 품질 메트릭 계산
 */
export function calculateQualityMetrics(
  input: InterpretationInput
): QualityMetrics {
  // 개별 메트릭 계산
  const specificity = calculateSpecificity(input)
  const personaConsistency = calculatePersonaConsistency(input)
  const actionOrientation = calculateActionOrientation(input)
  const empathy = calculateEmpathy(input)
  const insight = calculateInsight(input)

  // 가중 평균 계산
  const totalScore =
    specificity.score * METRIC_WEIGHTS.specificity +
    personaConsistency.score * METRIC_WEIGHTS.personaConsistency +
    actionOrientation.score * METRIC_WEIGHTS.actionOrientation +
    empathy.score * METRIC_WEIGHTS.empathy +
    insight.score * METRIC_WEIGHTS.insight

  // Breakdown 생성
  const breakdown: MetricBreakdown[] = [
    {
      dimension: 'specificity',
      score: specificity.score,
      weight: METRIC_WEIGHTS.specificity,
      contribution: specificity.score * METRIC_WEIGHTS.specificity,
      details: specificity.signals.map((s) => s.description),
    },
    {
      dimension: 'personaConsistency',
      score: personaConsistency.score,
      weight: METRIC_WEIGHTS.personaConsistency,
      contribution: personaConsistency.score * METRIC_WEIGHTS.personaConsistency,
      details: personaConsistency.signals.map((s) => s.description),
    },
    {
      dimension: 'actionOrientation',
      score: actionOrientation.score,
      weight: METRIC_WEIGHTS.actionOrientation,
      contribution: actionOrientation.score * METRIC_WEIGHTS.actionOrientation,
      details: actionOrientation.signals.map((s) => s.description),
    },
    {
      dimension: 'empathy',
      score: empathy.score,
      weight: METRIC_WEIGHTS.empathy,
      contribution: empathy.score * METRIC_WEIGHTS.empathy,
      details: empathy.signals.map((s) => s.description),
    },
    {
      dimension: 'insight',
      score: insight.score,
      weight: METRIC_WEIGHTS.insight,
      contribution: insight.score * METRIC_WEIGHTS.insight,
      details: insight.signals.map((s) => s.description),
    },
  ]

  // 개선 권장사항 생성
  const recommendations = generateRecommendations(breakdown)

  return {
    specificity,
    personaConsistency,
    actionOrientation,
    empathy,
    insight,
    totalScore: Math.round(totalScore * 10) / 10, // 소수점 1자리
    breakdown,
    recommendations,
  }
}

/**
 * 개선 권장사항 생성
 */
function generateRecommendations(breakdown: MetricBreakdown[]): string[] {
  const recommendations: string[] = []

  // 점수가 낮은 순으로 정렬
  const sorted = [...breakdown].sort((a, b) => a.score - b.score)

  // 상위 3개 저점수 차원에 대해 권장사항 생성
  const dimensionLabels: Record<string, string> = {
    specificity: '구체성',
    personaConsistency: '페르소나 일관성',
    actionOrientation: '액션 지향성',
    empathy: '공감도',
    insight: '통찰력',
  }

  const dimensionRecommendations: Record<string, string> = {
    specificity: '더 구체적인 액션 아이템과 시간 프레임 제시 필요',
    personaConsistency: '페르소나 대표 표현 사용 빈도를 높이고 말투 일관성 유지',
    actionOrientation: '실행 가능한 조언을 더 많이 제공하고 단계별로 제시',
    empathy: '감정 인정 표현을 추가하고 판단적 표현 줄이기',
    insight: '성찰 질문을 추가하고 새로운 관점 제시',
  }

  for (let i = 0; i < Math.min(3, sorted.length); i++) {
    const dimension = sorted[i].dimension
    if (sorted[i].score < 70) {
      recommendations.push(
        `${dimensionLabels[dimension]}: ${dimensionRecommendations[dimension]}`
      )
    }
  }

  // 모든 점수가 70 이상이면
  if (recommendations.length === 0) {
    recommendations.push('전반적으로 우수한 품질입니다. 현재 수준 유지')
  }

  return recommendations
}

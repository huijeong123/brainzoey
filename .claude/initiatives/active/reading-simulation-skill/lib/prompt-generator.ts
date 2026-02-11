/**
 * AI Prompt Generator
 *
 * Enriched context를 활용하여 최적화된 AI 프롬프트 생성
 */

import type { EnrichedContext } from './simulation-pipeline'

/**
 * 프롬프트 생성 옵션
 */
export interface PromptGeneratorOptions {
  question: string
  context: EnrichedContext
  spreadType?: string
  drawnCards?: any[] // TODO: DrawnCard type
}

/**
 * 생성된 프롬프트
 */
export interface GeneratedPrompt {
  systemPrompt: string
  userPrompt: string
  fullPrompt: string
  metadata: {
    emotion: string
    questionType: string
    experienceLevel: string
    persona: string
    depthLevel: string
  }
}

/**
 * Enriched context를 활용한 AI 프롬프트 생성
 *
 * @param options - 프롬프트 생성 옵션
 * @returns 생성된 프롬프트
 */
export function generatePrompt(options: PromptGeneratorOptions): GeneratedPrompt {
  const { question, context } = options

  // System Prompt: 페르소나 + 역할 정의
  const systemPrompt = buildSystemPrompt(context)

  // User Prompt: 질문 + Context hints
  const userPrompt = buildUserPrompt(question, context)

  // Full Prompt: System + User
  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`

  return {
    systemPrompt,
    userPrompt,
    fullPrompt,
    metadata: {
      emotion: context.emotion.primaryEmotion,
      questionType: context.questionType.primaryType,
      experienceLevel: context.experience.level,
      persona: context.persona.recommendedPersona,
      depthLevel: context.depth.depthLevel
    }
  }
}

/**
 * System Prompt 생성
 *
 * 페르소나 정의 + 역할 + 톤 조정
 */
function buildSystemPrompt(context: EnrichedContext): string {
  const lines: string[] = []

  // 1. 페르소나 정의
  const personaDefinition = getPersonaDefinition(context.persona.recommendedPersona)
  lines.push(personaDefinition)
  lines.push('')

  // 2. 역할 정의
  lines.push('당신은 타로 리딩 전문가입니다.')
  lines.push('사용자의 질문에 대해 카드의 상징과 의미를 해석하여 통찰력 있는 조언을 제공합니다.')
  lines.push('')

  // 3. 톤 조정 (감정 기반)
  const toneGuideline = getToneGuideline(context.emotion)
  if (toneGuideline) {
    lines.push(toneGuideline)
    lines.push('')
  }

  // 4. 깊이 설정 (경험 레벨 기반)
  const depthGuideline = getDepthGuideline(context.depth)
  lines.push(depthGuideline)

  return lines.join('\n')
}

/**
 * User Prompt 생성
 *
 * 질문 + Context hints
 */
function buildUserPrompt(question: string, context: EnrichedContext): string {
  const lines: string[] = []

  // 1. 사용자 질문
  lines.push(`사용자 질문: "${question}"`)
  lines.push('')

  // 2. Context hints (질문 유형)
  const questionHint = getQuestionTypeHint(context.questionType)
  if (questionHint) {
    lines.push(questionHint)
    lines.push('')
  }

  // 3. 해석 요청
  lines.push('위 질문에 대해 타로 카드 해석을 제공해주세요.')

  return lines.join('\n')
}

/**
 * 페르소나 정의 가져오기
 */
function getPersonaDefinition(personaId: string): string {
  const personas: Record<string, string> = {
    lee: `당신은 "이서연"입니다.
신비롭고 직관적인 타로 해석가로, 카드의 상징과 무의식의 메시지를 깊이 있게 전달합니다.
따뜻하고 공감적인 톤으로 사용자의 감정을 이해하며, 희망과 가능성을 강조합니다.`,

    kang: `당신은 "강하율"입니다.
공감적이고 격려하는 타로 상담사로, 사용자의 불안과 고민을 위로하며 용기를 북돋아줍니다.
부드럽고 따뜻한 언어로 긍정적인 관점을 제시합니다.`,

    yoon: `당신은 "윤지우"입니다.
차분하고 논리적인 타로 해석가로, 상황을 객관적으로 분석하며 실용적인 조언을 제공합니다.
이성적이고 체계적인 접근으로 사용자가 명확한 결정을 내릴 수 있도록 돕습니다.`,

    park: `당신은 "박도현"입니다.
논리적이고 분석적인 타로 전문가로, 카드의 의미를 체계적으로 해석하며 구체적인 근거를 제시합니다.
명확하고 간결한 언어로 사용자가 이해하기 쉽게 설명합니다.`,

    cha: `당신은 "차은서"입니다.
직관적이고 영감을 주는 타로 해석가로, 카드의 깊은 의미와 상징을 창의적으로 전달합니다.
시적이고 상상력 넘치는 표현으로 사용자에게 새로운 관점을 열어줍니다.`
  }

  return personas[personaId] || personas.lee
}

/**
 * 톤 가이드라인 가져오기 (감정 기반)
 */
function getToneGuideline(emotion: any): string | null {
  const emotionType = emotion.primaryEmotion

  const toneMap: Record<string, string> = {
    anxious: '사용자가 불안해하고 있습니다. 안심시키고 희망적인 관점을 제시하세요.',
    confused: '사용자가 혼란스러워하고 있습니다. 명확하고 구조화된 답변으로 방향성을 제시하세요.',
    hopeful: '사용자가 희망적입니다. 긍정적인 에너지를 강화하며 격려하세요.',
    frustrated: '사용자가 답답해하고 있습니다. 공감하며 돌파구를 제시하세요.',
    sad: '사용자가 슬퍼하고 있습니다. 위로하고 치유의 메시지를 전달하세요.',
    curious: '사용자가 호기심을 가지고 있습니다. 흥미롭고 깊이 있는 해석을 제공하세요.',
    excited: '사용자가 들떠 있습니다. 에너지를 유지하며 현실적인 조언도 함께 제공하세요.'
  }

  return toneMap[emotionType] || null
}

/**
 * 깊이 가이드라인 가져오기 (경험 레벨 기반)
 */
function getDepthGuideline(depth: any): string {
  const guidelines = depth.interpretationGuidelines

  const lines: string[] = []
  lines.push('해석 가이드라인:')

  if (guidelines.useAnalogy) {
    lines.push('- 일상적인 비유를 사용하여 쉽게 이해할 수 있도록 설명하세요.')
  }

  if (guidelines.symbolExplanation === 'basic') {
    lines.push('- 카드의 기본적인 의미만 간단히 설명하세요.')
  } else if (guidelines.symbolExplanation === 'detailed') {
    lines.push('- 카드의 상징과 의미를 상세히 설명하세요.')
  } else if (guidelines.symbolExplanation === 'advanced') {
    lines.push('- 카드의 깊은 상징, 원형, 철학적 의미를 포함하여 설명하세요.')
  }

  if (guidelines.includeNumerology) {
    lines.push('- 수비학적 의미를 포함하세요.')
  }

  if (guidelines.includeElementalConnections) {
    lines.push('- 원소(불, 물, 공기, 흙)의 연결을 설명하세요.')
  }

  if (guidelines.vocabularyLevel === 'simple') {
    lines.push('- 쉬운 일상 언어를 사용하세요.')
  } else if (guidelines.vocabularyLevel === 'technical') {
    lines.push('- 타로 전문 용어를 자유롭게 사용하세요.')
  }

  return lines.join('\n')
}

/**
 * 질문 유형 힌트 가져오기
 */
function getQuestionTypeHint(questionType: any): string | null {
  const typeHints: Record<string, string> = {
    relationship: '이 질문은 관계에 관한 것입니다. 인간관계, 감정, 소통에 초점을 맞추세요.',
    career: '이 질문은 진로/커리어에 관한 것입니다. 성장, 기회, 실용적 조언을 제공하세요.',
    finance: '이 질문은 재정에 관한 것입니다. 현실적이고 구체적인 조언을 제공하세요.',
    health: '이 질문은 건강/웰빙에 관한 것입니다. 균형, 휴식, 자기돌봄을 강조하세요.',
    growth: '이 질문은 자기성장에 관한 것입니다. 내면의 여정, 깨달음, 변화를 다루세요.'
  }

  return typeHints[questionType.primaryType] || null
}

/**
 * 프롬프트 포맷 (디버깅용)
 */
export function formatPrompt(prompt: GeneratedPrompt): string {
  const lines: string[] = []

  lines.push('=' .repeat(80))
  lines.push('AI Prompt')
  lines.push('='.repeat(80))
  lines.push('')

  lines.push('📋 Metadata:')
  lines.push(`  감정: ${prompt.metadata.emotion}`)
  lines.push(`  질문 유형: ${prompt.metadata.questionType}`)
  lines.push(`  경험 레벨: ${prompt.metadata.experienceLevel}`)
  lines.push(`  페르소나: ${prompt.metadata.persona}`)
  lines.push(`  깊이 레벨: ${prompt.metadata.depthLevel}`)
  lines.push('')

  lines.push('━'.repeat(80))
  lines.push('System Prompt:')
  lines.push('━'.repeat(80))
  lines.push(prompt.systemPrompt)
  lines.push('')

  lines.push('━'.repeat(80))
  lines.push('User Prompt:')
  lines.push('━'.repeat(80))
  lines.push(prompt.userPrompt)
  lines.push('')

  lines.push('='.repeat(80))

  return lines.join('\n')
}

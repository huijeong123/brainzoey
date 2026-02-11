/**
 * Reading Simulation Pipeline
 *
 * 완성된 7개 features를 통합하여 enriched context 기반 시뮬레이션 제공
 *
 * Features:
 * - feat-001: Emotion Classifier
 * - feat-002: Question Type Classifier
 * - feat-003: User Experience Level Estimator
 * - feat-005: Persona Matcher
 * - feat-006: Depth Controller
 * - feat-008: Multi-dimensional Quality Metrics
 * - feat-009: Result Format Enhancement
 */

import { classifyEmotion, type EmotionClassifierResult } from './emotion-classifier'
import { classifyQuestion, type QuestionClassifierResult } from './question-classifier'
import {
  estimateExperienceLevelSync,
  estimateExperienceLevel,
  type ExperienceLevelResult
} from './experience-estimator'
import { matchPersona, type PersonaMatcherResult } from './persona-matcher'
import { classifyDepth, type DepthControllerResult } from './depth-controller'
import { evaluateReading } from './evaluator'
import type { ReadingResultWithMetrics } from './types'

/**
 * 시뮬레이션 설정
 */
export interface SimulationConfig {
  question: string
  spreadType?: string
  drawnCards?: any[] // TODO: DrawnCard type
  useHybridEstimator?: boolean // Phase 2: LLM fallback 사용 여부
}

/**
 * Context Enrichment 결과
 */
export interface EnrichedContext {
  emotion: EmotionClassifierResult
  questionType: QuestionClassifierResult
  experience: ExperienceLevelResult
  persona: PersonaMatcherResult
  depth: DepthControllerResult
}

/**
 * 시뮬레이션 결과
 */
export interface SimulationResult {
  config: SimulationConfig
  enrichedContext: EnrichedContext
  // reading: ReadingInterpretation  // TODO: AI 호출 결과
  quality?: ReadingQualityResult
  timestamp: Date
}

/**
 * Context Enrichment Pipeline
 *
 * 사용자 질문을 분석하여 enriched context 생성
 *
 * @param question - 사용자 질문
 * @param options - 옵션
 * @returns Enriched context
 */
export async function enrichContext(
  question: string,
  options: {
    useHybridEstimator?: boolean
  } = {}
): Promise<EnrichedContext> {
  const { useHybridEstimator = false } = options

  // 1. Context Enrichment (병렬 실행)
  const [emotion, questionType, experience] = await Promise.all([
    Promise.resolve(classifyEmotion(question)), // 동기 함수
    Promise.resolve(classifyQuestion(question)), // 동기 함수
    useHybridEstimator
      ? estimateExperienceLevel(question) // 비동기 (하이브리드)
      : Promise.resolve(estimateExperienceLevelSync(question)) // 동기 (rule-based)
  ])

  // 2. Persona Matching (emotion + questionType 기반)
  const persona = matchPersona(question) // matchPersona는 question만 받음

  // 3. Depth Control (questionType + experience 기반)
  const depth = classifyDepth(question) // classifyDepth는 question만 받음

  return {
    emotion,
    questionType,
    experience,
    persona,
    depth
  }
}

/**
 * 시뮬레이션 실행 (기본)
 *
 * @param config - 시뮬레이션 설정
 * @returns 시뮬레이션 결과
 */
export async function runBasicSimulation(
  config: SimulationConfig
): Promise<SimulationResult> {
  // TODO: AI 호출 (Gemini Flash)
  // const reading = await callAI({ question: config.question, ... })

  return {
    config,
    enrichedContext: {} as EnrichedContext, // Placeholder
    timestamp: new Date()
  }
}

/**
 * 시뮬레이션 실행 (Enriched)
 *
 * 7개 features를 통합하여 enriched context 기반 시뮬레이션
 *
 * @param config - 시뮬레이션 설정
 * @returns 시뮬레이션 결과
 */
export async function runEnrichedSimulation(
  config: SimulationConfig
): Promise<SimulationResult> {
  const { question, useHybridEstimator = false } = config

  // 1. Context Enrichment
  const enrichedContext = await enrichContext(question, { useHybridEstimator })

  // 2. AI 프롬프트 생성 (enriched context 포함)
  // TODO: 실제 프롬프트 생성
  // const prompt = generatePrompt({
  //   question,
  //   emotion: enrichedContext.emotion,
  //   questionType: enrichedContext.questionType,
  //   experience: enrichedContext.experience,
  //   persona: enrichedContext.persona.recommendedPersona,
  //   depth: enrichedContext.depth
  // })

  // 3. AI 호출
  // TODO: Gemini Flash API 호출
  // const reading = await callAI(prompt)

  // 4. Quality Evaluation
  // TODO: 실제 reading 평가
  // const quality = evaluateReading({
  //   question,
  //   questionType: enrichedContext.questionType.primaryType,
  //   interpretation: reading.interpretation
  // })

  return {
    config,
    enrichedContext,
    // reading,
    // quality,
    timestamp: new Date()
  }
}

/**
 * 비교 시뮬레이션
 *
 * 기본 vs Enriched 시뮬레이션 비교
 *
 * @param question - 사용자 질문
 * @returns 비교 결과
 */
export async function compareSimulations(question: string): Promise<{
  basic: SimulationResult
  enriched: SimulationResult
  // qualityDelta: Partial<ReadingQualityResult>
}> {
  const config: SimulationConfig = { question }

  const [basic, enriched] = await Promise.all([
    runBasicSimulation(config),
    runEnrichedSimulation(config)
  ])

  // TODO: Quality 비교
  // const qualityDelta = {
  //   accuracy: (enriched.quality?.accuracy ?? 0) - (basic.quality?.accuracy ?? 0),
  //   insight: (enriched.quality?.insight ?? 0) - (basic.quality?.insight ?? 0),
  //   empathy: (enriched.quality?.empathy ?? 0) - (basic.quality?.empathy ?? 0),
  //   practicality: (enriched.quality?.practicality ?? 0) - (basic.quality?.practicality ?? 0),
  //   professionalism: (enriched.quality?.professionalism ?? 0) - (basic.quality?.professionalism ?? 0)
  // }

  return {
    basic,
    enriched
    // qualityDelta
  }
}

/**
 * Enriched context를 사람이 읽을 수 있는 형태로 변환
 */
export function formatEnrichedContext(context: EnrichedContext): string {
  const lines: string[] = []

  lines.push('🔍 Enriched Context:')
  lines.push('')

  // Emotion
  lines.push(`  😊 Emotion: ${context.emotion.primaryEmotion}`)
  lines.push(`     신뢰도: ${(context.emotion.confidence * 100).toFixed(1)}%`)
  lines.push('')

  // Question Type
  lines.push(`  ❓ Question Type: ${context.questionType.primaryType}`)
  lines.push(`     신뢰도: ${(context.questionType.confidence * 100).toFixed(1)}%`)
  if (context.questionType.subType) {
    lines.push(`     세부: ${context.questionType.subType}`)
  }
  if (context.questionType.secondaryType) {
    lines.push(`     보조: ${context.questionType.secondaryType}`)
  }
  lines.push('')

  // Experience Level
  lines.push(`  🎓 Experience Level: ${context.experience.level}`)
  lines.push(`     신뢰도: ${(context.experience.confidence * 100).toFixed(1)}%`)
  lines.push(`     방법: ${context.experience.method || 'rule-based'}`)
  lines.push('')

  // Persona
  lines.push(`  🎭 Recommended Persona: ${context.persona.recommendedPersona}`)
  lines.push(`     신뢰도: ${(context.persona.confidence * 100).toFixed(1)}%`)
  if (context.persona.matchReasons.length > 0) {
    lines.push(`     이유: ${context.persona.matchReasons.join(', ')}`)
  }
  if (context.persona.alternativePersonas.length > 0) {
    const alts = context.persona.alternativePersonas.map(alt => alt.personaId).join(', ')
    lines.push(`     대안: ${alts}`)
  }
  lines.push('')

  // Depth
  lines.push(`  📊 Depth Level: ${context.depth.depthLevel}`)
  lines.push(`     신뢰도: ${(context.depth.confidence * 100).toFixed(1)}%`)
  if (context.depth.signals.length > 0) {
    lines.push(`     신호: ${context.depth.signals.slice(0, 3).join(', ')}`)
  }
  lines.push(`     설정:`)
  lines.push(`       - 비유 사용: ${context.depth.interpretationGuidelines.useAnalogy ? 'O' : 'X'}`)
  lines.push(`       - 상징 설명: ${context.depth.interpretationGuidelines.symbolExplanation}`)
  lines.push(`       - 수비학 포함: ${context.depth.interpretationGuidelines.includeNumerology ? 'O' : 'X'}`)
  lines.push(`       - 원소 연결: ${context.depth.interpretationGuidelines.includeElementalConnections ? 'O' : 'X'}`)
  lines.push(`       - 어휘 수준: ${context.depth.interpretationGuidelines.vocabularyLevel}`)

  return lines.join('\n')
}

/**
 * Quality Metrics Evaluator
 *
 * 시뮬레이션 결과에 품질 메트릭을 적용하는 평가기
 * feat-008: Multi-dimensional Quality Metrics
 */

import { calculateQualityMetrics } from './quality-metrics'
import type {
  ReadingResultWithMetrics,
  CardInterpretationWithMetrics,
  QualityMetrics,
} from './types'

/**
 * 시뮬레이션 결과 타입 (기존)
 */
interface SimulationResult {
  question: string
  persona: string
  cards: Array<{
    position: string
    card: string
    interpretation: string
  }>
  synthesis: string
}

/**
 * 시뮬레이션 결과에 품질 메트릭 추가
 */
export function evaluateReading(
  result: SimulationResult
): ReadingResultWithMetrics {
  const { question, persona, cards, synthesis } = result

  // 페르소나 ID 추출 (간단히 이름을 ID로 사용)
  const personaId = extractPersonaId(persona)

  // 개별 카드 해석 평가
  const cardsWithMetrics: CardInterpretationWithMetrics[] = cards.map(
    (card) => {
      const metrics = calculateQualityMetrics({
        text: card.interpretation,
        personaId,
        question,
      })

      return {
        position: card.position,
        card: card.card,
        interpretation: card.interpretation,
        metrics,
      }
    }
  )

  // 종합 해석 평가
  const synthesisMetrics = calculateQualityMetrics({
    text: synthesis,
    personaId,
    question,
  })

  // 전체 평균 메트릭 계산
  const overallMetrics = calculateOverallMetrics([
    ...cardsWithMetrics.map((c) => c.metrics),
    synthesisMetrics,
  ])

  return {
    question,
    persona,
    cards: cardsWithMetrics,
    synthesis,
    synthesisMetrics,
    overallMetrics,
  }
}

/**
 * 페르소나 ID 추출
 */
function extractPersonaId(personaName: string): string {
  const nameToId: Record<string, string> = {
    김하율: 'hayul',
    이서연: 'seoyun',
    박지원: 'jiwon',
    최민재: 'minjae',
    정유나: 'yuna',
  }

  return nameToId[personaName] || 'unknown'
}

/**
 * 전체 평균 메트릭 계산
 */
function calculateOverallMetrics(metrics: QualityMetrics[]): QualityMetrics {
  if (metrics.length === 0) {
    throw new Error('No metrics to average')
  }

  // 각 차원별 평균 계산
  const avgSpecificity = average(metrics.map((m) => m.specificity.score))
  const avgPersonaConsistency = average(
    metrics.map((m) => m.personaConsistency.score)
  )
  const avgActionOrientation = average(
    metrics.map((m) => m.actionOrientation.score)
  )
  const avgEmpathy = average(metrics.map((m) => m.empathy.score))
  const avgInsight = average(metrics.map((m) => m.insight.score))

  // 전체 평균 점수
  const totalScore = average(metrics.map((m) => m.totalScore))

  // 평균 breakdown
  const breakdown = [
    {
      dimension: 'specificity' as const,
      score: avgSpecificity,
      weight: 0.15,
      contribution: avgSpecificity * 0.15,
      details: ['전체 평균'],
    },
    {
      dimension: 'personaConsistency' as const,
      score: avgPersonaConsistency,
      weight: 0.15,
      contribution: avgPersonaConsistency * 0.15,
      details: ['전체 평균'],
    },
    {
      dimension: 'actionOrientation' as const,
      score: avgActionOrientation,
      weight: 0.15,
      contribution: avgActionOrientation * 0.15,
      details: ['전체 평균'],
    },
    {
      dimension: 'empathy' as const,
      score: avgEmpathy,
      weight: 0.3,
      contribution: avgEmpathy * 0.3,
      details: ['전체 평균'],
    },
    {
      dimension: 'insight' as const,
      score: avgInsight,
      weight: 0.25,
      contribution: avgInsight * 0.25,
      details: ['전체 평균'],
    },
  ]

  // 권장사항 통합
  const allRecommendations = metrics.flatMap((m) => m.recommendations)
  const uniqueRecommendations = [...new Set(allRecommendations)]

  return {
    specificity: {
      score: avgSpecificity,
      confidence: 0.75,
      signals: [],
    },
    personaConsistency: {
      score: avgPersonaConsistency,
      confidence: 0.7,
      signals: [],
    },
    actionOrientation: {
      score: avgActionOrientation,
      confidence: 0.75,
      signals: [],
    },
    empathy: {
      score: avgEmpathy,
      confidence: 0.7,
      signals: [],
    },
    insight: {
      score: avgInsight,
      confidence: 0.65,
      signals: [],
    },
    totalScore: Math.round(totalScore * 10) / 10,
    breakdown,
    recommendations: uniqueRecommendations,
  }
}

/**
 * 숫자 배열 평균
 */
function average(numbers: number[]): number {
  if (numbers.length === 0) return 0
  const sum = numbers.reduce((acc, n) => acc + n, 0)
  return Math.round((sum / numbers.length) * 10) / 10 // 소수점 1자리
}

/**
 * JSON 파일에서 시뮬레이션 결과 로드 후 평가
 */
export function evaluateFromFile(filePath: string): ReadingResultWithMetrics {
  // Node.js 환경에서 실행 가정
  const fs = require('fs')
  const content = fs.readFileSync(filePath, 'utf-8')
  const result: SimulationResult = JSON.parse(content)

  return evaluateReading(result)
}

/**
 * 평가 결과를 파일로 저장
 */
export function saveEvaluationResult(
  result: ReadingResultWithMetrics,
  outputPath: string
): void {
  const fs = require('fs')
  const content = JSON.stringify(result, null, 2)
  fs.writeFileSync(outputPath, content, 'utf-8')
}

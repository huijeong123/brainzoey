/**
 * Quality Metrics Test Script
 *
 * 기존 시뮬레이션 결과에 메트릭을 적용하여 검증
 */

import { evaluateFromFile, saveEvaluationResult } from './evaluator'
import * as path from 'path'

async function main() {
  console.log('🔍 Quality Metrics Test\n')

  // 입력/출력 경로
  const inputPath = path.join(
    __dirname,
    '../simulations/2026-02-04/sim-001.json'
  )
  const outputPath = path.join(
    __dirname,
    '../simulations/2026-02-04/sim-001-with-metrics.json'
  )

  try {
    console.log('📂 Loading simulation result...')
    console.log(`   Input: ${inputPath}\n`)

    // 평가 실행
    const result = evaluateFromFile(inputPath)

    // 결과 출력 (요약)
    console.log('✅ Evaluation Complete!\n')
    console.log('📊 Overall Metrics:')
    console.log(`   Total Score: ${result.overallMetrics.totalScore}/100\n`)

    console.log('📈 Breakdown:')
    result.overallMetrics.breakdown.forEach((b) => {
      const label = {
        specificity: '구체성',
        personaConsistency: '페르소나 일관성',
        actionOrientation: '액션 지향성',
        empathy: '공감도',
        insight: '통찰력',
      }[b.dimension]

      console.log(
        `   ${label}: ${b.score}/100 (가중치 ${b.weight * 100}%, 기여도 ${b.contribution.toFixed(1)})`
      )
    })

    console.log('\n💡 Recommendations:')
    result.overallMetrics.recommendations.forEach((rec, i) => {
      console.log(`   ${i + 1}. ${rec}`)
    })

    // 개별 카드 요약
    console.log('\n📇 Individual Card Scores:')
    result.cards.forEach((card) => {
      console.log(
        `   ${card.position} (${card.card}): ${card.metrics.totalScore}/100`
      )
    })

    console.log(
      `\n   종합 해석: ${result.synthesisMetrics.totalScore}/100\n`
    )

    // 결과 저장
    console.log('💾 Saving result...')
    saveEvaluationResult(result, outputPath)
    console.log(`   Output: ${outputPath}\n`)

    console.log('✨ Done!')
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

main()

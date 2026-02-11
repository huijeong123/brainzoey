#!/usr/bin/env node
/**
 * Quality Metrics Test Runner (JavaScript)
 *
 * TypeScript 파일을 직접 실행하지 않고 간단히 테스트
 */

const fs = require('fs')
const path = require('path')

// TypeScript 모듈을 동적 import (eval 사용)
const codeText = fs.readFileSync(
  path.join(__dirname, 'quality-metrics.ts'),
  'utf-8'
)

// 간단한 변환 (정규식으로 export function을 찾아서 사용)
// 실제로는 ts-node나 빌드가 필요하지만, 여기서는 간단히 테스트

console.log('🔍 Quality Metrics Test\n')
console.log('⚠️  This is a simplified test without full TypeScript compilation\n')

// sim-001.json 로드
const inputPath = path.join(
  __dirname,
  '../../../../simulations/2026-02-04/sim-001.json'
)
const data = JSON.parse(fs.readFileSync(inputPath, 'utf-8'))

console.log('✅ Loaded sim-001.json')
console.log(`   Question: ${data.config.question}`)
console.log(`   Persona: ${data.config.persona}`)
console.log(`   Cards: ${data.results.individual.length} individual + 1 synthesis\n`)

// 메트릭 계산 함수를 간단히 구현 (Rule-based 로직 복사)
function calculateSimpleMetrics(text) {
  const metrics = {
    specificity: 0,
    personaConsistency: 0,
    actionOrientation: 0,
    empathy: 0,
    insight: 0,
  }

  // 구체성: 액션 아이템
  const actionPatterns = [
    /목표.*설정/g,
    /계획.*세우/g,
    /시작하/g,
    /실행하/g,
    /작성하/g,
  ]
  const actionMatches = actionPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)
  metrics.specificity = Math.min(100, actionMatches * 25)

  // 페르소나 일관성: 강하율 대표 표현
  const hayulSignatures = ['어머', '~다니까', '~라니까', '그냥', '딱', '팍']
  const signatureMatches = hayulSignatures.reduce((count, sig) => {
    const regex = new RegExp(sig, 'g')
    const matches = text.match(regex)
    return count + (matches ? matches.length : 0)
  }, 0)
  metrics.personaConsistency = Math.min(100, 50 + signatureMatches * 10)

  // 액션 지향성: "~하세요" 형태
  const advicePatterns = [/~하세요/g, /~해보세요/g, /~해봐/g, /~해/g]
  const adviceMatches = advicePatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)
  metrics.actionOrientation = Math.min(100, adviceMatches * 20)

  // 공감도: 감정 인정 표현
  const empathyPatterns = [/힘드/g, /어렵/g, /~셨군요/g, /~하셨네요/g, /마음/g]
  const empathyMatches = empathyPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)
  metrics.empathy = Math.min(100, empathyMatches * 25)

  // 통찰력: 성찰 질문
  const insightPatterns = [/진짜.*무엇/g, /왜.*생각/g, /\?$/gm]
  const insightMatches = insightPatterns.reduce((count, pattern) => {
    const matches = text.match(pattern)
    return count + (matches ? matches.length : 0)
  }, 0)
  metrics.insight = Math.min(100, insightMatches * 30)

  // 가중 평균
  const totalScore =
    metrics.specificity * 0.15 +
    metrics.personaConsistency * 0.15 +
    metrics.actionOrientation * 0.15 +
    metrics.empathy * 0.3 +
    metrics.insight * 0.25

  return { ...metrics, totalScore: Math.round(totalScore * 10) / 10 }
}

// 개별 카드 평가
console.log('📇 Individual Card Metrics:\n')
data.results.individual.forEach((card, i) => {
  const metrics = calculateSimpleMetrics(card.interpretation)
  console.log(`${i + 1}. ${card.position} (${card.card})`)
  console.log(`   Total Score: ${metrics.totalScore}/100`)
  console.log(`   - 구체성: ${metrics.specificity}`)
  console.log(`   - 페르소나 일관성: ${metrics.personaConsistency}`)
  console.log(`   - 액션 지향성: ${metrics.actionOrientation}`)
  console.log(`   - 공감도: ${metrics.empathy}`)
  console.log(`   - 통찰력: ${metrics.insight}\n`)
})

// 종합 해석 평가
console.log('📊 Synthesis Metrics:\n')
const synthesisMetrics = calculateSimpleMetrics(data.results.synthesis)
console.log(`   Total Score: ${synthesisMetrics.totalScore}/100`)
console.log(`   - 구체성: ${synthesisMetrics.specificity}`)
console.log(`   - 페르소나 일관성: ${synthesisMetrics.personaConsistency}`)
console.log(`   - 액션 지향성: ${synthesisMetrics.actionOrientation}`)
console.log(`   - 공감도: ${synthesisMetrics.empathy}`)
console.log(`   - 통찰력: ${synthesisMetrics.insight}\n`)

console.log('✨ Test complete!')
console.log(
  '\n💡 To use the full TypeScript implementation, run: npx ts-node lib/test-metrics.ts'
)

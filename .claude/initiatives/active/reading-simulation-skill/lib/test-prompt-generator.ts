/**
 * Prompt Generator Test
 *
 * Enriched context 기반 프롬프트 생성 테스트
 */

import { enrichContext } from './simulation-pipeline'
import { generatePrompt, formatPrompt } from './prompt-generator'

/**
 * 테스트 케이스
 */
const TEST_CASES = [
  {
    question: '그 사람이 나를 좋아할까요?',
    description: '연애 관계 질문 (불안, 초보)'
  },
  {
    question: '이직을 해야 할까요?',
    description: '진로 선택 질문'
  },
  {
    question: '켈틱 크로스로 현재 상황의 본질적 의미를 분석해주세요',
    description: '심층 분석 질문 (호기심, 고급)'
  }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Prompt Generator Test\n')
  console.log(`총 테스트 케이스: ${TEST_CASES.length}개\n`)

  for (let i = 0; i < TEST_CASES.length; i++) {
    const testCase = TEST_CASES[i]

    console.log(`\n[${ i + 1}/${TEST_CASES.length}] ${testCase.description}`)
    console.log(`질문: "${testCase.question}"`)
    console.log()

    // 1. Context Enrichment
    const context = await enrichContext(testCase.question, {
      useHybridEstimator: false // Rule-based for speed
    })

    // 2. Prompt Generation
    const prompt = generatePrompt({
      question: testCase.question,
      context
    })

    // 3. Format and Display
    console.log(formatPrompt(prompt))
    console.log()
  }

  console.log('✅ 프롬프트 생성 테스트 완료!')
  console.log()
  console.log('📋 다음 단계:')
  console.log('  1. Gemini Flash API 통합')
  console.log('  2. 실제 AI 호출 테스트')
  console.log('  3. Quality Metrics 평가')
  console.log()
  console.log('💡 사용법: npx tsx lib/test-prompt-generator.ts')
}

main()

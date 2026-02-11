/**
 * Simulation Pipeline Test
 *
 * 7개 features 통합 테스트
 */

import {
  enrichContext,
  formatEnrichedContext,
  type EnrichedContext
} from './simulation-pipeline'

/**
 * 테스트 케이스
 */
const TEST_CASES = [
  {
    question: '그 사람이 나를 좋아할까요?',
    description: '연애 관계 질문 (불안, 초보)',
    expected: {
      emotion: '불안',
      questionType: '관계',
      experience: 'beginner',
      persona: '강하율', // 공감적
      depth: 'light'
    }
  },
  {
    question: '이직을 해야 할까요?',
    description: '진로 선택 질문 (혼란, 중급)',
    expected: {
      emotion: '혼란',
      questionType: '진로',
      experience: 'intermediate',
      persona: '윤지우', // 차분한
      depth: 'balanced'
    }
  },
  {
    question: '켈틱 크로스로 현재 상황의 본질적 의미를 분석해주세요',
    description: '심층 분석 질문 (호기심, 고급)',
    expected: {
      emotion: '호기심',
      questionType: '미래',
      experience: 'advanced',
      persona: '차은서', // 직관적
      depth: 'deep'
    }
  }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Simulation Pipeline Test\n')
  console.log(`총 테스트 케이스: ${TEST_CASES.length}개\n`)
  console.log('═'.repeat(80))
  console.log()

  for (let i = 0; i < TEST_CASES.length; i++) {
    const testCase = TEST_CASES[i]

    console.log(`[${i + 1}/${TEST_CASES.length}] ${testCase.description}`)
    console.log(`질문: "${testCase.question}"`)
    console.log()

    // Context Enrichment (Rule-based)
    const contextRuleBased = await enrichContext(testCase.question, {
      useHybridEstimator: false
    })

    console.log(formatEnrichedContext(contextRuleBased))
    console.log()

    // Context Enrichment (Hybrid)
    const contextHybrid = await enrichContext(testCase.question, {
      useHybridEstimator: true
    })

    console.log('🔬 Hybrid Mode (LLM fallback):')
    console.log(`  Experience Level: ${contextHybrid.experience.level} (${contextHybrid.experience.method})`)
    console.log()

    console.log('─'.repeat(80))
    console.log()
  }

  console.log('═'.repeat(80))
  console.log()
  console.log('✅ 통합 테스트 완료!')
  console.log()
  console.log('📋 다음 단계:')
  console.log('  1. AI 프롬프트 생성 로직 구현')
  console.log('  2. Gemini Flash API 통합')
  console.log('  3. Quality Metrics 평가')
  console.log('  4. Result Format 적용')
  console.log()
  console.log('💡 사용법: npx tsx lib/test-simulation-pipeline.ts')
}

main()

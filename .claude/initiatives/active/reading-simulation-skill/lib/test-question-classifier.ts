/**
 * Question Type Classifier Test Script
 *
 * 다양한 질문 유형으로 분류기 검증
 */

import { classifyQuestion } from './question-classifier'
import type { QuestionType } from './types'

/**
 * 테스트 케이스
 */
interface TestCase {
  question: string
  expectedType: QuestionType
  description: string
}

const TEST_CASES: TestCase[] = [
  // 관계 - 연애
  {
    question: '그 사람이 나를 좋아할까요?',
    expectedType: 'relationship',
    description: '연애 (기본)',
  },
  {
    question: '남자친구와 결혼까지 갈 수 있을까요?',
    expectedType: 'relationship',
    description: '연애 (결혼)',
  },
  {
    question: '짝사랑하는 사람에게 고백해야 할까요?',
    expectedType: 'relationship',
    description: '연애 (짝사랑)',
  },

  // 관계 - 가족
  {
    question: '부모님과의 관계가 나아질까요?',
    expectedType: 'relationship',
    description: '가족',
  },

  // 관계 - 직장
  {
    question: '상사와의 관계가 걱정됩니다',
    expectedType: 'relationship',
    description: '직장 관계',
  },

  // 진로 - 이직
  {
    question: '지금 회사를 그만둬야 할까요?',
    expectedType: 'career',
    description: '이직',
  },
  {
    question: '이직 제안을 받았는데 받아들여야 할까요?',
    expectedType: 'career',
    description: '이직 결정',
  },

  // 진로 - 창업
  {
    question: '창업을 시작하기에 좋은 시기인가요?',
    expectedType: 'career',
    description: '창업',
  },

  // 진로 - 학업
  {
    question: '이번 시험에 합격할 수 있을까요?',
    expectedType: 'career',
    description: '학업 (시험)',
  },
  {
    question: '전공을 바꿔야 할까요?',
    expectedType: 'career',
    description: '학업 (전공)',
  },

  // 재정 - 투자
  {
    question: '이 주식에 투자해도 괜찮을까요?',
    expectedType: 'finance',
    description: '투자 (주식)',
  },
  {
    question: '부동산 매수 타이밍이 맞나요?',
    expectedType: 'finance',
    description: '투자 (부동산)',
  },

  // 재정 - 사업
  {
    question: '사업이 잘 될까요?',
    expectedType: 'finance',
    description: '사업',
  },

  // 건강 - 신체
  {
    question: '건강이 회복될까요?',
    expectedType: 'health',
    description: '건강 (회복)',
  },
  {
    question: '병원 치료가 효과가 있을까요?',
    expectedType: 'health',
    description: '건강 (치료)',
  },

  // 건강 - 정신
  {
    question: '스트레스와 우울감에서 벗어날 수 있을까요?',
    expectedType: 'health',
    description: '정신 건강',
  },

  // 건강 - 습관
  {
    question: '다이어트에 성공할 수 있을까요?',
    expectedType: 'health',
    description: '습관 (다이어트)',
  },

  // 자아 성장 - 방향
  {
    question: '인생의 방향을 모르겠어요',
    expectedType: 'growth',
    description: '자아 (방향)',
  },
  {
    question: '내 미래가 어떻게 될까요?',
    expectedType: 'growth',
    description: '자아 (미래)',
  },

  // 자아 성장 - 의미
  {
    question: '내 인생의 의미는 무엇일까요?',
    expectedType: 'growth',
    description: '자아 (의미)',
  },
  {
    question: '진정으로 행복해지려면 어떻게 해야 하나요?',
    expectedType: 'growth',
    description: '자아 (행복)',
  },

  // 복합 질문
  {
    question: '회사를 그만두고 창업하면 성공할까요?',
    expectedType: 'career',
    description: '복합 (진로 + 재정)',
  },
  {
    question: '이 사람과 사업을 같이 해도 될까요?',
    expectedType: 'finance',
    description: '복합 (관계 + 재정)',
  },
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Question Type Classifier Test\n')
  console.log(`총 ${TEST_CASES.length}개 테스트 케이스\n`)

  let passCount = 0
  let failCount = 0

  for (const testCase of TEST_CASES) {
    const result = classifyQuestion(testCase.question)
    const passed = result.primaryType === testCase.expectedType

    if (passed) {
      passCount++
    } else {
      failCount++
    }

    const statusIcon = passed ? '✅' : '❌'
    const confidencePercent = (result.confidence * 100).toFixed(0)

    console.log(`${statusIcon} [${testCase.description}]`)
    console.log(`   질문: "${testCase.question}"`)
    console.log(
      `   결과: ${result.primaryType} (기대: ${testCase.expectedType}) | 신뢰도: ${confidencePercent}%`
    )

    if (result.subType) {
      console.log(`   하위: ${result.subType}`)
    }

    if (result.secondaryType) {
      console.log(`   보조: ${result.secondaryType}`)
    }

    console.log(`   키워드: ${result.keywords.join(', ')}`)
    console.log(`   근거: ${result.reasoning}`)

    if (!passed) {
      console.log(`   ⚠️  예상과 다름!`)
    }

    console.log()
  }

  // 결과 요약
  console.log('📊 Test Summary')
  console.log(`   Total: ${TEST_CASES.length}`)
  console.log(`   Pass: ${passCount} (${((passCount / TEST_CASES.length) * 100).toFixed(1)}%)`)
  console.log(`   Fail: ${failCount}`)

  const accuracy = (passCount / TEST_CASES.length) * 100
  console.log(`\n🎯 Accuracy: ${accuracy.toFixed(1)}%`)

  if (accuracy >= 80) {
    console.log('✨ 목표 정확도 80% 달성!')
  } else {
    console.log(`⚠️  목표 정확도 미달 (목표: 80%, 현재: ${accuracy.toFixed(1)}%)`)
  }
}

main()

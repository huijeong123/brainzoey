/**
 * Depth Controller Test Script
 *
 * 30개 질문 샘플로 깊이 분류 정확도 테스트
 */

import {
  classifyDepth,
  formatDepthResult,
  calculateAccuracy,
  type DepthLevel
} from './depth-controller'

/**
 * 테스트 샘플 (실제 사용자 질문 패턴)
 */
const TEST_SAMPLES: Array<{ question: string, expected: DepthLevel }> = [
  // 표면적 (light) - 10개
  { question: '오늘 운세 좀 봐주세요', expected: 'light' },
  { question: '재미로 한번 해봐요', expected: 'light' },
  { question: '이번 주 운세는 어떨까요?', expected: 'light' },
  { question: '주말에 좋은 일 있을까요?', expected: 'light' },
  { question: '그냥 궁금해서 해봐요', expected: 'light' },
  { question: '오늘 기분이 좋을까요?', expected: 'light' },
  { question: '심심해서 타로 봐요', expected: 'light' },
  { question: '한번 볼까요?', expected: 'light' },
  { question: '오늘의 운세', expected: 'light' },
  { question: '지금 괜찮을까요?', expected: 'light' },

  // 중간 (balanced) - 10개
  { question: '이 선택이 맞을까요?', expected: 'balanced' },
  { question: '직장을 옮기는 게 좋을까요?', expected: 'balanced' },
  { question: '이 사람과의 관계 어떻게 해야 할까요?', expected: 'balanced' },
  { question: '새 프로젝트에 참여해야 할까요?', expected: 'balanced' },
  { question: '이직 고민이 있어요', expected: 'balanced' },
  { question: '창업을 준비 중인데 괜찮을까요?', expected: 'balanced' },
  { question: '그 사람과 결혼해도 될까요?', expected: 'balanced' },
  { question: '회사에서의 갈등이 해결될까요?', expected: 'balanced' },
  { question: '이사를 가는 게 나을까요?', expected: 'balanced' },
  { question: '시험 준비를 계속해야 할까요?', expected: 'balanced' },

  // 심층적 (deep) - 10개
  { question: '인생의 방향을 모르겠어요', expected: 'deep' },
  { question: '제 삶의 의미가 무엇일까요?', expected: 'deep' },
  { question: '진정한 나는 누구인가요?', expected: 'deep' },
  { question: '앞으로의 인생 어떻게 살아야 할까요?', expected: 'deep' },
  { question: '길을 잃은 것 같아요 어떻게 해야 하나요?', expected: 'deep' },
  { question: '제 인생에서 진짜 중요한 건 무엇일까요?', expected: 'deep' },
  { question: '평생 동안 추구해야 할 가치는 무엇일까요?', expected: 'deep' },
  { question: '지금 제 삶이 맞는 방향인지 혼란스러워요', expected: 'deep' },
  { question: '진짜 제 모습은 무엇이고 어떤 사람이 되어야 할까요?', expected: 'deep' },
  { question: '미래에 대한 큰 그림을 그리고 싶어요 어디서부터 시작해야 할까요?', expected: 'deep' }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Depth Controller Test\n')
  console.log(`총 테스트 샘플: ${TEST_SAMPLES.length}개\n`)
  console.log('═'.repeat(60))
  console.log()

  const results: Array<{ question: string, actual: DepthLevel, predicted: DepthLevel }> = []

  // 각 샘플 분류
  for (let i = 0; i < TEST_SAMPLES.length; i++) {
    const sample = TEST_SAMPLES[i]
    const result = classifyDepth(sample.question)

    results.push({
      question: sample.question,
      actual: sample.expected,
      predicted: result.depthLevel
    })

    const isCorrect = result.depthLevel === sample.expected
    const statusIcon = isCorrect ? '✅' : '❌'

    console.log(`${statusIcon} [${i + 1}/${TEST_SAMPLES.length}] ${sample.question}`)
    console.log(`   예상: ${sample.expected} | 결과: ${result.depthLevel} (신뢰도: ${(result.confidence * 100).toFixed(1)}%)`)

    if (!isCorrect) {
      console.log(`   신호: ${result.signals.slice(0, 3).join(', ')}`)
    }

    console.log()
  }

  console.log('═'.repeat(60))
  console.log()

  // 정확도 계산
  const accuracy = calculateAccuracy(results)

  console.log(`📊 전체 정확도: ${(accuracy.accuracy * 100).toFixed(1)}%`)
  console.log()

  // Confusion Matrix 출력
  console.log('📈 Confusion Matrix:')
  console.log()

  const depthLevels: DepthLevel[] = ['light', 'balanced', 'deep']
  const depthLabels: Record<DepthLevel, string> = {
    light: '표면적',
    balanced: '중간',
    deep: '심층적'
  }

  // 헤더
  console.log('           | ' + depthLevels.map(d => depthLabels[d].padEnd(8)).join(' | '))
  console.log('-'.repeat(50))

  // 각 행
  for (const actual of depthLevels) {
    const row = depthLabels[actual].padEnd(10) + ' | '
    const counts = depthLevels.map(predicted => {
      const count = accuracy.confusionMatrix[actual][predicted]
      return count.toString().padStart(8)
    })
    console.log(row + counts.join(' | '))
  }

  console.log()

  // 깊이별 정확도
  console.log('깊이별 정확도:')
  for (const depth of depthLevels) {
    const total = Object.values(accuracy.confusionMatrix[depth]).reduce((sum, count) => sum + count, 0)
    const correct = accuracy.confusionMatrix[depth][depth]
    const depthAccuracy = total > 0 ? (correct / total) * 100 : 0

    console.log(`  ${depthLabels[depth]}: ${depthAccuracy.toFixed(1)}% (${correct}/${total})`)
  }

  console.log()
  console.log('═'.repeat(60))
  console.log()

  // Acceptance Criteria 체크
  const targetAccuracy = 0.7 // 70%
  const passed = accuracy.accuracy >= targetAccuracy

  console.log('✓ Acceptance Criteria:')
  console.log(`  ${passed ? '✅' : '❌'} 깊이 분류 정확도 70% 이상: ${(accuracy.accuracy * 100).toFixed(1)}%`)
  console.log()

  if (passed) {
    console.log('🎉 테스트 통과! feat-006 구현 성공!')
  } else {
    console.log('⚠️  목표 정확도 미달. 키워드 사전 및 패턴 개선 필요.')
  }

  console.log()
  console.log('💡 사용법: npx tsx lib/test-depth-controller.ts')
}

main()

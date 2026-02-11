/**
 * Experience Level Estimator Test Script
 *
 * 30개 질문 샘플로 경험 레벨 추정 정확도 테스트
 */

import {
  estimateExperienceLevelSync,
  estimateExperienceLevel,
  formatExperienceLevelResult,
  calculateAccuracy,
  EXPERIENCE_LEVEL_LABELS,
  type ExperienceLevel
} from './experience-estimator'

/**
 * 테스트 샘플 (실제 사용자 질문 패턴)
 */
const TEST_SAMPLES: Array<{ question: string, expected: ExperienceLevel }> = [
  // 초보 (beginner) - 10개
  { question: '오늘 운세 좀 봐주세요', expected: 'beginner' },
  { question: '재미로 한번 해봐요', expected: 'beginner' },
  { question: '그냥 궁금해서 타로 봐요', expected: 'beginner' },
  { question: '처음 해보는데 어떨까요?', expected: 'beginner' },
  { question: '이번 주 운세는 어떨까요?', expected: 'beginner' },
  { question: '내일 좋은 일 있을까요?', expected: 'beginner' },
  { question: '심심해서 한번 볼까요?', expected: 'beginner' },
  { question: '오늘 기분이 좋을까요?', expected: 'beginner' },
  { question: '괜찮을까요?', expected: 'beginner' },
  { question: '해볼까요?', expected: 'beginner' },

  // 중급 (intermediate) - 10개
  { question: '쓰리카드로 봐주세요', expected: 'intermediate' },
  { question: '이 카드 역방향이 뭐죠?', expected: 'intermediate' },
  { question: '다시 리딩 부탁드려요', expected: 'intermediate' },
  { question: '이 관계에 대한 카드 해석이 궁금해요', expected: 'intermediate' },
  { question: '원카드로 오늘의 조언을 들을 수 있을까요?', expected: 'intermediate' },
  { question: '이번 선택에 대해 타로로 봐주세요', expected: 'intermediate' },
  { question: '카드를 뽑았는데 어떻게 해석하나요?', expected: 'intermediate' },
  { question: '전에 본 것처럼 또 봐주실 수 있나요?', expected: 'intermediate' },
  { question: '이 고민에 대한 카드 리딩 부탁해요', expected: 'intermediate' },
  { question: '스프레드로 좀 더 자세히 봐주세요', expected: 'intermediate' },

  // 고급 (advanced) - 10개
  { question: '켈틱 크로스로 심층 분석 부탁드려요', expected: 'advanced' },
  { question: '메이저 아르카나의 상징적 의미를 알고 싶어요', expected: 'advanced' },
  { question: '이 카드 조합에서 원소의 균형은 어떤가요?', expected: 'advanced' },
  { question: '마이너 아르카나의 수비학적 의미가 궁금합니다', expected: 'advanced' },
  { question: '원형적 관점에서 이 카드를 해석해주세요', expected: 'advanced' },
  { question: '집단 무의식과 연결해서 설명 부탁드려요', expected: 'advanced' },
  { question: '카발라 생명의 나무에서 이 카드의 위치는 어디인가요?', expected: 'advanced' },
  { question: '이 스프레드 패턴이 주는 본질적 메시지를 알려주세요', expected: 'advanced' },
  { question: '시그니피케이터를 고려한 관계 스프레드로 봐주세요', expected: 'advanced' },
  { question: '아르카나 간의 심층 조합 해석이 필요해요', expected: 'advanced' }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Experience Level Estimator Test\n')
  console.log(`총 테스트 샘플: ${TEST_SAMPLES.length}개\n`)

  // ============================================
  // Phase 1: Rule-based 테스트
  // ============================================
  console.log('═'.repeat(80))
  console.log('Phase 1: Rule-based (Sync)')
  console.log('═'.repeat(80))
  console.log()

  const resultsPhase1: Array<{ question: string, actual: ExperienceLevel, predicted: ExperienceLevel }> = []

  // 각 샘플 추정 (Phase 1)
  for (let i = 0; i < TEST_SAMPLES.length; i++) {
    const sample = TEST_SAMPLES[i]
    const result = estimateExperienceLevelSync(sample.question)

    resultsPhase1.push({
      question: sample.question,
      actual: sample.expected,
      predicted: result.level
    })

    const isCorrect = result.level === sample.expected
    const statusIcon = isCorrect ? '✅' : '❌'

    console.log(`${statusIcon} [${i + 1}/${TEST_SAMPLES.length}] ${sample.question}`)
    console.log(`   예상: ${EXPERIENCE_LEVEL_LABELS[sample.expected]} | 결과: ${EXPERIENCE_LEVEL_LABELS[result.level]} (신뢰도: ${(result.confidence * 100).toFixed(1)}%)`)

    if (!isCorrect) {
      console.log(`   신호: ${result.signals.slice(0, 3).join(', ')}`)
    }

    console.log()
  }

  console.log('═'.repeat(80))
  console.log()

  // 정확도 계산 (Phase 1)
  const accuracyPhase1 = calculateAccuracy(resultsPhase1)

  console.log(`📊 Phase 1 정확도: ${(accuracyPhase1.accuracy * 100).toFixed(1)}%`)
  console.log()

  // Confusion Matrix 출력 (Phase 1)
  console.log('📈 Phase 1 Confusion Matrix:')
  console.log()

  const levels: ExperienceLevel[] = ['beginner', 'intermediate', 'advanced']
  const levelLabels: Record<ExperienceLevel, string> = EXPERIENCE_LEVEL_LABELS

  // 헤더
  console.log('           | ' + levels.map(l => levelLabels[l].padEnd(8)).join(' | '))
  console.log('-'.repeat(60))

  // 각 행
  for (const actual of levels) {
    const row = levelLabels[actual].padEnd(10) + ' | '
    const counts = levels.map(predicted => {
      const count = accuracyPhase1.confusionMatrix[actual][predicted]
      return count.toString().padStart(8)
    })
    console.log(row + counts.join(' | '))
  }

  console.log()

  // 레벨별 정확도 (Phase 1)
  console.log('레벨별 정확도:')
  for (const level of levels) {
    const total = Object.values(accuracyPhase1.confusionMatrix[level]).reduce((sum, count) => sum + count, 0)
    const correct = accuracyPhase1.confusionMatrix[level][level]
    const levelAccuracy = total > 0 ? (correct / total) * 100 : 0

    console.log(`  ${levelLabels[level]}: ${levelAccuracy.toFixed(1)}% (${correct}/${total})`)
  }

  console.log()
  console.log('═'.repeat(80))
  console.log()

  // ============================================
  // Phase 2: Hybrid 테스트 (LLM fallback)
  // ============================================
  console.log('Phase 2: Hybrid (Rule + LLM fallback)')
  console.log('  → 신뢰도 < 0.6 시 LLM 호출 (현재는 placeholder)')
  console.log('═'.repeat(80))
  console.log()

  const resultsPhase2: Array<{ question: string, actual: ExperienceLevel, predicted: ExperienceLevel }> = []
  let llmCallCount = 0

  // 각 샘플 추정 (Phase 2: Hybrid)
  for (let i = 0; i < TEST_SAMPLES.length; i++) {
    const sample = TEST_SAMPLES[i]
    const result = await estimateExperienceLevel(sample.question, {
      confidenceThreshold: 0.6,
      useLLM: true
    })

    if (result.method === 'llm-assisted') {
      llmCallCount++
    }

    resultsPhase2.push({
      question: sample.question,
      actual: sample.expected,
      predicted: result.level
    })

    const isCorrect = result.level === sample.expected
    const statusIcon = isCorrect ? '✅' : '❌'
    const methodIcon = result.method === 'llm-assisted' ? '🤖' : '📏'

    console.log(`${statusIcon} ${methodIcon} [${i + 1}/${TEST_SAMPLES.length}] ${sample.question}`)
    console.log(`   예상: ${EXPERIENCE_LEVEL_LABELS[sample.expected]} | 결과: ${EXPERIENCE_LEVEL_LABELS[result.level]} (신뢰도: ${(result.confidence * 100).toFixed(1)}%)`)

    if (!isCorrect) {
      console.log(`   신호: ${result.signals.slice(0, 3).join(', ')}`)
    }

    console.log()
  }

  console.log('═'.repeat(80))
  console.log()

  // 정확도 계산 (Phase 2)
  const accuracyPhase2 = calculateAccuracy(resultsPhase2)

  console.log(`📊 Phase 2 정확도: ${(accuracyPhase2.accuracy * 100).toFixed(1)}%`)
  console.log(`🤖 LLM 호출 횟수: ${llmCallCount}/${TEST_SAMPLES.length} (${(llmCallCount / TEST_SAMPLES.length * 100).toFixed(1)}%)`)
  console.log()

  // Confusion Matrix 출력 (Phase 2)
  console.log('📈 Phase 2 Confusion Matrix:')
  console.log()

  // 헤더
  console.log('           | ' + levels.map(l => levelLabels[l].padEnd(8)).join(' | '))
  console.log('-'.repeat(60))

  // 각 행
  for (const actual of levels) {
    const row = levelLabels[actual].padEnd(10) + ' | '
    const counts = levels.map(predicted => {
      const count = accuracyPhase2.confusionMatrix[actual][predicted]
      return count.toString().padStart(8)
    })
    console.log(row + counts.join(' | '))
  }

  console.log()

  // 레벨별 정확도 (Phase 2)
  console.log('레벨별 정확도:')
  for (const level of levels) {
    const total = Object.values(accuracyPhase2.confusionMatrix[level]).reduce((sum, count) => sum + count, 0)
    const correct = accuracyPhase2.confusionMatrix[level][level]
    const levelAccuracy = total > 0 ? (correct / total) * 100 : 0

    console.log(`  ${levelLabels[level]}: ${levelAccuracy.toFixed(1)}% (${correct}/${total})`)
  }

  console.log()
  console.log('═'.repeat(80))
  console.log()

  // ============================================
  // 비교 및 최종 결과
  // ============================================
  console.log('📊 Phase 비교:')
  console.log()
  console.log(`Phase 1 (Rule-based):  ${(accuracyPhase1.accuracy * 100).toFixed(1)}%`)
  console.log(`Phase 2 (Hybrid):      ${(accuracyPhase2.accuracy * 100).toFixed(1)}% (LLM ${llmCallCount}회 호출)`)
  console.log(`개선:                  ${((accuracyPhase2.accuracy - accuracyPhase1.accuracy) * 100).toFixed(1)}%p`)
  console.log()

  // Acceptance Criteria 체크
  const targetAccuracy = 0.7 // 70%
  const passedPhase1 = accuracyPhase1.accuracy >= targetAccuracy
  const passedPhase2 = accuracyPhase2.accuracy >= targetAccuracy

  console.log('✓ Acceptance Criteria:')
  console.log(`  ${passedPhase1 ? '✅' : '❌'} Phase 1 정확도 70% 이상: ${(accuracyPhase1.accuracy * 100).toFixed(1)}%`)
  console.log(`  ${passedPhase2 ? '✅' : '❌'} Phase 2 정확도 70% 이상: ${(accuracyPhase2.accuracy * 100).toFixed(1)}%`)
  console.log()

  if (passedPhase2) {
    console.log('🎉 Phase 2 하이브리드 구현 성공!')
    console.log('💡 LLM은 placeholder 구현 상태. Gemini Flash API 통합 시 정확도 추가 향상 예상.')
  } else {
    console.log('⚠️  Phase 2 목표 정확도 미달. Gemini Flash API 통합 필요.')
  }

  console.log()
  console.log('💡 사용법: npx tsx lib/test-experience-estimator.ts')
}

main()

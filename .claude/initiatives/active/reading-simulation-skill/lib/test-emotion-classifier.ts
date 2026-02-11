/**
 * Emotion Classifier Test Script
 *
 * 50개 질문 샘플로 분류 정확도 테스트
 */

import {
  classifyEmotion,
  formatEmotionResult,
  calculateAccuracy,
  type EmotionType
} from './emotion-classifier'

/**
 * 테스트 샘플 (실제 사용자 질문 패턴)
 */
const TEST_SAMPLES: Array<{ question: string, expected: EmotionType }> = [
  // 불안형 (anxious) - 10개
  { question: '이 관계가 끝날까요?', expected: 'anxious' },
  { question: '새 일을 시작했는데 실패하면 어떡해요?', expected: 'anxious' },
  { question: '그 사람이 저를 싫어할까 걱정돼요', expected: 'anxious' },
  { question: '내일 면접인데 떨어질까 봐 불안해요', expected: 'anxious' },
  { question: '제가 부족한 건 아닐까요?', expected: 'anxious' },
  { question: '사업이 망하면 어떻게 하죠?', expected: 'anxious' },
  { question: '이번 시험 못 볼까 봐 두려워요', expected: 'anxious' },
  { question: '그 사람이 저를 배신할까요?', expected: 'anxious' },
  { question: '제가 이 일을 할 수 있을까요?', expected: 'anxious' },
  { question: '미래가 어떻게 될지 모르겠어요', expected: 'anxious' },

  // 기대형 (hopeful) - 10개
  { question: '새로운 일이 잘 될까요?', expected: 'hopeful' },
  { question: '이번 프로젝트가 성공할까요?', expected: 'hopeful' },
  { question: '새로 시작하는 사업에 기회가 있을까요?', expected: 'hopeful' },
  { question: '좋은 소식이 올까요?', expected: 'hopeful' },
  { question: '이번 변화가 긍정적일까요?', expected: 'hopeful' },
  { question: '새로운 만남이 좋은 인연으로 발전할까요?', expected: 'hopeful' },
  { question: '꿈을 이룰 수 있을까요?', expected: 'hopeful' },
  { question: '이번 도전이 나에게 기회가 될까요?', expected: 'hopeful' },
  { question: '희망이 있을까요?', expected: 'hopeful' },
  { question: '성장할 수 있을까요?', expected: 'hopeful' },

  // 절박형 (desperate) - 10개
  { question: '제발 어떻게 해야 할지 알려주세요', expected: 'desperate' },
  { question: '지금 당장 답을 알아야 해요', expected: 'desperate' },
  { question: '꼭 좀 가르쳐주세요', expected: 'desperate' },
  { question: '간절히 바라는데 어떻게 해야 하나요?', expected: 'desperate' },
  { question: '너무 힘들어서 견딜 수가 없어요', expected: 'desperate' },
  { question: '제발 도와주세요 어떻게 해야 할지 모르겠어요', expected: 'desperate' },
  { question: '빨리 알려주세요 시간이 없어요', expected: 'desperate' },
  { question: '막막해요 뭘 해야 할까요?', expected: 'desperate' },
  { question: '죽을 것 같아요 제발 답을 주세요', expected: 'desperate' },
  { question: '괴로워요 어떻게 벗어날 수 있나요?', expected: 'desperate' },

  // 탐색형 (curious) - 10개
  { question: '그냥 궁금해서 해봐요', expected: 'curious' },
  { question: '재미로 한번 볼까요?', expected: 'curious' },
  { question: '심심해서 타로 보러 왔어요', expected: 'curious' },
  { question: '어떤지 한번 보고 싶어요', expected: 'curious' },
  { question: '궁금해서 그냥 해봐요', expected: 'curious' },
  { question: '신기해서 해보는 거예요', expected: 'curious' },
  { question: '재미있을 것 같아서요', expected: 'curious' },
  { question: '흥미로울 것 같아서 한번 볼게요', expected: 'curious' },
  { question: '그냥 한번 해볼까요?', expected: 'curious' },
  { question: '어떨까 궁금해요', expected: 'curious' },

  // 성찰형 (reflective) - 10개
  { question: '제가 뭘 잘못한 걸까요?', expected: 'reflective' },
  { question: '돌아보고 싶어요', expected: 'reflective' },
  { question: '제 실수를 이해하고 싶어요', expected: 'reflective' },
  { question: '후회되는 일을 반성하고 싶어요', expected: 'reflective' },
  { question: '이 경험에서 배우고 싶어요', expected: 'reflective' },
  { question: '제 잘못을 깨닫고 싶어요', expected: 'reflective' },
  { question: '진짜 제가 누구인지 알고 싶어요', expected: 'reflective' },
  { question: '뒤돌아보면서 성장하고 싶어요', expected: 'reflective' },
  { question: '제 본질을 파악하고 싶어요', expected: 'reflective' },
  { question: '잘못된 선택을 돌아보고 싶어요', expected: 'reflective' }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Emotion Classifier Test\n')
  console.log(`총 테스트 샘플: ${TEST_SAMPLES.length}개\n`)
  console.log('═'.repeat(60))
  console.log()

  const results: Array<{ question: string, actual: EmotionType, predicted: EmotionType }> = []

  // 각 샘플 분류
  for (let i = 0; i < TEST_SAMPLES.length; i++) {
    const sample = TEST_SAMPLES[i]
    const result = classifyEmotion(sample.question)

    results.push({
      question: sample.question,
      actual: sample.expected,
      predicted: result.primaryEmotion
    })

    const isCorrect = result.primaryEmotion === sample.expected
    const statusIcon = isCorrect ? '✅' : '❌'

    console.log(`${statusIcon} [${i + 1}/${TEST_SAMPLES.length}] ${sample.question}`)
    console.log(`   예상: ${sample.expected} | 결과: ${result.primaryEmotion} (신뢰도: ${(result.confidence * 100).toFixed(1)}%)`)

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

  const emotionTypes: EmotionType[] = ['anxious', 'hopeful', 'desperate', 'curious', 'reflective']
  const emotionLabels: Record<EmotionType, string> = {
    anxious: '불안형',
    hopeful: '기대형',
    desperate: '절박형',
    curious: '탐색형',
    reflective: '성찰형'
  }

  // 헤더
  console.log('           | ' + emotionTypes.map(e => emotionLabels[e].padEnd(8)).join(' | '))
  console.log('-'.repeat(70))

  // 각 행
  for (const actual of emotionTypes) {
    const row = emotionLabels[actual].padEnd(10) + ' | '
    const counts = emotionTypes.map(predicted => {
      const count = accuracy.confusionMatrix[actual][predicted]
      return count.toString().padStart(8)
    })
    console.log(row + counts.join(' | '))
  }

  console.log()

  // 감정별 정확도
  console.log('감정별 정확도:')
  for (const emotion of emotionTypes) {
    const total = Object.values(accuracy.confusionMatrix[emotion]).reduce((sum, count) => sum + count, 0)
    const correct = accuracy.confusionMatrix[emotion][emotion]
    const emotionAccuracy = total > 0 ? (correct / total) * 100 : 0

    console.log(`  ${emotionLabels[emotion]}: ${emotionAccuracy.toFixed(1)}% (${correct}/${total})`)
  }

  console.log()
  console.log('═'.repeat(60))
  console.log()

  // Acceptance Criteria 체크
  const targetAccuracy = 0.7 // 70%
  const passed = accuracy.accuracy >= targetAccuracy

  console.log('✓ Acceptance Criteria:')
  console.log(`  ${passed ? '✅' : '❌'} 분류 정확도 70% 이상: ${(accuracy.accuracy * 100).toFixed(1)}%`)
  console.log()

  if (passed) {
    console.log('🎉 테스트 통과! feat-001 구현 성공!')
  } else {
    console.log('⚠️  목표 정확도 미달. 키워드 사전 및 패턴 개선 필요.')
  }

  console.log()
  console.log('💡 사용법: npx tsx lib/test-emotion-classifier.ts')
}

main()

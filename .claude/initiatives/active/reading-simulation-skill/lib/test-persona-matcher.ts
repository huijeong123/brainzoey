/**
 * Persona Matcher Test Script
 *
 * 50개 질문 샘플로 페르소나 매칭 정확도 테스트
 */

import {
  matchPersona,
  formatPersonaResult,
  calculateAccuracy,
  PERSONA_NAMES,
  type PersonaId
} from './persona-matcher'

/**
 * 테스트 샘플 (실제 사용자 질문 패턴)
 */
const TEST_SAMPLES: Array<{ question: string, expected: PersonaId }> = [
  // 문채원 (moon - 공감형) - 10개
  { question: '이 관계가 끝날까 봐 너무 슬퍼요', expected: 'moon' },
  { question: '혼자라서 외로워요 제발 도와주세요', expected: 'moon' },
  { question: '요즘 너무 힘들어서 위로가 필요해요', expected: 'moon' },
  { question: '헤어질까 봐 걱정돼요 불안해요', expected: 'moon' },
  { question: '제발 이 아픔이 지나갈까요', expected: 'moon' },
  { question: '혼자 견디기 힘들어요 도와주세요', expected: 'moon' },
  { question: '외로움이 너무 심해요 우울해요', expected: 'moon' },
  { question: '떠날까 봐 두려워요 불안합니다', expected: 'moon' },
  { question: '이 슬픔이 언제 끝날까요', expected: 'moon' },
  { question: '힘든 마음을 이해해주세요', expected: 'moon' },

  // 강하율 (kang - 추진형) - 10개
  { question: '빨리 결정해야 하는데 어떡하죠?', expected: 'kang' },
  { question: '지금 당장 행동해야 할까요?', expected: 'kang' },
  { question: '이 도전을 성공시킬 수 있을까요?', expected: 'kang' },
  { question: '실행에 옮기려면 어떻게 해야 하나요?', expected: 'kang' },
  { question: '열정을 가지고 시작해야 할까요?', expected: 'kang' },
  { question: '지금 서둘러 선택해야 할까요?', expected: 'kang' },
  { question: '성취를 위해 행동할 때인가요?', expected: 'kang' },
  { question: '급하게 판단해야 하는 상황이에요', expected: 'kang' },
  { question: '이 목표를 달성하려면 어떻게 움직여야 할까요?', expected: 'kang' },
  { question: '지금 바로 실행에 옮겨야 할까요?', expected: 'kang' },

  // 박도현 (park - 분석형) - 10개
  { question: 'A와 B의 장단점을 객관적으로 비교해주세요', expected: 'park' },
  { question: '이 결정의 논리적 근거는 무엇인가요?', expected: 'park' },
  { question: '냉정하게 분석하면 어느 쪽이 나을까요?', expected: 'park' },
  { question: '이유를 알고 싶어요 왜 이렇게 됐나요?', expected: 'park' },
  { question: '체계적으로 계획을 세우려면 어떻게 해야 하나요?', expected: 'park' },
  { question: '합리적으로 판단하면 어떤 선택이 맞나요?', expected: 'park' },
  { question: '객관적인 시각에서 이 상황을 분석해주세요', expected: 'park' },
  { question: '전략적으로 접근하려면 어떤 순서로 해야 하나요?', expected: 'park' },
  { question: '이성적으로 생각하면 어떤 차이가 있나요?', expected: 'park' },
  { question: '논리적 근거를 가지고 판단해주세요', expected: 'park' },

  // 윤시하 (yoon - 시적형) - 10개
  { question: '제 마음이 무엇을 원하는지 알고 싶어요', expected: 'yoon' },
  { question: '이 느낌의 본질은 무엇일까요?', expected: 'yoon' },
  { question: '영혼이 진정으로 원하는 것은 무엇인가요?', expected: 'yoon' },
  { question: '내면의 평화를 찾으려면 어떻게 해야 하나요?', expected: 'yoon' },
  { question: '이 감성의 깊은 의미는 무엇일까요?', expected: 'yoon' },
  { question: '마음속 진실은 무엇을 말하고 있나요?', expected: 'yoon' },
  { question: '돌아보면 제가 깨달아야 할 것은 무엇인가요?', expected: 'yoon' },
  { question: '고요히 성찰하면 무엇이 보일까요?', expected: 'yoon' },
  { question: '내 마음이 느끼는 것을 어떻게 해석해야 할까요?', expected: 'yoon' },
  { question: '아름다운 변화를 위해 내면을 어떻게 들여다봐야 하나요?', expected: 'yoon' },

  // 이서윤 (lee - 신비형) - 10개
  { question: '별들이 뭐라고 말하나요?', expected: 'lee' },
  { question: '타로 카드로 운명을 봐주세요', expected: 'lee' },
  { question: '우주의 에너지가 알려주는 건 뭔가요?', expected: 'lee' },
  { question: '카드가 보여주는 미래는 어떤가요?', expected: 'lee' },
  { question: '신비로운 점이 궁금해요', expected: 'lee' },
  { question: '타로 리딩으로 앞으로를 알고 싶어요', expected: 'lee' },
  { question: '운명이 저에게 뭐라고 하나요?', expected: 'lee' },
  { question: '영적인 에너지가 느껴지는데 해석해주세요', expected: 'lee' },
  { question: '카드로 운세를 보고 싶어요 궁금해요', expected: 'lee' },
  { question: '우주가 보내는 신호가 뭘까요?', expected: 'lee' }
]

/**
 * 테스트 실행
 */
async function main() {
  console.log('🧪 Persona Matcher Test\n')
  console.log(`총 테스트 샘플: ${TEST_SAMPLES.length}개\n`)
  console.log('═'.repeat(80))
  console.log()

  const results: Array<{ question: string, actual: PersonaId, predicted: PersonaId }> = []

  // 각 샘플 매칭
  for (let i = 0; i < TEST_SAMPLES.length; i++) {
    const sample = TEST_SAMPLES[i]
    const result = matchPersona(sample.question)

    results.push({
      question: sample.question,
      actual: sample.expected,
      predicted: result.recommendedPersona
    })

    const isCorrect = result.recommendedPersona === sample.expected
    const statusIcon = isCorrect ? '✅' : '❌'

    console.log(`${statusIcon} [${i + 1}/${TEST_SAMPLES.length}] ${sample.question}`)
    console.log(`   기대: ${PERSONA_NAMES[sample.expected]} | 결과: ${PERSONA_NAMES[result.recommendedPersona]} (신뢰도: ${(result.confidence * 100).toFixed(1)}%)`)

    if (!isCorrect) {
      console.log(`   이유: ${result.matchReasons[0]}`)
      console.log(`   대안: ${result.alternativePersonas.map(a => PERSONA_NAMES[a.persona]).join(', ')}`)
    }

    console.log()
  }

  console.log('═'.repeat(80))
  console.log()

  // 정확도 계산
  const accuracy = calculateAccuracy(results)

  console.log(`📊 전체 정확도: ${(accuracy.accuracy * 100).toFixed(1)}%`)
  console.log()

  // Confusion Matrix 출력
  console.log('📈 Confusion Matrix:')
  console.log()

  const personaIds: PersonaId[] = ['moon', 'kang', 'park', 'yoon', 'lee']

  // 헤더
  console.log('           | ' + personaIds.map(p => PERSONA_NAMES[p].padEnd(8)).join(' | '))
  console.log('-'.repeat(80))

  // 각 행
  for (const actual of personaIds) {
    const row = PERSONA_NAMES[actual].padEnd(10) + ' | '
    const counts = personaIds.map(predicted => {
      const count = accuracy.confusionMatrix[actual][predicted]
      return count.toString().padStart(8)
    })
    console.log(row + counts.join(' | '))
  }

  console.log()

  // 페르소나별 정확도
  console.log('페르소나별 정확도:')
  for (const persona of personaIds) {
    const total = Object.values(accuracy.confusionMatrix[persona]).reduce((sum, count) => sum + count, 0)
    const correct = accuracy.confusionMatrix[persona][persona]
    const personaAccuracy = total > 0 ? (correct / total) * 100 : 0

    console.log(`  ${PERSONA_NAMES[persona]}: ${personaAccuracy.toFixed(1)}% (${correct}/${total})`)
  }

  console.log()
  console.log('═'.repeat(80))
  console.log()

  // Acceptance Criteria 체크
  const targetAccuracy = 0.7 // 70%
  const passed = accuracy.accuracy >= targetAccuracy

  console.log('✓ Acceptance Criteria:')
  console.log(`  ${passed ? '✅' : '❌'} 페르소나 매칭 정확도 70% 이상: ${(accuracy.accuracy * 100).toFixed(1)}%`)
  console.log()

  if (passed) {
    console.log('🎉 테스트 통과! feat-005 구현 성공!')
  } else {
    console.log('⚠️  목표 정확도 미달. 키워드 사전 및 패턴 개선 필요.')
  }

  console.log()
  console.log('💡 사용법: npx tsx lib/test-persona-matcher.ts')
}

main()

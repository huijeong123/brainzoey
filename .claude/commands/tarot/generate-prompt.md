# Tarot AI 프롬프트 생성

타로 서비스용 AI 프롬프트를 생성하고 테스트합니다.

입력: $ARGUMENTS (예: synthesis, follow-up, refinement)

---

## 프롬프트 유형

| 유형 | 용도 | 참조 |
|------|------|------|
| `synthesis` | 카드 뽑기 후 전체 해석 | 메인 리딩 결과 |
| `follow-up` | 후속 질문 응답 | 추가 질문 (Luna 소모) |
| `refinement` | 질문 정제 | 모호한 질문 구체화 |
| `card-meaning` | 개별 카드 의미 | 카드 상세 설명 |

---

## 실행 단계

### 1. 프롬프트 템플릿 확인
```
docs/tarot/04-implementation/prompts.md
```

### 2. 톤앤매너 가이드 확인
```
docs/tarot/01-design/voice-tone.md
```

### 3. 프롬프트 생성/수정

요청된 유형에 맞는 프롬프트를 생성하세요.

### 4. 테스트 케이스

테스트용 입력 데이터:

```typescript
// synthesis 테스트
const testInput = {
  question: "직장에서의 갈등이 해결될까요?",
  spread: { id: 'three-card', name: '쓰리 카드' },
  cards: [
    {
      cardId: 'major-00',
      name: 'The Fool',
      position: '과거',
      isReversed: false,
      keywords: ['새로운 시작', '순수함'],
      userInput: '작년에 이직했을 때가 떠오릅니다'
    },
    // ... 추가 카드
  ]
}
```

---

## 프롬프트 체크리스트

### From Software 톤
- [ ] 호칭 사용 ("방랑하는 자", "길을 묻는 자")
- [ ] 함축적 표현 ("~라 전해집니다")
- [ ] 열린 질문으로 마무리
- [ ] 단정적 표현 지양

### 구조
- [ ] 도입 (1-2문장)
- [ ] 서사 전개 (카드별 연결)
- [ ] 마무리 질문

### 길이
- Synthesis: 300-500자
- Follow-up: 150-300자
- Refinement: 1문장

---

## 출력
- 생성된 프롬프트 전문
- 테스트 결과 (선택적)
- 개선 제안

---

## 참고 문서

- [Prompts](../../docs/tarot/04-implementation/prompts.md) - 프롬프트 템플릿
- [Voice & Tone](../../docs/tarot/01-design/voice-tone.md) - 톤앤매너
- [Data Schema](../../docs/tarot/04-implementation/data-schema.md) - 입력 타입

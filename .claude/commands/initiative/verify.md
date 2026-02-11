# 검증 기록

구현 결과에 대한 검증(QA)을 기록합니다.

## 사용법
```
/initiative:verify <topic-slug> <subtopic-id>
```

## 실행 단계

1. `verification/` 디렉토리 확인/생성
2. 해당 subtopic의 검증 기준 확인
3. 검증 수행 (자동/수동)
4. 결과 기록
5. `state.json`의 subtopic `verification.result` 업데이트

## 예시
```
/initiative:verify payment-strategy 09
```

## 결과물 템플릿

### verification/qa-checklist.md
```markdown
# QA Checklist: {Initiative 제목}

## 테스트 환경
- 날짜: 2026-01-25
- 환경: Development
- 테스터: @user

---

## Subtopic 09: 테스트 결제 QA

### 시나리오

| # | 시나리오 | 결과 | 날짜 | 비고 |
|---|----------|------|------|------|
| 1 | 정상 결제 플로우 | ✅ | 01/25 | |
| 2 | 결제 취소 | ✅ | 01/25 | |
| 3 | 카드 오류 | ✅ | 01/25 | |
| 4 | Luna 지급 확인 | ✅ | 01/25 | |
| 5 | 웹훅 수신 | ⏳ | - | 테스트 예정 |

### 상세 결과

#### 시나리오 1: 정상 결제 플로우
- **테스트 카드**: 5365-5365-5365-5365
- **금액**: 5,000원 (Luna 10개)
- **결과**: 성공
- **Luna 잔액**: 0 → 10

### 발견된 이슈

| # | 이슈 | 심각도 | 상태 |
|---|------|--------|------|
| 1 | 결제 실패 시 토스트 미표시 | Medium | Fixed |

---

## 최종 결과

- **통과**: 4/5 시나리오
- **보류**: 1 (웹훅 테스트)
- **상태**: ⏳ 진행 중
```

## state.json 업데이트

```json
{
  "subtopics": [
    {
      "id": 9,
      "slug": "integration-test",
      "title": "테스트 결제 QA",
      "owner": "human",
      "status": "in-progress",
      "verification": {
        "type": "manual",
        "criteria": "정상/취소/실패 시나리오 통과",
        "result": "pending",
        "file": "verification/qa-checklist.md"
      }
    }
  ]
}
```

## 검증 유형

| 유형 | 설명 | 담당 | 예시 |
|------|------|------|------|
| `auto` | 자동화 테스트 | 🤖 AI | 단위 테스트, E2E |
| `manual` | 수동 테스트 | 👤 Human | 시나리오 QA |
| `review` | 코드/문서 리뷰 | Both | PR 리뷰 |

## 검증 결과

| 결과 | 설명 | 다음 단계 |
|------|------|----------|
| `pass` | 모든 기준 통과 | subtopic → `done` |
| `fail` | 일부 실패 | 이슈 수정 후 재검증 |
| `pending` | 검증 진행 중 | 완료 대기 |

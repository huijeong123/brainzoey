# Subtopic 결정 기록

논의된 Subtopic에 대한 결정을 기록합니다.

## 사용법
```
/initiative:decide <topic-slug> <subtopic-id> <decision>
```

**별칭 (호환성):**
```
/discussion:decide <topic-slug> <subtopic-id> <decision>
```

## 실행 단계

1. `state.json`에서 해당 subtopic 찾기
2. status를 `decided`로 변경
3. decision 필드에 결정 내용 기록
4. 해당 subtopic 문서의 "결정" 섹션 업데이트
5. `main.md`의 결정 사항 섹션 업데이트
6. updatedAt 타임스탬프 갱신

## 예시
```
/initiative:decide payment-strategy 03 "Polar 선택 (4% + $0.40, 개발자 친화적)"
```

## 결과

### state.json 업데이트
```json
{
  "subtopics": [
    {
      "id": 3,
      "slug": "mor-selection",
      "title": "MoR 선택",
      "status": "decided",
      "decision": "Polar 선택 (4% + $0.40, 개발자 친화적)"
    }
  ]
}
```

### 문서 업데이트
- `subtopics/03-mor-selection.md` (또는 `drafts/03-mor-selection.md`)의 결정 섹션 업데이트
- `main.md`의 결정 사항 섹션에 추가

## 다음 단계

결정이 완료된 subtopic은 다음 단계로 진행:

| 결정 후 | 다음 작업 |
|---------|----------|
| 🤖 AI 담당 | 구현 시작 (`in-progress` → `done`) |
| 👤 Human 담당 | 사용자에게 안내 |
| 연기 | `deferred` 상태로 변경, 사유 기록 |

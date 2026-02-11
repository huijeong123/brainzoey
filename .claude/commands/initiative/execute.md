# 부분 실행

일부 subtopic만 먼저 실행(구현)합니다.

## 사용법
```
/initiative:execute <topic-slug> --partial --subtopics=<ids>
```

## 실행 단계

1. **선택된 subtopic 확인**
   - 모두 `decided` 상태인지 확인
   - Owner(AI/Human) 확인

2. **PRD 생성**
   - 선택된 subtopic들만 포함
   - `.taskmaster/docs/{topic-slug}-phase-{n}.prd.md` 생성

3. **TaskMaster 연동**
   - `task-master parse-prd --tag={tag}` 실행
   - 태스크 생성

4. **상태 업데이트**
   - Initiative status: `implementation`
   - 해당 subtopic status: `in-progress`
   - `relatedPrd` 배열에 추가

## 예시
```
# Phase 1: 설계 완료된 항목만 먼저 구현
/initiative:execute payment-strategy --partial --subtopics=01,02,03,04,05,06

# Phase 2: 나머지 구현
/initiative:execute payment-strategy --partial --subtopics=07
```

## 결과
```
✅ 부분 실행: payment-strategy (Phase 1)

📄 PRD 생성: .taskmaster/docs/payment-strategy-phase-1.prd.md

📋 선택된 Subtopics:
  🚧 01. 토스페이먼츠 분석 - in-progress
  🚧 02. 이원화 전략 - in-progress
  🚧 03. MoR 선택 - in-progress
  🚧 04. 추상화 레이어 설계 - in-progress
  🚧 05. DB 스키마 설계 - in-progress
  🚧 06. 가격 정책 - in-progress

⏳ 남은 Subtopics:
  📝 07. MVP 코드 구현 - decided
  ⏳ 08. 토스 계정 설정 - pending (👤 Human)
  ⏳ 09. 테스트 결제 QA - pending (👤 Human)
  ⏳ 10. 실서비스 전환 - pending (👤 Human)

🎯 다음 단계:
  - task-master next --tag=payment 로 태스크 확인
  - 또는 남은 subtopic 논의 계속
```

## state.json 업데이트

```json
{
  "status": "implementation",
  "phase": "execute",
  "relatedPrd": [
    ".taskmaster/docs/payment-strategy-phase-1.prd.md"
  ],
  "subtopics": [
    { "id": 1, "status": "in-progress" },
    { "id": 7, "status": "decided" },
    { "id": 8, "status": "pending", "owner": "human" }
  ]
}
```

## 전체 실행 vs 부분 실행

| 옵션 | 설명 | 사용 시점 |
|------|------|----------|
| 전체 | 모든 subtopic 완료 후 | 작은 Initiative |
| 부분 | 일부만 먼저 | 병렬 진행, 빠른 검증 필요 |

## 주의사항

- 부분 실행 후에도 Initiative는 `active/`에 유지
- 모든 subtopic 완료 후 `/initiative:complete` 실행
- Human 작업은 자동 실행되지 않음 (상태만 추적)

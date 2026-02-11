# 미팅 기록

외부 소통 내용을 기록합니다.

## 사용법
```
/initiative:meeting <topic-slug>
```

## 실행 단계

1. `meetings/` 디렉토리 확인/생성
2. 미팅 정보 수집:
   - 날짜
   - 참석자
   - 목적/안건
3. `meetings/YYYY-MM-DD-{title}.md` 파일 생성
4. `state.json`의 `meetings` 배열에 추가

## 예시
```
/initiative:meeting payment-strategy
```

## 결과물 템플릿

```markdown
# {미팅 제목}

> **날짜**: 2026-01-25
> **참석자**: [이름1], [이름2]
> **목적**: 토스페이먼츠 연동 킥오프

## 안건

1. API 키 발급 프로세스
2. 테스트 환경 설정
3. 심사 일정

## 논의 내용

### 1. API 키 발급
- ...

### 2. 테스트 환경
- ...

## 액션 아이템

| 담당 | 작업 | 기한 |
|------|------|------|
| @user | API 키 신청 | 01/26 |
| @toss | 테스트 계정 발급 | 01/27 |

## 다음 미팅

- 일정: 2026-02-01
- 목적: 연동 결과 리뷰
```

## state.json 업데이트

```json
{
  "meetings": [
    {
      "date": "2026-01-25",
      "title": "토스페이먼츠 킥오프 미팅",
      "file": "meetings/2026-01-25-toss-kickoff.md",
      "participants": ["user", "toss-pm"]
    }
  ]
}
```

## 미팅 유형

| 유형 | 설명 | 예시 |
|------|------|------|
| Kickoff | 프로젝트/기능 시작 | 벤더 첫 미팅 |
| Review | 진행 상황 점검 | 주간 리뷰 |
| Decision | 결정 사항 논의 | 아키텍처 리뷰 |
| Retrospective | 회고 | 기능 완료 후 |

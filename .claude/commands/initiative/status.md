# Initiative 상태 확인

현재 진행 중인 Initiative들의 상태를 확인합니다.

## 사용법
```
/initiative:status [topic-slug]
```

**별칭 (호환성):**
```
/discussion:status [topic-slug]
```

## 실행 단계

1. topic-slug가 지정된 경우:
   - 해당 Initiative의 `state.json` 읽기
   - `main.md`의 결정 사항 확인
   - 각 subtopic의 상태 요약
   - Owner별 (AI/Human) 진행 상황

2. topic-slug가 없는 경우:
   - `active/` 디렉토리의 모든 Initiative 나열
   - 각 Initiative의 전체 진행률 표시
   - `deferred/index.json` 읽어서 Deferred Initiative 요약 표시
     - `resumable: true`인 항목 강조 표시

3. **Deferred Index 갱신** (실행 완료 후 항상):
   - `deferred/` 디렉토리의 모든 `state.json` 스캔
   - `deferred/index.json` 재생성 (최신 상태 반영)
   - 각 initiative별로 `resumable`, `blockedReason`, `nextAction`, `progress` 계산

## 출력 예시

### 특정 Initiative 상태
```
📋 Initiative: payment-strategy
   상태: verification
   진행률: 7/10 done

   🤖 AI 작업:
   ✅ 01. 토스페이먼츠 분석 - done
   ✅ 02. 이원화 전략 - done
   ✅ 03. MoR 선택 - done
   ✅ 04. 추상화 레이어 설계 - done
   ✅ 05. DB 스키마 설계 - done
   ✅ 06. 가격 정책 - done
   ✅ 07. MVP 코드 구현 - done

   👤 Human 작업:
   ⏳ 08. 토스 계정 설정 - pending
   ⏳ 09. 테스트 결제 QA - pending
   ⏳ 10. 실서비스 전환 - pending
```

### 전체 Initiative 목록
```
📋 Active Initiatives:

1. payment-strategy (verification)
   - 진행률: 7/10 done
   - 다음: 토스 계정 설정 (👤 Human)

2. card-collection (exploring)
   - 진행률: 0/5 done
   - 다음: UX 리서치 (🤖 AI)
```

### Deferred Initiative 요약 (index.json 기반)
```
⏸️ Deferred Initiatives (6):

🟢 Resumable:
   1. admin-prompt-playground (draft) - 3/8 done
      → subtopic 04 프롬프트 템플릿 관리 방식 논의
   2. content-system-enhancement (active) - 0/6 done (6 decided)
      → AI: Schema.org, Admin UI, 스키마 설계 구현 가능

🔴 Blocked:
   3. payment-strategy (verification) - 7/10 done
      → 👤 토스페이먼츠 계정 설정 필요
   4. notification-system (research) - 2/7 done
      → 👤 알림 유형 정의 필요
   5. legal-compliance (draft) - 2/7 done
      → 👤 사업자 정보 수집, 법무 검토
   6. ai-agent-prompt-workflow (draft) - 0/6 done
      → ⛓️ admin-prompt-playground 완료 대기
```

## 상태 아이콘

| 아이콘 | 상태 | 설명 |
|-------|------|------|
| ⏳ | pending | 대기 중 |
| 📝 | draft | 초안 |
| 🔍 | exploring | 리서치 중 |
| 🔄 | discussing | 논의 중 |
| 🚧 | in-progress | 구현 중 |
| ✅ | done | 완료 |
| ⏸️ | deferred | 연기 |

## Owner 표시

| 아이콘 | Owner | 설명 |
|-------|-------|------|
| 🤖 | AI | Agent가 수행 |
| 👤 | Human | 사용자가 수행 |

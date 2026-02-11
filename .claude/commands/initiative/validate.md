# Subtopic 검증

도출된 Subtopic들이 Initiative에 적절한지 검증합니다.

## 사용법
```
/initiative:validate <topic-slug>
```

**별칭 (호환성):**
```
/discussion:validate <topic-slug>
```

## 실행 단계

1. **state.json 읽기**
   - 현재 subtopic 목록 확인
   - 각 subtopic의 리서치 완료 상태 확인

2. **검증 체크리스트 실행**
   - [ ] 문제 정의가 명확한가?
   - [ ] Subtopic이 MECE(상호 배타적, 전체 포괄)인가?
   - [ ] 각 Subtopic의 범위가 적절한가?
   - [ ] 필요한 리서치가 완료되었는가?
   - [ ] 결정을 위한 충분한 정보가 있는가?
   - [ ] Owner(AI/Human)가 적절히 할당되었는가?

3. **검증 결과 처리**
   - 모든 체크 통과: subtopic status → `validated`
   - 수정 필요: 피드백 제공, 추가 리서치 또는 subtopic 수정 권고

4. **main.md 업데이트**
   - 세부 주제 테이블의 상태 컬럼 업데이트

## 예시
```
/initiative:validate payment-strategy
```

## 출력 예시

### 검증 통과
```
✅ Initiative 검증 완료: payment-strategy

📋 Subtopics 상태:
  ✅ 01. 토스페이먼츠 분석 (🤖) - validated (I:✅ E:✅)
  ✅ 02. 이원화 전략 (🤖) - validated (I:✅ E:✅)
  ✅ 03. MoR 선택 (🤖) - validated (E:✅)
  ✅ 08. 토스 계정 설정 (👤) - validated

🎯 다음 단계: 옵션 분석 및 결정 진행
```

### 수정 필요
```
⚠️ 검증 실패: auth-improvement

📋 Issues:
  ❌ 01. JWT 인증 방식 - 외부 리서치 미완료
     → /initiative:research auth-improvement external 실행 필요

  ⚠️ 02. 세션 관리 전략 - 범위가 너무 넓음
     → "서버 세션"과 "클라이언트 세션" 분리 권고

  ❌ 08. 토스 계정 설정 - Owner 미지정
     → owner: "human" 할당 필요

🔧 권장 조치:
1. /initiative:research auth-improvement external
2. Subtopic 02 분리 검토
3. Owner 할당 확인
```

## 검증 기준

### MECE (Mutually Exclusive, Collectively Exhaustive)
- **상호 배타적**: 각 subtopic이 서로 겹치지 않음
- **전체 포괄**: 모든 subtopic이 문제 영역을 완전히 커버

### Owner 할당
| Category | 기본 Owner | 예시 |
|----------|-----------|------|
| research | 🤖 AI | 코드 분석, 외부 조사 |
| architecture | 🤖 AI | 설계 결정 |
| implementation | 🤖 AI | 코드 작성 |
| human-action | 👤 Human | 계정 설정, 결제, 심사 |
| verification | Both | QA, 테스트 |

### 리서치 충분성
| Subtopic 유형 | 최소 리서치 요구 |
|---------------|------------------|
| 아키텍처 | Internal + External |
| 개발 | Internal |
| UX/UI | External |
| Human Action | 해당 없음 |

### 범위 적절성
- 한 subtopic이 1~3개의 결정 사항을 포함하는 것이 이상적
- 너무 크면 분리, 너무 작으면 병합 권고

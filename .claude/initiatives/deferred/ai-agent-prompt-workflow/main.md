# AI Agent Prompt Workflow (Claude Code)

## 문제 정의

Admin UI Playground는 **수동 체험 기반** 프롬프트 개선 도구.
그러나 대규모 이터레이션과 데이터 기반 분석에는 **자동화된 CLI 워크플로우**가 필요.

- 서버 데이터를 로컬에 캐싱하여 빠르게 참조
- AI Agent가 테스트 결과를 분석하고 개선안 도출
- 개선된 프롬프트를 DB에 직접 반영
- 이 사이클을 반복하여 프롬프트 품질 지속 향상

## 목표

Claude Code를 활용한 **AI 기반 프롬프트 이터레이션 자동화** 워크플로우 구축

### 핵심 워크플로우

```
[1. 데이터 캐싱]
서버에서 프롬프트/카드/상담사/스프레드 데이터를 로컬로 가져옴
    ↓
[2. 테스트 실행]
CLI에서 interpretation API를 호출, 다양한 입력 조합으로 결과 수집
    ↓
[3. AI 분석]
수집된 결과 JSON을 Claude에게 분석시켜 개선안 도출
    ↓
[4. 프롬프트 수정]
분석 결과를 바탕으로 프롬프트 템플릿/시스템 프롬프트 수정
    ↓
[5. DB 반영]
수정된 프롬프트를 Firestore에 업데이트 (버전 관리)
    ↓
[6. 재테스트]
동일 입력으로 재실행하여 개선 효과 확인
    ↓
(반복)
```

## Subtopics

| # | Subtopic | Category | Owner | Status | 설명 |
|---|----------|----------|-------|--------|------|
| 01 | 공통 인프라 API 활용 | architecture | ai | pending | admin-prompt-playground의 API를 CLI에서 소비하는 방식 |
| 02 | 데이터 캐싱 전략 | architecture | ai | pending | 서버 데이터를 로컬 파일로 캐싱/동기화 |
| 03 | 테스트 실행 자동화 | implementation | ai | pending | CLI에서 다양한 입력 조합으로 배치 테스트 |
| 04 | AI 분석 파이프라인 | implementation | ai+human | pending | 결과 분석 → 개선안 도출 자동화 |
| 05 | DB 반영 워크플로우 | implementation | ai | pending | Firestore 프롬프트 업데이트 + 버전 관리 |
| 06 | 이터레이션 사이클 | experience | ai+human | pending | 전체 사이클 통합, 진행 상황 추적 |

## 선행 조건

- **admin-prompt-playground** initiative의 공통 인프라 (Subtopic 08) 완료 필요
  - 프롬프트 CRUD API
  - 데이터 조회 API
  - 테스트 실행 API
  - 결과 JSON 구조

## 구현 형태 (예상)

```bash
# Claude Code custom commands 또는 scripts

# 1. 데이터 캐싱
/prompt-workflow:sync          # 서버 → 로컬 데이터 동기화

# 2. 테스트 실행
/prompt-workflow:test          # 표준 테스트 셋으로 실행
/prompt-workflow:test --spread=three-card --persona=seoyun

# 3. 분석
/prompt-workflow:analyze       # 최근 테스트 결과 분석

# 4. 적용
/prompt-workflow:apply         # 개선안을 DB에 반영

# 5. 비교
/prompt-workflow:compare       # 이전/이후 결과 비교
```

## 관련 문서

- [Admin Prompt Playground](../admin-prompt-playground/main.md) - 공통 인프라 정의
- [공통 인프라 인터페이스](../admin-prompt-playground/subtopics/08-shared-infra-interface.md)
- [LLM 테스트 방법론 연구](../admin-prompt-playground/research/study/01-llm-testing-methodology.md)

## 진행 상태

- **Phase**: initiate (대기 - admin-prompt-playground 인프라 완료 후 시작)
- **Created**: 2025-01-28
- **Updated**: 2025-01-28

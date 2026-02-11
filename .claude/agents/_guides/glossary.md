# Agent System Glossary

> **Purpose**: Agent 시스템에서 사용하는 용어를 한 곳에서 관리하여 일관성 유지
> **Version**: 1.0.0
> **Updated**: 2026-02-03

---

## Retrospective Terms (회고 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Triple Retrospective | 삼중 회고 | Subject + Self + Collaboration 회고 (v2.0.0) |
| Dual Retrospective | 이중 회고 | Subject + Self 회고 (v1.0.0, deprecated) |
| Subject Retrospective | 주제 회고 | 작업 내용/결과 회고 (Part 1) |
| Self Retrospective | 자기 회고 | Agent 의사결정/성능 회고 (Part 2) |
| Collaboration Retrospective | 협업 회고 | 사용자 협업 패턴 회고 (Part 3, v2.0.0+) |
| Compact Summary | 압축 요약 | Context clear 전 맥락 저장 문서 |
| Retrospective Trigger | 회고 트리거 | 자동 회고 실행 조건 |

---

## Decision Terms (의사결정 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Decision Record | 결정 기록 | 의사결정 과정 및 근거 문서 |
| Pattern Extraction | 패턴 추출 | 반복되는 의사결정을 규칙화하는 과정 |
| User Pattern | 사용자 패턴 | 학습된 사용자 선호도 및 협업 방식 |
| Decision Criteria | 결정 기준 | 자율 의사결정을 위한 기준 |
| Open Question | 열린 질문 | 사용자 답변이 필요한 질문 (meta-notes) |

---

## Lifecycle Terms (생명주기 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Persist | 영속화 | 회고 결과를 파일에 저장하는 과정 |
| Archive | 아카이브 | 완료된 기록을 보관 디렉토리로 이동 |
| Context Clear | 컨텍스트 클리어 | 대화 컨텍스트 초기화 (/compact) |
| Resume | 재개 | 저장된 컨텍스트로부터 작업 재시작 |

---

## Initiative Terms (Initiative 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Initiative | Initiative | 아이디어부터 검증, 문서화까지 전체 작업 흐름 |
| Subtopic | Subtopic | Initiative의 세부 주제 |
| Draft Subtopic | Draft Subtopic | 문서만 작성하는 Subtopic (별도 Initiative에서 구현) |
| Active | 진행 중 | `.claude/initiatives/active/`에 있는 Initiative |
| Archived | 아카이브됨 | `.claude/initiatives/archived/`로 이동된 Initiative |
| Deferred | 연기됨 | `.claude/initiatives/deferred/`로 이동된 Initiative |

---

## Agent Terms (Agent 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Agent | Agent | 특정 역할을 수행하는 AI 페르소나 |
| Prompt Improvement | 프롬프트 개선 | Agent 정의 개선 사항 |
| Communication Style | 커뮤니케이션 스타일 | Collaborative / Direct / Socratic |
| Context Optimization | 컨텍스트 최적화 | 토큰 사용 효율화 |
| Self-Evolution | 자기 진화 | Retrospective 기반 Agent 개선 |

---

## Meta Terms (메타 관련)

| Term (EN) | Term (KR) | Definition |
|-----------|-----------|------------|
| Meta Notes | 메타 노트 | 작업 중 발견, 질문, 개선사항 기록 |
| 정반합 (Jungbanhap) | Thesis-Antithesis-Synthesis | Question → Discussion → Autonomy 진화 모델 |
| Discovery | 발견 | 새로운 독립 영역 또는 패턴 발견 |
| Improvement | 개선 | 기존 방식의 개선 방안 |

---

## Directory Structure Terms (디렉토리 구조)

| Path | Purpose | Korean |
|------|---------|--------|
| `_meta/prompt-improvements/` | Agent prompt 개선사항 누적 | 프롬프트 개선 |
| `_meta/user-patterns/` | 사용자 선호도/협업 패턴 누적 (v2.0.0+) | 사용자 패턴 |
| `_meta/decisions/` | 의사결정 기록 (v2.0.0+) | 결정 기록 |
| `_meta/sessions/` | Compact summary 저장 (v2.0.0+) | 세션 요약 |
| `_guides/` | Agent 공통 가이드 | 가이드 |

---

## Trigger Conditions (트리거 조건)

| Condition | Trigger Point | Description |
|-----------|---------------|-------------|
| Initiative Complete | `/initiative:complete` | Initiative 완료 시 자동 회고 |
| Subtopic Complete | Subtopic done | Assigned agent가 있는 경우 회고 |
| Context 95%+ | Auto-detect | 대화 context 95% 이상 사용 시 제안 |
| Topic Switch | Auto-detect | 새 주제 감지 시 제안 |
| Explicit Call | User command | 사용자 명시적 호출 |

---

## Priority Levels (우선순위)

| Priority | Korean | Description |
|----------|--------|-------------|
| P0 (Critical) | 긴급 | 시스템 장애, 보안 취약점 |
| P1 (High) | 높음 | 사용자 경험 직접 영향 |
| P2 (Medium) | 중간 | 코드 품질, 유지보수성 |
| P3 (Low) | 낮음 | Nice-to-have |
| Draft | Draft | 문서만 작성 (별도 Initiative) |

---

## Status Values (상태 값)

### Initiative Status
| Status | Korean | Description |
|--------|--------|-------------|
| draft | 초안 | 초기 작성 중 |
| exploring | 탐색 중 | 리서치 진행 |
| discussing | 논의 중 | 옵션 분석 |
| implementation | 구현 중 | AI/Human 구현 |
| verification | 검증 중 | QA 수행 |
| documenting | 문서화 중 | 문서 작성 |
| completed | 완료 | 아카이브됨 |

### Subtopic Status
| Status | Korean | Description |
|--------|--------|-------------|
| pending | 대기 | 아직 시작 안 함 |
| draft | 초안 | 초안 작성 중 |
| exploring | 탐색 중 | 리서치 중 |
| validated | 검증 완료 | 검증됨 |
| discussing | 논의 중 | 논의 진행 |
| decided | 결정됨 | 결정 완료 |
| in-progress | 진행 중 | 구현 중 |
| done | 완료 | 완료됨 |
| deferred | 연기 | 차후 진행 |

---

## Usage Guidelines

### 일관성 유지

1. **용어 사용 시**:
   - 새 문서 작성 시 이 glossary 참조
   - 한국어/영어 매핑 유지
   - 약어보다 전체 이름 우선 (명확성)

2. **새 용어 추가 시**:
   - 먼저 glossary에 추가
   - 정의와 한국어 매핑 명시
   - 관련 문서에 일괄 반영

3. **Deprecated 처리**:
   - 구 용어는 "deprecated" 마킹
   - 마이그레이션 경로 제시
   - 예: Dual Retrospective → Triple Retrospective

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-03 | Initial: Retrospective, Decision, Initiative, Agent terms |

---

**Note**: 이 glossary는 모든 agent 시스템 문서의 기준입니다. 새로운 개념 도입 시 반드시 여기에 먼저 정의하세요.

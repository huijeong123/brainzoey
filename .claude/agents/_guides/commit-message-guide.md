# Commit Message Guide

> Initiative/Subtopic 작업 완료 시 일관된 커밋 메시지 생성 가이드

## 목적

- Initiative 작업 완료 시 자동화된 커밋 메시지 생성
- 일관된 형식으로 추적 가능성 향상
- Subtopic 문서 기반 Before/After 요약

---

## 커밋 메시지 템플릿

### 기본 형식

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

| Type | 사용 시점 | 예시 |
|------|----------|------|
| `feat` | 새 기능 추가 | feat(tarot): Add card collection feature |
| `fix` | 버그 수정 | fix(reading): Fix AI context duplication |
| `refactor` | 리팩토링 | refactor(auth): Migrate to Firebase Auth v2 |
| `docs` | 문서화 | docs(initiative): Add retrospective guide |
| `style` | 스타일 변경 | style(tarot): Update card layout spacing |
| `test` | 테스트 추가/수정 | test(reading): Add integration tests |
| `chore` | 기타 변경 | chore(deps): Update dependencies |

### Scope

Initiative slug 또는 feature 이름:
- `tarot`
- `reading`
- `auth`
- `claude` (`.claude` 시스템)
- `admin`

### Subject

- 50자 이내
- 명령형 (Add, Fix, Update)
- 첫 글자 대문자
- 마침표 없음

### Body (선택적)

Subtopic 문서 기반:

```
## Before
[현재 상태 요약]

## After
[변경 후 상태]

## Changes
- [변경 1]
- [변경 2]

Initiative: <topic-slug>
Subtopic: <subtopic-id> (<priority>)
```

### Footer (선택적)

```
Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>

Closes #<issue-number>
```

---

## Subtopic 기반 자동 생성

### 1. Subtopic 문서 읽기

```markdown
# Subtopic 02: Provider Architecture Analysis

**Category**: research
**Priority**: high
**Owner**: ai

## Summary
분석된 Provider 계층 구조를 문서화

## Before
- Provider 계층 불명확
- 중복된 Context 존재

## After
- 전체 Provider 맵 생성
- CLAUDE.md에 문서화 완료
```

### 2. 커밋 메시지 생성

```bash
docs(tarot): Document Provider architecture hierarchy

## Before
- Provider 계층 불명확
- 중복된 Context 존재 가능성

## After
- 전체 Provider 맵 생성 (Root → Tarot)
- CLAUDE.md에 계층 구조 문서화
- AuthGuard, useTarotAuth 사용 가이드 추가

## Changes
- Created Provider architecture diagram
- Added integration guide to CLAUDE.md
- Documented authentication flow

Initiative: tarot-auth-consolidation
Subtopic: 02-provider-analysis (high)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

## 자동화 옵션

### Option A: `/initiative:update` 플래그 (간단) ✅ 권장

```bash
# Subtopic 완료 시 자동 커밋
/initiative:update <topic-slug> <subtopic-id> --status=done --commit
```

**동작**:
1. Subtopic 문서 읽기
2. Before/After 추출
3. 커밋 메시지 생성
4. git commit 실행

### Option B: 별도 스킬 `/initiative:commit`

```bash
# 수동 호출
/initiative:commit <topic-slug> <subtopic-id>
```

**장점**: 커밋 전 메시지 미리보기 가능
**단점**: 추가 단계 필요

### Option C: `/initiative:complete` 통합

Initiative 완료 시 모든 subtopic을 하나의 커밋으로:

```bash
/initiative:complete <topic-slug> --commit-all
```

**커밋 메시지**:
```
feat(tarot): Complete auth consolidation initiative

## Completed Subtopics
- 01: Provider architecture analysis
- 02: Firebase Auth migration
- 03: useTarotAuth hook implementation
- 04: AuthGuard component
- 05: Documentation

Initiative: tarot-auth-consolidation
Status: Completed (5/5 subtopics)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

## 현재 구현 상태

- ✅ 이 가이드 문서 작성
- ⏳ `/initiative:update --commit` 구현
- ⏳ `/initiative:commit` 스킬 구현
- ⏳ Agent가 자동으로 커밋 메시지 생성하도록 프롬프트 개선

---

## 사용 예시

### 시나리오 1: Subtopic 완료 직후 커밋

```bash
User: "Subtopic 02 완료했어. 커밋해줘"

Agent:
1. Subtopic 문서 읽기 (.claude/initiatives/active/<slug>/subtopics/02-*.md)
2. Before/After 추출
3. 변경된 파일 확인 (git status)
4. 커밋 메시지 생성 (위 템플릿)
5. git commit 실행
```

### 시나리오 2: Initiative 완료 후 일괄 커밋

```bash
/initiative:complete tarot-auth-consolidation --commit-all

→ 모든 subtopic 요약한 단일 커밋 생성
```

---

## 주의사항

### ✅ Do This

1. **Before/After 명확히**: 변경 전후 상태 구체적으로
2. **변경 파일 포함**: git status로 확인한 파일 목록
3. **Initiative/Subtopic 참조**: Footer에 항상 포함
4. **Co-Authored-By**: Agent 작업 시 명시

### ❌ Don't Do This

1. **모호한 메시지**: "Update files", "Fix bugs" 지양
2. **너무 긴 Subject**: 50자 초과
3. **Before 생략**: 변경 맥락 필수
4. **커밋 분리 안 함**: 무관한 변경사항은 별도 커밋

---

## 변경 이력

- **2026-02-03**: 초기 버전 (Priority 5 구현)
  - 기본 템플릿 정의
  - Subtopic 기반 자동 생성 방법
  - 3가지 자동화 옵션 제시

# 리서치 시작/기록

Initiative 주제에 대한 리서치를 시작하거나 결과를 기록합니다.

## 사용법
```
/initiative:research <topic-slug> <type>
```

**별칭 (호환성):**
```
/discussion:research <topic-slug> <type>
```

**type 옵션:**
- `internal` - 내부 코드베이스 분석
- `external` - 외부 자료 조사
- `study` - 학습 및 개념 정리

---

## ⚠️ IMPORTANT: 자동 리서치 기록 규칙

**코드 분석을 수행할 때마다 반드시 `research/internal/`에 기록해야 합니다.**

다음 상황에서 internal research 파일을 생성/업데이트하세요:
- Glob, Grep으로 파일 검색 시
- Read로 코드를 읽고 분석 시
- 패턴을 발견하거나 문제점을 파악 시
- subtopic 문서를 작성하기 위해 코드를 탐색 시

**기록하지 않으면:**
- 나중에 동일한 분석을 반복하게 됨
- 다른 세션에서 컨텍스트를 잃음
- Initiative 완료 시 근거 자료 부족

---

## 실행 단계

### 1. Internal Research (코드 분석)
1. `research/internal/` 디렉토리 확인/생성
2. 분석 대상 코드 탐색 (Glob, Grep, Read 활용)
3. **즉시** 주요 발견 사항 정리 (분석과 동시에 기록)
4. `research/internal/{subtopic-id}-{topic}.md` 작성
5. `state.json`의 해당 subtopic `research.internal` → `true`

**CRITICAL**: 코드 분석 완료 후가 아니라, 분석하면서 동시에 기록하세요.

### 2. External Research (외부 조사)
1. `research/external/` 디렉토리 확인/생성
2. WebSearch, WebFetch로 관련 자료 조사
3. 모범 사례, 라이브러리 비교 등 정리
4. `research/external/{subtopic-id}-{topic}.md` 작성
5. `state.json`의 해당 subtopic `research.external` → `true`

### 3. Study (학습)
1. `research/study/` 디렉토리 확인/생성
2. 필요한 개념 학습 및 정리
3. 프로젝트 적용 방안 도출
4. `research/study/{subtopic-id}-{topic}.md` 작성
5. `state.json`의 해당 subtopic `research.study` → `true`

## 예시
```
# 인증 시스템 관련 내부 코드 분석
/initiative:research auth-improvement internal

# JWT vs Session 외부 자료 조사
/initiative:research auth-improvement external

# OAuth 2.0 개념 학습
/initiative:research auth-improvement study
```

## 결과물 템플릿

### Internal Research
```markdown
# Internal Research: {주제}

> **대상**: {분석 대상 영역}
> **날짜**: {date}
> **관련 Subtopic**: {id}

## 분석 범위
- 디렉토리: `{path}`
- 파일 수: {n}개

## 주요 발견
### 1. {발견}
{상세}

## 코드 참조
| 파일 | 역할 | 줄 수 | 비고 |
|------|------|-------|------|

## 시사점
{Initiative에 어떤 영향을 미치는가?}
```

### External Research
```markdown
# External Research: {주제}

> **날짜**: {date}
> **관련 Subtopic**: {id}

## 조사 내용
### 1. {주제}
**출처:** {URL}
{요약}

## 비교 분석
| 항목 | A | B | C |
|------|---|---|---|

## 시사점
```

### Study Notes
```markdown
# Study Notes: {주제}

> **날짜**: {date}
> **관련 Subtopic**: {id}

## 학습 목표
- {목표}

## 핵심 개념
### 1. {개념}
{설명}

## 적용 방안
{프로젝트 적용}

## 참고 자료
- {자료}
```

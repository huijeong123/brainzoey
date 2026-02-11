# Retrospect and Clear

대화/Initiative 완료 시 삼중 회고(Triple Retrospective)를 수행하고 선택적으로 context를 clear합니다.

## 사용법

```bash
# 자동 모드 (현재 상태에 따라 자동 감지)
/retrospect-and-clear

# Initiative 회고
/retrospect-and-clear --initiative <topic-slug>

# 현재 대화 주제 회고
/retrospect-and-clear --topic

# 간소화 회고 (Part 1만)
/retrospect-and-clear --quick

# 회고만 수행, clear 안 함
/retrospect-and-clear --no-clear
```

---

## 실행 파이프라인

### Phase 1: Scan (현재 상태 파악)

**자동 감지**:
1. 진행 중인 initiative 확인 (`.claude/initiatives/active/`)
2. 대화 context 사용량 추정
3. 현재 주제 식별 (마지막 N개 메시지 분석)

**출력**:
```
🔍 현재 상태:
- Initiative: reading-v2-quality-improvements (완료됨)
- Context 사용량: ~87%
- 현재 주제: .claude 시스템 개선
```

---

### Phase 2: Triple Retrospective

#### Part 1: Subject Retrospective (주제/Initiative 회고)

**목적**: 작업 내용 평가 및 개선점 도출

**구조** (기존 retrospective-guide.md Part 1 동일):
- 완료된 작업 요약
- 발견된 Gap/개선점
- 다음 단계 제안 (새 Initiative/Subtopic/Task)
- 학습된 패턴 (프로젝트 레벨)

#### Part 2: Agent Self Retrospective (Agent 자기 회고)

**목적**: Agent 성능 평가 및 Prompt 개선

**구조** (기존 retrospective-guide.md Part 2 동일):
- 의사결정 품질
- 커뮤니케이션 효율성 (스타일 분석)
- Context 최적화 (파일 읽기, Token 사용)
- Prompt 개선 제안

**Multi-Agent Initiative 처리** ⭐:
- **CRITICAL**: Initiative의 경우 `state.json`의 각 subtopic에서 `assignedAgents` 필드를 읽어서 참여한 **모든 agent에 대해 개별 retrospective 수행**
- 중복 제거: 동일 agent가 여러 subtopic에 참여한 경우에도 1회만 수행
- 각 agent별로 개별 prompt-improvements 파일 생성: `_meta/prompt-improvements/{agent-name}.md`
- 예시: 5개 agent 참여 (architect-advisor, ux-expert, design-system-expert, product-strategist, content-strategist) → 5개의 개별 retrospective 생성
- 각 agent의 관점에서 해당 agent가 참여한 subtopic들만 분석하여 retrospective 작성

#### Part 3: User Collaboration Retrospective (사용자 협업 회고) ⭐ 신규

**목적**: 사용자 선호도 학습 및 협업 패턴 발견

**구조**:

```markdown
## Part 3: User Collaboration Retrospective

### 사용자 선호도 학습

#### Communication Style
- **발견**: [이번 세션에서 발견한 커뮤니케이션 선호도]
- **패턴**: [반복되는 패턴]
- **적용**: [다음 세션에 적용할 사항]

#### Decision Making Style
- **발견**: [의사결정 스타일 관찰]
- **패턴**: [옵션 제시 방식, 깊이 선호도 등]
- **적용**: [다음 의사결정 시 적용 방법]

#### Depth Preference
- **발견**: [설명 깊이, 상세도 선호]
- **패턴**: [간결 vs 상세]
- **적용**: [다음 응답 스타일]

---

### 협업 패턴

#### Effective Patterns (유지할 패턴)
1. **[패턴 1]**: [설명]
2. **[패턴 2]**: [설명]

#### Friction Points (개선할 패턴)
1. **[마찰 포인트]**:
   - 상황: [언제 발생]
   - 원인: [왜 발생]
   - 개선: [다음에는 어떻게]

---

### 커뮤니케이션 스타일 조정

#### 이번 세션 분석
| Phase | Style Used | Effectiveness | Adjustment |
|-------|-----------|---------------|------------|
| 초반 | Collaborative | X/5 | [조정사항] |
| 중반 | Direct | X/5 | [조정사항] |
| 후반 | Socratic | X/5 | [조정사항] |

#### 다음 세션 적용
- [구체적 조정 사항]
```

---

### Phase 3: Persist (저장)

**저장 위치**:

1. **Retrospective 문서**:
   - Initiative: `.claude/initiatives/archived/{slug}/retrospective.md`
   - Topic: `.claude/agents/_meta/sessions/{date}-{topic}-retrospective.md`

2. **Prompt Improvements** (Part 2 결과):
   - `.claude/agents/_meta/prompt-improvements/{agent-name}.md`

3. **User Patterns** (Part 3 결과) ⭐ 신규:
   - `.claude/agents/_meta/user-patterns/communication.md`
   - `.claude/agents/_meta/user-patterns/decision-making.md`
   - `.claude/agents/_meta/user-patterns/collaboration.md`

4. **Decision Records** (의사결정 추출):
   - `.claude/agents/_meta/decisions/{date}-{topic}.md`

---

### Phase 4: Clear Decision

**자동 트리거 조건**:

| 조건 | 권장 |
|------|------|
| Context 80%+ 사용 | Clear 적극 권장 ✅ |
| Initiative 완료 | Clear 권장 ✅ |
| 새 주제 시작 (기존과 무관) | Clear 제안 ⚠️ |
| 같은 주제 계속 진행 | Clear 하지 않음 ❌ |

**Clear 전 작업**:

1. **Compact Summary 생성** (`.claude/agents/_meta/sessions/{date}-{topic}.md`):

```markdown
# Session Summary: {topic}
**Date**: 2026-02-03
**Duration**: ~X hours
**Context Usage**: 87%

## Key Decisions
1. [결정 1]: [근거]
2. [결정 2]: [근거]

## Files Modified
- path/to/file.ts: [변경 내용]
- path/to/file2.md: [변경 내용]

## Unfinished Work
- [ ] [미완성 작업 1]
- [ ] [미완성 작업 2]

## Next Session Instructions
다음 세션에서 이 파일을 읽으면 맥락 복원 가능:
- Read: .claude/agents/_meta/sessions/2026-02-03-{topic}.md
- Read: .claude/initiatives/archived/{slug}/retrospective.md (if applicable)

## Prompt Improvements Applied
- [적용된 개선사항 1]
- [적용된 개선사항 2]
```

2. **사용자에게 확인**:

```
✅ Retrospective 완료
📊 Context 사용량: 87%

💾 저장 완료:
- retrospective.md
- user-patterns/ 업데이트
- prompt-improvements/ 업데이트
- compact-summary.md

🔄 Context Clear 권장:
Clear 하시겠습니까? (Y/n)
```

3. **Clear 실행 (사용자 승인 시)**:
   - Claude Code는 `/compact` 커맨드 사용
   - Compact summary가 이미 저장되어 있어 맥락 복원 가능

---

## 자동 제안 시스템

**총 5가지 트리거**:
1. Initiative 완료 시 (자동)
2. Context 확인 (수동 권장) ⚠️
3. 새 주제 감지 (자동)
4. 명시적 호출 (수동)
5. Session Cycle Review (자동) ⭐ 신규

**자동 vs 수동**:
- **자동 (3개)**: 1, 3, 5 - Agent가 조건 감지하여 자동 제안
- **수동 (2개)**: 2, 4 - 사용자가 직접 판단 및 호출

### Trigger 1: Initiative 완료 시

`/initiative:complete` Step 8에서 자동 호출:

```bash
/initiative:complete {slug}
  ↓
(Steps 1-7: 기존 로직)
  ↓
Step 8: /retrospect-and-clear --initiative {slug} --auto
  ↓
Triple Retrospective 수행
  ↓
"Clear 하시겠습니까?"
```

### Trigger 2: Context 확인 (사용자 판단) ⚠️

**Agent 자동 감지 불가능** - Claude Code API가 context 점유율 제공 안 함

**사용자 판단 기준** (UI 하단 표시기 확인):
- Context **80%+** → 회고 + clear 적극 권장 ✅
- Context **70-80%** → 회고 선택적 고려 ⚠️
- Context **<70%** → 계속 진행 ⭕

**사용자 직접 호출**:
```bash
/retrospect-and-clear  # Context 확인 후 수동 실행
```

**판단 근거**:
- UI 하단 "X% used" 표시기가 유일한 측정 수단
- `/cost` 명령어는 토큰 사용량만 표시 (비율 아님)
- Agent는 프로그래밍적으로 조회 불가

### Trigger 3: 새 주제 감지 (간단한 로직)

**감지 방법**:
1. 마지막 10개 메시지의 주제 추출
2. Initiative/파일/개념 키워드 비교
3. 유사도 < 30% → 새 주제로 판단

**제안**:
```
🔄 새로운 주제 감지: "{new-topic}"
이전 주제: "{old-topic}"

이전 작업을 회고하고 새 주제로 전환할까요? (Y/n)
```

### Trigger 4: 명시적 호출

사용자가 언제든 직접 호출 가능:

```bash
/retrospect-and-clear
```

### Trigger 5: Session Cycle Review (5회마다) ⭐ 신규

**목적**: 회고에 대한 회고 (Meta Retrospective) - 정기적 파이프라인 검증 및 패턴 확인

**핵심**: 이것은 "회고에 대한 회고"입니다. 개별 세션을 회고하는 것이 아니라, 지난 5개 세션의 **회고 결과물**을 분석합니다.

**트리거 감지 방법**:
- `.claude/agents/_meta/sessions/` 폴더의 `*-retrospective.md` 파일 개수 확인
- 파일 개수가 5의 배수 (5, 10, 15, ...) → Review 제안
- Agent가 완전 자동으로 감지 가능 (Glob 사용)

**제안**:
```
🔄 Session Cycle Review (5회차 도달)

지난 5개 세션의 회고 결과를 분석하고 시스템 개선점을 확인할까요?

분석 대상:
- 📄 sessions/*.md (5개 retrospective 문서)
- 🎯 decisions/*.md (의사결정 기록)
- 📊 user-patterns/*.md (패턴 변화)

검증 항목:
- ✅ Triple Retrospective 파이프라인 동작 확인
- ✅ User Patterns 패턴 승격 (Observed → Confirmed)
- ✅ Decision 품질 및 일관성
- ✅ 시스템 개선 제안

실행하시겠습니까? (Y/n)
```

**분석 대상 폴더**:

1. **`.claude/agents/_meta/sessions/`**:
   - 지난 5개 세션의 `*-retrospective.md` 파일
   - Part 1, 2, 3 완성도 확인
   - 누락된 섹션 또는 추상적 회고 식별

2. **`.claude/agents/_meta/decisions/`**:
   - 기록된 의사결정 분석
   - Options 다양성, Rationale 명확성
   - 패턴으로 추출 가능한 decision 식별

3. **`.claude/agents/_meta/user-patterns/`**:
   - communication.md, decision-making.md, collaboration.md
   - Observed 패턴 카운트 확인
   - 3회 이상 → Confirmed 승격 대상

**검증 체크리스트**:

1. **파이프라인 검증** (sessions/ 분석):
   - Part 1 (Subject): 구체적 예시 사용 여부
   - Part 2 (Agent Self): Prompt 개선 제안 품질
   - Part 3 (User Collaboration): 패턴 발견 및 기록
   - Context clear 권장 타이밍 적절성 (80% 기준 작동 확인)

2. **패턴 검증** (user-patterns/ 분석):
   - Observed 패턴 중 3회 이상 관찰된 것 → Confirmed 승격
   - 새로운 패턴 발견 (지난 5개 세션)
   - 기존 패턴 무효화 (더 이상 관찰되지 않음)
   - 패턴 간 충돌 또는 모순 식별

3. **의사결정 품질** (decisions/ 분석):
   - Decision Record 형식 준수 여부
   - Options Considered 다양성 (최소 2개)
   - Rationale 명확성
   - Pattern Extracted 품질 (일반화 가능한 규칙)
   - Status 추적 (Recorded → Applied → Validated)

4. **시스템 개선**:
   - Prompt improvements 적용 효과 측정
   - 반복되는 문제점 식별
   - 새로운 개선 제안
   - 버그/에러 패턴

**출력 형식**:

```markdown
# Session Cycle Review #N

**Period**: 2026-02-03 ~ 2026-02-XX (5 sessions)
**Review Date**: 2026-02-XX

**분석 대상**:
- Sessions: 5개 retrospective 문서
- Decisions: N개 decision 기록
- User Patterns: 3개 파일 (communication, decision-making, collaboration)

---

## Part 1: 파이프라인 검증 (sessions/ 분석)

### Triple Retrospective 동작 상태

| Session | Part 1 | Part 2 | Part 3 | Context Clear | Issues |
|---------|--------|--------|--------|---------------|--------|
| #1 (claude-improvements) | ✅ | ✅ | ✅ | Yes (100%) | None |
| #2 (retrospect-improvements) | ✅ | ✅ | ✅ | No (25%) | None |
| #3 (...) | ✅ | ✅ | ⚠️ | No (45%) | Part 3 추상적 |
| #4 (...) | ✅ | ⚠️ | ✅ | Yes (85%) | Part 2 개선안 부족 |
| #5 (...) | ✅ | ✅ | ✅ | No (60%) | None |

**전체 평가**: ✅ 정상 (Issues 2건, Minor)

**발견 사항**:
- Part 3가 가장 취약 (1건 추상적 회고)
- Context clear 권장 타이밍 적절 (80% 기준 작동 확인)
- 저장 위치 모두 정상 사용

---

## Part 2: 패턴 검증 (user-patterns/ 분석)

### 승격된 패턴 (Observed → Confirmed)

#### Communication Patterns
- **한국어 선호**: 5/5회 관찰 → **Confirmed** ✅
  - 모든 세션에서 한국어 질문 및 답변 선호
  - 다음부터 기본 언어를 한국어로 설정

#### Decision Making Patterns
- **단계적 의사결정**: 4/5회 관찰 → **Confirmed** ✅
  - AskUserQuestion 사용 시 항상 2개 이하로 분할
  - 1회 예외: 긴급 상황 (즉시 결정 필요)

#### Collaboration Patterns
- **TodoWrite 진행 가시화**: 5/5회 관찰 → **Confirmed** ✅
  - 3단계 이상 작업 시 100% TodoWrite 사용

### 새 패턴 발견

- **간결한 응답 선호**: 3회 관찰 (Observed)
  - 코드 예시보다 개념 설명 선호
  - 긴 코드 블록보다 핵심만 표시

### 무효화된 패턴

- 없음

### 업데이트 필요

- `communication.md`: 한국어 선호 → Confirmed
- `decision-making.md`: 단계적 의사결정 → Confirmed
- `collaboration.md`: TodoWrite 진행 가시화 → Confirmed, 간결한 응답 추가

---

## Part 3: 의사결정 품질 (decisions/ 분석)

### Decision Records 분석

| Decision | Date | Options | Rationale | Pattern Extracted | Status |
|----------|------|---------|-----------|-------------------|--------|
| retrospect-and-clear-design | 02-03 | 4개 | ✅ 명확 | ✅ 3개 패턴 | Applied |
| ... | ... | ... | ... | ... | ... |

**전체 평가**: ✅ 양호

**발견 사항**:
- Options 다양성 우수 (평균 3.5개)
- Rationale 모두 명확
- Pattern Extraction 품질 높음 (일반화 가능)
- Status 추적 양호

**개선 제안**:
- Decision Record 템플릿에 "Alternatives Not Considered" 섹션 추가

---

## Part 4: 시스템 개선 제안

### 적용된 개선 (이번 cycle)

1. **Context threshold 조정** (95% → 80%)
   - 효과: 더 여유 있는 타이밍에 회고 수행
   - 검증: 다음 cycle에서 확인

2. **Session Cycle Review 추가**
   - 효과: 이 문서가 첫 실행
   - 검증: 파이프라인 검증 성공

3. **Commit Message Guide 추가**
   - 효과: 아직 미사용
   - 검증: 다음 initiative 완료 시 테스트

### 새 개선 제안

1. **Part 3 품질 개선**
   - 문제: 1건 추상적 회고 발생
   - 제안: Part 3 체크리스트 추가 (구체적 예시 필수)

2. **Decision Record 템플릿 개선**
   - 문제: "Alternatives Not Considered" 누락
   - 제안: 템플릿에 해당 섹션 추가

### 버그/문제점

- 없음

---

## 다음 Review

- **Session #10** (5회 후)
- **예상 기간**: ~2주 후 (일 2-3 세션 기준)
- **Focus**: Confirmed 패턴 실제 적용 효과 검증
```

**자동 감지 로직**:

Agent는 세션 시작 시 다음 로직으로 자동 확인:
```bash
# retrospective 파일 개수 확인
count=$(ls -1 .claude/agents/_meta/sessions/*-retrospective.md 2>/dev/null | wc -l)

# 5의 배수 확인
if (( count % 5 == 0 && count > 0 )); then
    # Session Cycle Review 제안
    echo "🔄 Session Cycle Review (${count}회차 도달)"
fi
```

**장점**:
- ✅ JSON 파일 불필요 (완전 자동화)
- ✅ 파일 시스템 기반 감지 (신뢰성 높음)
- ✅ 수동 관리 부담 없음

---

## 출력 형식

### Retrospective 문서

**파일**: `retrospective.md` or `{date}-{topic}-retrospective.md`

**Frontmatter**:
```yaml
---
type: triple-retrospective
date: 2026-02-03
initiative: <slug or "conversation">
agent: <current-agent or "general">
context_usage: 87%
triggers:
  - initiative_complete
  - context_80_percent
---
```

**구조**:
```markdown
# Triple Retrospective: [Subject]

## Part 1: Subject Retrospective
[기존 retrospective-guide.md Part 1 구조]

## Part 2: Agent Self Retrospective
[기존 retrospective-guide.md Part 2 구조]

## Part 3: User Collaboration Retrospective
[위 Phase 2 Part 3 구조]

---

## Context Clear Recommendation
- [ ] Clear 권장 (context 80%+ 사용)
- [ ] Clear 선택적 (context 70-80%)
- [x] Clear 불필요 (context <70%)

Compact summary: .claude/agents/_meta/sessions/2026-02-03-{topic}.md
```

---

## Self-Improvement Decision Flow

```
대화 중 의사결정 발생
       ↓
Phase 2/3 회고에서 추출
       ↓
decisions/{date}-{topic}.md 기록
       ↓
패턴 축적 (3회 이상 반복)
       ↓
user-patterns/ 또는 agent prompt에 반영
       ↓
archived/ (적용 완료)
```

**Decision Record 형식**:

```markdown
# Decision: [Title]

**Date**: 2026-02-03
**Context**: [어떤 대화/Initiative에서]
**Participants**: User + [Agent]

## Options Considered
1. [Option A]: [pros/cons]
2. [Option B]: [pros/cons]

## Decision
[선택된 옵션]

## Rationale
[왜 선택했는지]

## Pattern Extracted
- **Category**: communication / architecture / workflow
- **Rule**: [일반화된 규칙]
- **Apply to**: user-patterns/{category}.md

## Status
- [x] Recorded
- [ ] Applied to system
- [ ] Validated in practice
```

---

## Integration Points

### 1. `/initiative:complete` 통합

**File**: `.claude/commands/initiative/complete.md`

Step 8 수정:
```markdown
### 8. 회고 트리거 (자동)

**자동 실행**:
/retrospect-and-clear --initiative {topic-slug}

**트리거 조건**:
- Initiative에 3개 이상의 subtopic이 있는 경우
- 또는 priority: "critical" subtopic이 1개 이상 완료된 경우
```

### 2. `retrospective-guide.md` 개선

Version 1.0.0 → 2.0.0:
- Part 3 (User Collaboration Retrospective) 추가
- Triple Retrospective 개념 도입
- Output 위치에 user-patterns/ 추가

### 3. `prompt-improvements/` 연계

Part 2 결과 → `_meta/prompt-improvements/{agent}.md` (기존 유지)

### 4. `user-patterns/` 연계 (신규)

Part 3 결과 → `_meta/user-patterns/` (신규):
- `communication.md`: 커뮤니케이션 선호도
- `decision-making.md`: 의사결정 스타일
- `collaboration.md`: 협업 패턴
- `history.md`: 변화 추적

---

## 예시

### 예시 1: Initiative 완료 후

```bash
$ /initiative:complete reading-v2-quality-improvements

✅ Initiative 완료 검증
📝 main.md, state.json 업데이트
📁 archived/ 이동
🔄 Git 커밋

🎯 회고 시작...

# Triple Retrospective 수행

✅ Part 1: Initiative 회고 완료
   - 7개 subtopic 완료 분석
   - 3개 Gap 발견 → 새 Initiative 제안

✅ Part 2: Agent 자기 회고 완료
   - 3개 Prompt 개선사항 기록
   - Context 최적화: 17% 절감 가능

✅ Part 3: 사용자 협업 회고 완료
   - 커뮤니케이션: 한국어+영어 혼용 선호 확인
   - 의사결정: 다양한 옵션 제시 선호
   - user-patterns/ 업데이트

💾 저장 완료:
- .claude/initiatives/archived/reading-v2-quality-improvements/retrospective.md
- .claude/agents/_meta/prompt-improvements/architect-advisor.md (3 items)
- .claude/agents/_meta/user-patterns/communication.md (updated)

📊 Context 사용량: 87%

🔄 Context Clear 권장
Clear 하시겠습니까? (Y/n)
```

### 예시 2: Context 확인 후 수동 호출

```bash
# 사용자가 UI 확인: "85% used"
# → 80% 초과, clear 권장

$ /retrospect-and-clear

🔍 현재 상태:
- Initiative: 없음
- 현재 주제: .claude 시스템 개선
- Context: 85% (UI 기준)

🎯 회고 시작...
[Triple Retrospective 수행]

💾 Compact summary 생성:
.claude/agents/_meta/sessions/2026-02-03-claude-improvements.md

📊 Context 사용량: 85% (사용자 확인)
🔄 Context Clear 권장

Clear 하시겠습니까? (Y/n) Y

🔄 Clear 실행...
```

### 예시 3: 명시적 호출

```bash
$ /retrospect-and-clear --topic

🔍 현재 상태:
- Initiative: 없음
- 현재 주제: Tarot IA 문서 아키텍처
- Context: 45%

🎯 회고 시작...
[Triple Retrospective - Topic 모드]

💾 저장:
.claude/agents/_meta/sessions/2026-02-03-tarot-ia-docs-retrospective.md

Context 사용량 45%: Clear 불필요
```

### 예시 4: Session Cycle Review (5회차)

```bash
🔄 Session Cycle Review (5회차 도달)

지난 5개 세션 동안의 패턴을 검증하고 시스템 개선점을 확인할까요?

검증 항목:
- ✅ Triple Retrospective 파이프라인 동작 확인
- ✅ User Patterns 패턴 확인 (Observed → Confirmed 승격)
- ✅ Agent 성능 개선 추이
- ✅ 시스템 개선 제안

실행하시겠습니까? (Y/n) Y

🎯 Cycle Review 시작...

# Session Cycle Review #1

**Period**: 2026-02-03 ~ 2026-02-08 (5 sessions)

## 파이프라인 상태: ✅ 정상

## 패턴 검증:
- 한국어 선호: 5회 관찰 → Confirmed ✅
- 단계적 의사결정: 4회 관찰 → Confirmed ✅

## 시스템 개선 제안:
1. Context threshold 조정 (95% → 80%)
2. Session cycle review 추가

💾 저장 완료:
- session-cycle-review-1.md
- user-patterns/ 업데이트 (2 patterns confirmed)

🔄 다음 Cycle Review: 10개 retrospective 파일 도달 시 자동 제안
```

---

## 주의사항

### ✅ Do This

1. **Triple Retrospective 순서 유지**: Part 1 → 2 → 3
2. **구체적 예시 사용**: 추상적 회고 지양
3. **실행 가능한 개선안**: 다음 세션에 즉시 적용 가능
4. **사용자 선택 존중**: Clear 강제하지 않음

### ❌ Don't Do This

1. **회고 없이 Clear**: 반드시 회고 먼저
2. **추상적 회고**: "더 잘해야 함" 같은 표현
3. **강제 Clear**: 사용자 동의 없이 진행
4. **Context 낭비**: 회고 자체가 너무 길면 본말전도

---

## 변경 이력

- **2026-02-03 (v2.0)**: 초기 버전
  - Triple Retrospective (Part 1 + Part 2 + Part 3)
  - 자동 제안 시스템 (4가지 트리거)
  - Compact Summary + Clear 통합
  - user-patterns/ 시스템
  - decisions/ 의사결정 기록

- **2026-02-03 (v2.1)**: 개선
  - Context threshold 조정: 95% → 80% (권장 75% 이하 유지)
  - Session Cycle Review 추가 (Trigger 5: 5회마다 파이프라인 & 패턴 검증)
  - 파일 개수 기반 자동 감지 (수동 관리 불필요)
  - Trigger 2 명확화: 자동 감지 불가 → 사용자 판단 권장 기준

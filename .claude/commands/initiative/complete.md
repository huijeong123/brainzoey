# Initiative 완료 및 아카이브

Initiative를 완료하고 아카이브합니다.

## 사용법
```
/initiative:complete <topic-slug>
```

**별칭 (호환성):**
```
/discussion:complete <topic-slug>
```

## 실행 단계

### 1. 검증 (Validation)

**자동 검증:**
- `state.json` 읽기
- 모든 subtopic의 status 확인:
  - `owner: "ai"` → status가 `done`이어야 함
  - `owner: "human"` → status가 `done` 또는 `deferred`여야 함
- 검증 실패 시 완료 불가 (남은 작업 목록 출력)

### 2. main.md 자동 업데이트

**2.1. Subtopics 테이블 업데이트**
- `## 4. 세부 주제 (Subtopics)` 섹션의 테이블에서 각 subtopic의 상태를 최신화
- `state.json`의 status를 반영 (pending → done, deferred 등)

**2.2. 결정 사항 섹션 자동 생성**
- `## 5. 결정 사항` 섹션 업데이트
- 각 subtopic 문서(`subtopics/{id}-{slug}.md`)에서 `## 결정` 섹션 추출
- 테이블 형식으로 정리:

```markdown
| Subtopic | 결정 | 날짜 |
|----------|------|------|
| 01: Admin UI Empty States | paymentInfo, chatMessages에 빈 상태 메시지 추가 | 2026-02-03 |
| 02: Auto-Sync Retry | fetchWithRetry 도입 (3회, 지수 백오프) | 2026-02-03 |
```

**2.3. 성과/통계 섹션 추가**
- `## 6. 성과 및 통계` 섹션 추가 (없는 경우):

```markdown
## 6. 성과 및 통계

**완료 통계:**
- 총 Subtopics: {total}개
- 완료: {done}개 (🤖 AI: {ai_done}개 + 👤 Human: {human_done}개)
- 연기: {deferred}개

**기간:**
- 시작: {createdAt}
- 완료: {completedAt}
- 소요 시간: {duration}

**변경 파일:** {changed_files}개
**커밋:** {commits}개
```

**2.4. 히스토리 업데이트**
- `## 7. 히스토리` 섹션에 완료 이벤트 기록:

```markdown
## 7. 히스토리

- **2026-02-03**: Initiative 완료 및 아카이브
- **2026-02-03**: Subtopic 07 완료 (E2E Test Scenarios Draft)
- ...
```

### 3. state.json 자동 업데이트

```json
{
  "status": "completed",
  "phase": "archive",
  "completedAt": "2026-02-03",
  "updatedAt": "2026-02-03"
}
```

### 4. PRD 생성 (필요 시)

- `main.md`의 결정 사항을 기반으로 PRD 작성
- `.taskmaster/docs/<topic-slug>.prd.md` 생성
- `state.json`의 `relatedPrd` 필드에 경로 기록

### 5. 문서화 확인

**자동 체크:**
- [ ] `_docs/` 디렉토리에 관련 문서 존재?
- [ ] `reports/` 디렉토리에 리포트 존재?
- [ ] README 업데이트 필요? (사용자에게 알림)

### 6. 아카이브 또는 Deferred 이동

**완료 시 (아카이브):**
```bash
mv .claude/initiatives/active/{topic-slug} .claude/initiatives/archived/{topic-slug}
```

**Deferred 이동 시:**
```bash
mv .claude/initiatives/active/{topic-slug} .claude/initiatives/deferred/{topic-slug}
```

**Deferred Index 갱신 (deferred 이동 시 필수):**
- `deferred/index.json` 읽기
- 새 initiative 항목 추가 (topic, title, status, phase, blockedBy, blockedReason, owner, nextAction, resumable, progress)
- `resumable` 판단: AI owner subtopic 중 진행 가능한 것이 있으면 `true`
- `blockedReason`: 왜 deferred인지 한 줄 요약
- `updatedAt` 갱신
- `deferred/index.json` 저장

### 7. Git Commit (자동)

**커밋 메시지 템플릿:**
```
docs(initiative): Complete {topic-slug}

Summary:
- {total} subtopics completed ({done} done, {deferred} deferred)
- Duration: {start_date} ~ {end_date}

Achievements:
- {key achievement 1}
- {key achievement 2}

Files:
- {changed_file_count} files modified
- {commit_count} commits

Initiative: {topic-slug}
Status: Archived

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

### 8. 회고 트리거 (자동) ⚠️ CRITICAL - MUST EXECUTE

**CRITICAL**: Git commit 완료 후 **반드시** 다음을 실행해야 합니다:

```bash
/retrospect-and-clear --initiative {topic-slug}
```

**트리거 조건 (하나라도 만족하면 실행):**
- Initiative에 3개 이상의 subtopic이 있는 경우
- `priority: "high"` 또는 `"critical"` subtopic이 1개 이상 완료
- 다중 세션 진행 (createdAt과 completedAt 날짜가 다름)

**실행 내용:**
- Triple Retrospective 수행 (Part 1: Subject, Part 2: Agent, Part 3: User Collaboration)
- Retrospective 문서 생성: `retrospective.md`
- Prompt improvements 기록: `_meta/prompt-improvements/`
- User patterns 업데이트: `_meta/user-patterns/`
- Decisions 기록: `_meta/decisions/` (필요 시)
- Clear 여부 사용자에게 확인
- 회고 완료 후 git commit

**중요**: 회고는 선택사항이 아닙니다. 트리거 조건을 만족하면 **반드시 실행**해야 합니다.

## 예시
```
/initiative:complete payment-strategy
```

## 결과

```
✅ Initiative 완료: payment-strategy

🔍 검증 완료:
   - AI 작업: 7/7 완료
   - Human 작업: 3/3 완료

📝 자동 업데이트:
   ✅ main.md 업데이트 (Subtopics 테이블, 결정 사항, 성과/통계, 히스토리)
   ✅ state.json 업데이트 (status: completed, completedAt: 2026-02-03)

📊 최종 통계:
   - 총 Subtopics: 10개
   - 완료: 10개 (🤖 AI: 7개 + 👤 Human: 3개)
   - 연기: 0개
   - 기간: 2026-01-20 ~ 2026-02-03 (14일)
   - 커밋: 12개
   - 변경 파일: 25개

📄 생성된 문서:
   - PRD: .taskmaster/docs/payment-strategy.prd.md
   - Report: reports/executive-summary.md

📁 아카이브: .claude/initiatives/archived/payment-strategy/

🔄 Git 커밋:
   ✅ docs(initiative): Complete payment-strategy

🎯 회고 시작: /retrospect-and-clear --initiative payment-strategy
   ✅ Part 1: Subject Retrospective 완료 (5 gaps 발견)
   ✅ Part 2: Agent Self Retrospective 완료 (3 prompt improvements)
   ✅ Part 3: User Collaboration Retrospective 완료 (2 patterns 학습)

💾 저장 완료:
   ✅ retrospective.md
   ✅ prompt-improvements/ 업데이트
   ✅ user-patterns/ 업데이트
   ✅ decisions/ 기록

🔄 Context Clear?
   Context 사용량: 87%
   Clear 권장합니다. 실행하시겠습니까? (Y/n)
```

## 부분 완료

일부 subtopic만 먼저 완료할 경우:

```
/initiative:execute <topic-slug> --partial --subtopics=01,02,03
```

**동작:**
1. 선택된 subtopic만 PRD 생성 (`{topic-slug}-phase-{n}.prd.md`)
2. `task-master parse-prd --tag={tag}` 실행
3. Initiative status: `implementation` (완료 아님)
4. 남은 subtopic 계속 진행

## 체크리스트

완료 전 확인 사항:

- [ ] 모든 AI 작업 완료
- [ ] Human 작업 완료 또는 연기 처리
- [ ] 검증(QA) 통과
- [ ] 문서화 완료
- [ ] (선택) Report 작성

## 주의사항

- Human 작업이 남아있으면 완료 불가 (연기 처리 필요)
- 연기된 작업은 새 Initiative로 분리 권장
- 아카이브 후에도 폴더 접근 가능 (`.claude/initiatives/archived/`)
- 자동화 실패 시 수동 단계로 폴백 (사용자에게 안내)

---

## 자동화 구현 가이드 (Agent용)

### A. 검증 자동화

```typescript
// 1. state.json 읽기
const stateJson = await readJson(`${initiativePath}/state.json`)

// 2. Subtopic 검증
const incomplete = stateJson.subtopics.filter(s => {
  if (s.owner === 'ai') return s.status !== 'done'
  if (s.owner === 'human') return !['done', 'deferred'].includes(s.status)
  return false
})

if (incomplete.length > 0) {
  throw new Error(`❌ 미완료 작업: ${incomplete.map(s => s.title).join(', ')}`)
}
```

### B. main.md 업데이트 자동화

```typescript
// 1. Subtopics 테이블 업데이트
const tableRegex = /## 4\. 세부 주제.*?\n(.*?)\n\n/s
// 각 행에서 status 컬럼 업데이트

// 2. 결정 사항 추출
const decisions = await Promise.all(
  stateJson.subtopics.map(async (s) => {
    const subtopicFile = `${initiativePath}/subtopics/${s.slug}.md`
    const content = await readFile(subtopicFile)
    const decision = extractSection(content, '## 결정')
    return { id: s.id, title: s.title, decision, date: s.updatedAt }
  })
)

// 3. 성과/통계 계산
const stats = {
  total: stateJson.subtopics.length,
  done: stateJson.subtopics.filter(s => s.status === 'done').length,
  deferred: stateJson.subtopics.filter(s => s.status === 'deferred').length,
  aiDone: stateJson.subtopics.filter(s => s.owner === 'ai' && s.status === 'done').length,
  humanDone: stateJson.subtopics.filter(s => s.owner === 'human' && s.status === 'done').length,
  duration: calculateDuration(stateJson.createdAt, new Date())
}

// 4. 히스토리 추가
const historyEntry = `- **${today}**: Initiative 완료 및 아카이브\n`
```

### C. 회고 자동 트리거

```typescript
const shouldTriggerRetrospective = (stateJson: InitiativeState): boolean => {
  // 조건 1: 3개 이상의 subtopic
  if (stateJson.subtopics.length >= 3) return true

  // 조건 2: critical priority subtopic이 1개 이상 완료
  const criticalDone = stateJson.subtopics.filter(
    s => s.priority === 'critical' && s.status === 'done'
  ).length
  if (criticalDone >= 1) return true

  return false
}

if (shouldTriggerRetrospective(stateJson)) {
  // architect-advisor agent 호출
  await invokeAgent('architect-advisor', {
    task: 'retrospective',
    initiativePath,
    stateJson
  })
}
```

### D. Git Commit 자동화

```typescript
// 1. 커밋 메시지 생성
const commitMessage = `
docs(initiative): Complete ${topicSlug}

Summary:
- ${stats.total} subtopics completed (${stats.done} done, ${stats.deferred} deferred)
- Duration: ${stateJson.createdAt} ~ ${today}

Achievements:
${achievements.map(a => `- ${a}`).join('\n')}

Files:
- ${changedFileCount} files modified
- ${commitCount} commits

Initiative: ${topicSlug}
Status: Archived

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
`.trim()

// 2. Git 작업
await bash(`
  git add .claude/initiatives/archived/${topicSlug}
  git commit -m "${commitMessage}"
`)
```

### E. 에러 처리

```typescript
try {
  // 자동화 실행
  await autoCompleteInitiative(topicSlug)
} catch (error) {
  console.warn('⚠️ 자동화 실패, 수동 모드로 폴백')
  console.log('다음 단계를 수동으로 진행하세요:')
  console.log('1. main.md 업데이트')
  console.log('2. state.json 업데이트')
  console.log('3. 아카이브 이동')
  console.log('4. Git 커밋')
  throw error
}
```

---

## 변경 이력

- **2026-02-03**: 자동화 구현 (Priority 1 from retrospective)
  - main.md 자동 업데이트
  - state.json 자동 업데이트
  - 회고 자동 트리거
  - Git 자동 커밋
- **2026-01-XX**: 초기 버전

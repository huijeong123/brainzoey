# Agent Knowledge Base

> **Last Updated**: 2026-02-04

---

## 🎯 Purpose

Agent별 **실행 지침**을 관리하는 영역입니다.

### Knowledge vs _knowledge

| 영역 | 내용 | 예시 |
|------|------|------|
| `knowledge/` | 팩트, 데이터, 분석 결과 (What/Why) | 리서치 결과, 참고 자료 |
| `agents/_knowledge/` | 실행 가이드, 체크리스트, 패턴 (How) | 토큰 네이밍 규칙, 검토 체크리스트 |

**차이점**:
- `knowledge/`: 재활용 가능한 지식 (Initiative 완료 시 자동 추출)
- `agents/_knowledge/`: Agent 행동 지침 (필요 시 수동 추가)

---

## 📂 Structure

```
agents/_knowledge/
├── README.md                 # 이 문서
├── design-system/            # Design System Expert 지식
│   ├── token-guidelines.md
│   ├── component-patterns.md
│   ├── temp-review-checklist.md
│   └── decision-history.md
├── architecture/             # Architect Advisor 지식
│   ├── scalability-patterns.md
│   ├── context-optimization.md
│   └── tech-stack-decisions.md
├── ux/                       # UX Expert 지식
│   ├── journey-patterns.md
│   └── gamification-mechanics.md
├── content/                  # Content Strategist 지식
│   ├── seo-guidelines.md
│   └── tarot-content-patterns.md
├── product/                  # Product Strategist 지식
│   ├── prioritization-framework.md
│   └── user-personas.md
└── shared/                   # 공통 지식
    └── project-conventions.md
```

---

## 🔗 How Agents Reference

각 Agent 정의 파일 (`agents/{name}.md`)에서 참조합니다.

### Example: design-system-expert.md

```markdown
# Design System Expert Agent

## Knowledge Base

Refer to these documents before acting:
- [Token Guidelines](./_knowledge/design-system/token-guidelines.md)
- [Component Patterns](./_knowledge/design-system/component-patterns.md)
- [Temp Review Checklist](./_knowledge/design-system/temp-review-checklist.md)

## When to Consult

| Task | Knowledge File |
|------|----------------|
| Proposing new token | token-guidelines.md |
| Reviewing temp token | temp-review-checklist.md |
| Designing component | component-patterns.md |
```

---

## 🔄 Update Protocol

### When to Update

**Triggers:**
- Initiative 완료 시 (자동 제안)
- 새로운 패턴 발견 시 (수동)
- Agent 행동 개선 필요 시 (수동)

**Process:**
1. `agents/_knowledge/[domain]/[topic].md` 생성/수정
2. 해당 Agent 정의 파일에 reference 추가
3. Initiative의 `reports/` 폴더에 변경 이력 기록

### Example: Initiative 완료 시

```bash
# Initiative 완료 후
/initiative:complete design-system-improvement

# 자동 수행:
1. research/ → knowledge/ 이동 (기존 프로세스)
2. 실행 가이드 추출 여부 판단:
   - "Temp 검토 체크리스트" 발견
   → agents/_knowledge/design-system/temp-review-checklist.md 생성 제안
```

---

## 📚 Current Knowledge Files

### Design System (design-system/)

**계획된 파일:**
- `token-guidelines.md` - 토큰 네이밍, 일관성 체크 규칙
- `component-patterns.md` - 컴포넌트 설계 패턴
- `temp-review-checklist.md` - Temp 영역 검토 체크리스트
- `decision-history.md` - 주요 디자인 결정 히스토리

**사용 시점:**
- 새 토큰/컴포넌트 제안 시
- Temp → Production 검토 시
- 코드 리뷰 시

### Other Domains

**향후 추가 예정:**
- Architecture (Architect Advisor)
- UX (UX Expert)
- Content (Content Strategist)
- Product (Product Strategist)

---

## 🎯 Benefits

### For Agents
- 일관된 결정 기준
- 과거 사례 참조
- 빠른 컨텍스트 로딩

### For Developers
- Agent 행동 예측 가능
- 커스터마이징 용이
- 지식 축적 가시화

---

_See also: [Agent Knowledge Structure Design](../../initiatives/active/design-system-improvement/subtopics/06-agent-knowledge-structure.md)_

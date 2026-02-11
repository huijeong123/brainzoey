# Temp Review Checklist

> **Owner:** design-system-expert
> **Last Updated:** 2026-02-04

---

## 🎯 Purpose

Temp 영역의 토큰/컴포넌트를 Production 디자인 시스템에 편입할지 결정하기 위한 체크리스트.

---

## 📋 Token Review Checklist

### Phase 1: Basic Requirements ✅

- [ ] **재사용성**: 3회 이상 사용되었는가?
- [ ] **사용 범위**: 2개 이상 feature에서 사용되는가?
- [ ] **네이밍**: `--{category}-{subcategory}-{name}` 패턴을 따르는가?

### Phase 2: Design Consistency ✅

- [ ] **일관성**: 기존 디자인 시스템과 조화로운가?
  - Gold palette: Klimt-inspired 톤 유지?
  - Background hierarchy: deep-night → midnight → twilight → dusk 순서?
  - Suit colors: 4원소 + Major Arcana 의미 부합?

- [ ] **중복 방지**: 기존 토큰과 중복되지 않는가?
  - RGB 색상 거리 5% 이상 차이?
  - 유사 토큰 있으면 재사용 권장

### Phase 3: Documentation ✅

- [ ] **메타데이터**: 모든 필수 필드 포함?
  ```json
  {
    "$value": "...",
    "$type": "...",
    "$description": "...",
    "$proposedBy": "...",
    "$proposedDate": "...",
    "$usedBy": [...]
  }
  ```

- [ ] **사용 예시**: 최소 1개 이상 코드 예시 포함?

### Phase 4: Technical Validation ✅

- [ ] **Tailwind 호환성**: @theme 블록에 추가 가능한가?
- [ ] **타입 안전성**: W3C Design Token 포맷 준수?
- [ ] **성능 영향**: CSS 변수 추가로 인한 성능 저하 없는가?

---

## 📋 Component Review Checklist

### Phase 1: Basic Requirements ✅

- [ ] **재사용성**: 3회 이상 사용되었는가?
- [ ] **사용 범위**: 2개 이상 route에서 사용되는가?
- [ ] **Props 안정성**: API 변경 없이 1 sprint 이상 운영되었는가?

### Phase 2: Code Quality ✅

- [ ] **타입 안전성**: TypeScript 타입 정의 완벽한가?
- [ ] **Props Interface**: Props가 명확하고 직관적인가?
- [ ] **기본값**: 합리적인 기본값 설정되어 있는가?
- [ ] **에러 처리**: Edge case 처리되었는가?

### Phase 3: Design System Consistency ✅

- [ ] **토큰 사용**: 하드코딩 없이 디자인 토큰만 사용하는가?
- [ ] **네이밍 일관성**: 기존 컴포넌트 네이밍 패턴 따르는가?
  - `widget-container`, `tarot-card`, `mobile-container` 등
- [ ] **스타일 패턴**: 기존 컴포넌트와 유사한 패턴 사용하는가?

### Phase 4: Documentation ✅

- [ ] **JSDoc**: 컴포넌트 설명, Props 설명 포함?
  ```tsx
  /**
   * Widget container with variants
   * @param variant - Visual variant (default | gold | mystical)
   */
  ```
- [ ] **사용 예시**: 최소 1개 코드 예시 포함?
- [ ] **Registry 등록**: `component-registry.json`에 메타데이터 포함?

### Phase 5: Testing (선택적) 🔲

- [ ] **Unit test**: 주요 기능 테스트 작성?
- [ ] **Visual regression**: Storybook 스토리 작성?

---

## 🔍 Common Rejection Reasons

### 토큰

1. **중복 토큰**
   - 예: 기존 `--color-gold-antique`와 2% 차이만 나는 새 gold 토큰
   - 해결: 기존 토큰 재사용

2. **일회성 사용**
   - 예: 단 1개 feature에서만 사용
   - 해결: Feature-specific 변수로 유지, 편입 안 함

3. **네이밍 불일치**
   - 예: `--newGold` (camelCase), `--color_gold` (underscore)
   - 해결: 네이밍 규칙 준수하도록 수정

### 컴포넌트

1. **과도한 특수화**
   - 예: `user-profile-specific-button` (너무 specific)
   - 해결: 일반화하거나 Feature 내 유지

2. **불안정한 API**
   - 예: Props가 매주 변경됨
   - 해결: API 안정화 후 재검토

3. **하드코딩 존재**
   - 예: `style={{ color: '#C4A962' }}`
   - 해결: 모든 하드코딩 제거 후 재검토

---

## ✅ Approval Process

### Step 1: Automated Checks

```bash
# 토큰 중복 체크
npm run tokens:check-duplicates _temp/new-tokens.json

# 네이밍 규칙 체크
npm run tokens:validate-naming _temp/new-tokens.json

# 컴포넌트 하드코딩 체크
npm run lint:hardcoding _components/_temp/
```

### Step 2: Manual Review

**검토자:** design-system-expert agent

**기준:**
- 위 체크리스트 모두 통과
- 디자인 의도 명확
- 장기적 유지보수 가능성

### Step 3: Decision

**결과:**
- ✅ **Approve**: Phase 4 (Production 편입) 진행
- ⚠️ **Revise**: 수정 후 재검토 (구체적 피드백 제공)
- ❌ **Reject**: Feature-specific으로 유지 (편입 안 함)

---

## 📊 Review History Template

```markdown
## Review: [Token/Component Name]

**Date:** 2026-02-04
**Reviewer:** design-system-expert
**Decision:** ✅ Approve / ⚠️ Revise / ❌ Reject

### Checklist Results
- [x] 재사용성
- [x] 일관성
- [ ] 중복 방지 - 기존 `--color-gold-warm`과 유사

### Feedback
- `--color-gold-bright` 제안 토큰은 기존 `--color-gold-warm`과 RGB 거리 3%만 차이남
- 기존 토큰 재사용 권장

### Action Items
- [ ] `--color-gold-warm` 사용으로 변경
- [ ] _temp/ 파일 삭제
```

---

## 🔄 Post-Approval Tasks

### 토큰

1. `_temp/new-tokens.json` → `design-tokens.json` 병합
2. `globals.css` @theme 블록 업데이트
3. `token-index.json` 업데이트
4. `_temp/` 파일 삭제
5. CHANGELOG.md 업데이트

### 컴포넌트

1. `_temp/[name].tsx` → `_components/[category]/[name].tsx` 이동
2. `component-registry.json` 업데이트 (`status: "stable"`)
3. Import 경로 일괄 변경
4. `_temp/` 파일 삭제
5. CHANGELOG.md 업데이트

---

_See also:_
- [Token Guidelines](./token-guidelines.md)
- [Temp to Production Workflow](../../../.claude/initiatives/active/design-system-improvement/subtopics/05-temp-to-production-workflow.md)

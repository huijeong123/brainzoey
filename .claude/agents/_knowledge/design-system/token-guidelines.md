# Token Guidelines

> **Owner:** design-system-expert
> **Last Updated:** 2026-02-04

---

## 🎯 Purpose

디자인 토큰 생성, 사용, 검토 시 따라야 할 규칙과 가이드라인.

---

## 📏 Naming Convention

### Pattern

```
--{category}-{subcategory}-{name}-{variant?}
```

### Examples

**✅ Good:**
```css
--color-background-deep-night
--color-gold-antique
--shadow-gold-glow
--spacing-widget-padding
--font-family-display
```

**❌ Bad:**
```css
--blue               /* 너무 일반적 */
--color-new-1        /* 의미 불명확 */
--background         /* category 누락 */
--gold-color         /* 순서 잘못됨 */
```

### Category Prefixes

| Category | Prefix | Example |
|----------|--------|---------|
| Color | `--color-` | `--color-gold-antique` |
| Typography | `--font-` | `--font-size-base` |
| Spacing | `--spacing-` | `--spacing-4` |
| Shadow | `--shadow-` | `--shadow-card` |
| Border | `--border-` | `--border-radius-lg` |
| Animation | `--duration-`, `--easing-` | `--duration-fast` |
| Card-specific | `--card-` | `--card-rotate-max` |

---

## 🎨 Color Token Guidelines

### Background Colors

**Hierarchy:**
- `deep-night` (가장 어두운 배경)
- `midnight` (카드/패널 배경)
- `twilight` (hover 배경)
- `dusk` (selected/elevated)

**Usage:**
```tsx
// ✅ Correct
className="bg-background-midnight"

// ❌ Wrong
style={{ backgroundColor: '#14141F' }}  // 하드코딩!
```

### Gold Tokens

**Variants:**
- `antique` - Primary gold (#C4A962)
- `warm` - Hover state (#D4B96C)
- `pale` - Border/highlight (#E8D9A0)
- `rich` - Muted/inactive (#8B7355)

**Context:**
- Klimt-inspired gold palette
- 주로 accent, highlight에 사용
- 과도한 사용 지양 (sacred feeling 유지)

### Suit Colors

**Element Mapping:**
- Wands (Fire) → Amber (#F59E0B)
- Cups (Water) → Sapphire (#3B82F6)
- Swords (Air) → Amethyst (#8B5CF6)
- Pentacles (Earth) → Emerald (#10B981)
- Major Arcana → Gold (#C4A962)

**Usage:**
```tsx
// ✅ Semantic usage
<div className="bg-suit-wands">  // Fire element card
```

---

## 🔍 Consistency Checks

### 중복 토큰 확인

**원칙:** 기존 토큰과 5% 이상 색상 차이가 없으면 중복으로 간주

**체크 방법:**
1. `token-index.json` 검색
2. 유사 색상 확인 (RGB 거리 계산)
3. 5% 미만 차이면 기존 토큰 재사용

### Hardcoding 금지

**❌ 절대 금지:**
```tsx
// Inline color values
style={{ backgroundColor: '#14141F' }}
style={{ boxShadow: '0 0 30px rgba(196, 169, 98, 0.6)' }}

// Magic numbers
style={{ padding: '24px', gap: '16px' }}
```

**✅ 토큰 사용:**
```tsx
// Tailwind classes (권장)
className="bg-background-midnight shadow-gold-glow p-6 gap-4"

// CSS variables (필요 시)
style={{ backgroundColor: 'var(--color-background-midnight)' }}
```

---

## 📦 Tailwind Integration

### @theme Block

**위치:** `globals.css`

```css
@theme {
  /* 모든 디자인 토큰은 여기에 정의 */
  --color-gold-antique: #C4A962;
  --shadow-card: 0 20px 40px rgba(0, 0, 0, 0.4);
}
```

**자동 생성:**
- `bg-gold-antique`
- `text-gold-antique`
- `border-gold-antique`
- `shadow-card`

### CSS Variable Naming

**Tailwind v4 규칙:**
- Color tokens: `--color-{name}` → `bg-{name}`, `text-{name}`
- Shadow tokens: `--shadow-{name}` → `shadow-{name}`
- Spacing: `--spacing-{n}` → `p-{n}`, `m-{n}`

---

## 🚫 Common Mistakes

### 1. 하드코딩된 색상

**발견:**
```tsx
// widget-container.tsx (수정됨)
boxShadow: '0 0 40px rgba(139, 92, 246, 0.6)'  // ❌
```

**수정:**
```tsx
boxShadow: 'var(--shadow-tarot-purple-glow)'  // ✅
```

### 2. 토큰 없는 새 색상

**잘못된 접근:**
```tsx
// ❌ globals.css에 바로 추가
@theme {
  --color-new-feature-blue: #3B82F6;
}
```

**올바른 접근:**
```json
// ✅ _temp/new-tokens.json에 먼저 추가
{
  "color": {
    "new-feature-blue": {
      "$value": "#3B82F6",
      "$status": "temp",
      "$proposedBy": "feature/xxx"
    }
  }
}
```

### 3. 네이밍 불일치

**❌ Bad:**
```css
--tarot-gold        /* prefix 누락 */
--goldColor         /* camelCase */
--color_gold        /* underscore */
```

**✅ Good:**
```css
--color-gold-antique
--shadow-gold-glow
--border-gold
```

---

## 📊 Token Usage Metrics

**목표:** 95% 이상 토큰 사용률

**현재 (2026-02-04):**
- 전체 컴포넌트 토큰 사용률: 91%
- 하드코딩 발견: 3건 (수정 완료)
- Temp 토큰: 0건

**추적 방법:**
1. Grep으로 하드코딩 패턴 검색
2. 컴포넌트별 토큰 사용 분석
3. 정기적 auditing (월 1회)

---

## 🔄 Update Protocol

### 새 토큰 추가

1. `_temp/` 영역에서 시작
2. Feature 내 3회 이상 사용 검증
3. Review 통과 시 `design-tokens.json` 편입
4. `token-index.json` 업데이트

### 기존 토큰 수정

**주의:** Breaking change 가능성 높음

**절차:**
1. 모든 사용처 파악 (`token-index.json` → `usedBy`)
2. 영향 범위 분석
3. 점진적 마이그레이션 (새 토큰 + deprecated)

---

_See also:_
- [design-tokens.json](../../../src/app/tarot/_design/tokens/design-tokens.json)
- [token-index.json](../../../src/app/tarot/_design/tokens/token-index.json)
- [Temp Review Checklist](./temp-review-checklist.md)

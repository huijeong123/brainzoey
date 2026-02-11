# Subtopic 03: 레이아웃 & 반응형 전략

**상태**: decided ✅
**담당**: AI
**우선순위**: HIGH
**결정일**: 2026-01-24
**결정**: Option A - 완전 별도 레이아웃 + 디자인 시스템 공유

---

## 리서치 결과 요약

### 현재 타로 서비스 레이아웃

| 특징 | 현재 구현 |
|------|----------|
| 데스크톱 | 430px 모바일 컨테이너 고정 |
| GNB | 항상 하단 |
| 헤더 | 컨테이너 내부 sticky |
| PromoSection | xl+ 좌측에만 표시 |

### Arcana 요구사항

| 특징 | 요구사항 |
|------|----------|
| 데스크톱 | 전체 너비 활용 |
| GNB | 모바일:하단, 데스크톱:상단 |
| 헤더 | 반응형 통합 |
| 콘텐츠 | 최대 너비 제한 (읽기 편의) |

---

## 설계 옵션

### Option A: 완전 별도 레이아웃 ⭐ 권장

타로 서비스와 완전히 독립된 레이아웃 시스템.

```
src/app/tarot/arcana/
├── layout.tsx              # Arcana 전용 레이아웃
├── _components/
│   └── layout/
│       ├── arcana-layout.tsx
│       ├── arcana-header.tsx      # 반응형 헤더
│       ├── arcana-mobile-nav.tsx  # 모바일 하단 GNB
│       └── arcana-container.tsx   # 콘텐츠 컨테이너
```

**장점**:
- 완전한 자유도
- 타로 서비스에 영향 없음
- 콘텐츠 플랫폼에 최적화

**단점**:
- 코드 중복 일부 발생

### Option B: 기존 레이아웃 확장

AppShell에 mode prop 추가하여 분기.

```tsx
<AppShell mode="arcana">
  {/* 전체 너비 + 반응형 GNB */}
</AppShell>
```

**장점**:
- 코드 재사용

**단점**:
- 복잡도 증가
- 기존 코드 영향

### Option C: 공통 컴포넌트 추출

공통 요소만 추출하고 레이아웃은 별도.

```
shared/components/layout/
├── scroll-container.tsx    # 스크롤 격리
├── modal-portal.tsx        # 모달 포털
└── nav-visibility.tsx      # 표시/숨김 로직

app/tarot/arcana/_components/layout/
├── arcana-layout.tsx       # Arcana 전용
└── ...
```

---

## 권장 설계 (Option A)

### 브레이크포인트 전략

```
< 768px (md 미만): 모바일
├── 하단 GNB
├── 전체 화면 콘텐츠
└── 상단에 간소화 헤더

≥ 768px (md 이상): 데스크톱
├── 상단 헤더 + GNB 통합
├── 최대 너비 제한 (1200px)
└── 사이드바 옵션
```

### 레이아웃 구조

#### 모바일 (< 768px)
```
┌─────────────────────────┐
│  Header (로고/검색)     │
├─────────────────────────┤
│                         │
│      Content Area       │
│      (스크롤)           │
│                         │
├─────────────────────────┤
│     Bottom GNB          │
│ [홈][카드][가이드][My]  │
└─────────────────────────┘
```

#### 데스크톱 (≥ 768px)
```
┌────────────────────────────────────────────────────┐
│  Logo  │  홈  카드  가이드  커뮤니티  │  검색  My  │
├────────────────────────────────────────────────────┤
│                                                    │
│              Content Area (max-w-5xl)              │
│                                                    │
│   ┌─────────────────────┐  ┌─────────────────┐    │
│   │    Main Content     │  │    Sidebar      │    │
│   │    (콘텐츠/피드)    │  │   (옵션)        │    │
│   └─────────────────────┘  └─────────────────┘    │
│                                                    │
└────────────────────────────────────────────────────┘
```

### 컴포넌트 설계

#### ArcanaLayout
```tsx
export function ArcanaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-tarot-bg-deep">
      {/* 데스크톱 헤더 */}
      <ArcanaHeader className="hidden md:block" />

      {/* 모바일 헤더 */}
      <ArcanaMobileHeader className="md:hidden" />

      {/* 메인 콘텐츠 */}
      <main className="pb-16 md:pb-0">
        <div className="max-w-5xl mx-auto px-4">
          {children}
        </div>
      </main>

      {/* 모바일 하단 GNB */}
      <ArcanaMobileNav className="md:hidden" />
    </div>
  )
}
```

#### ArcanaHeader (데스크톱)
```tsx
export function ArcanaHeader() {
  return (
    <header className="sticky top-0 z-50 bg-tarot-bg-midnight/80 backdrop-blur-xl border-b border-tarot-gold/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* 좌측: 로고 */}
          <Link href="/tarot/arcana" className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-tarot-gold" />
            <span className="font-tarot-display text-xl">Arcana</span>
          </Link>

          {/* 중앙: GNB */}
          <nav className="flex items-center gap-8">
            <NavLink href="/tarot/arcana">홈</NavLink>
            <NavLink href="/tarot/arcana/cards">카드</NavLink>
            <NavLink href="/tarot/arcana/spreads">스프레드</NavLink>
            <NavLink href="/tarot/arcana/guides">가이드</NavLink>
          </nav>

          {/* 우측: 검색/프로필 */}
          <div className="flex items-center gap-4">
            <SearchButton />
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  )
}
```

#### ArcanaMobileNav (모바일 하단)
```tsx
const NAV_ITEMS = [
  { href: '/tarot/arcana', icon: Home, label: '홈' },
  { href: '/tarot/arcana/cards', icon: Layers, label: '카드' },
  { href: '/tarot/arcana/guides', icon: BookOpen, label: '가이드' },
  { href: '/tarot/arcana/my', icon: User, label: 'My' },
]

export function ArcanaMobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-tarot-bg-midnight/80 backdrop-blur-xl border-t border-tarot-gold/10 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-14">
        {NAV_ITEMS.map(item => (
          <NavItem key={item.href} {...item} />
        ))}
      </div>
    </nav>
  )
}
```

### 공유 코드 활용

```typescript
// 디자인 토큰 - 그대로 사용
className="bg-tarot-bg-deep text-tarot-text"

// 인증 - 그대로 사용
const { user, isAuthenticated } = useTarotAuth()

// 애니메이션 - 그대로 사용
import { SPRING, bottomNavVariants } from '@/tarot/_lib/animations'
```

---

## 콘텐츠 레이아웃 패턴

### 카드 상세 페이지
```tsx
// 모바일: 단일 컬럼
// 데스크톱: 2컬럼 (카드 이미지 + 콘텐츠)
<div className="grid md:grid-cols-[300px_1fr] gap-8">
  <CardImage />
  <CardContent />
</div>
```

### 카드 목록 페이지
```tsx
// 모바일: 2컬럼
// 데스크톱: 4컬럼
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
  {cards.map(card => <CardThumbnail key={card.id} />)}
</div>
```

### 가이드 콘텐츠
```tsx
// 모바일: 전체 너비
// 데스크톱: prose 최대 너비 + 사이드 TOC
<div className="flex gap-8">
  <article className="prose prose-tarot max-w-none flex-1">
    {content}
  </article>
  <aside className="hidden lg:block w-64">
    <TableOfContents />
  </aside>
</div>
```

---

## 결정 사항

### 채택: Option A - 완전 별도 레이아웃 + 디자인 시스템 공유

| 항목 | 결정 |
|------|------|
| 레이아웃 구조 | 완전 별도 (`arcana/layout.tsx`) |
| 브레이크포인트 | 768px (md) 기준 |
| 콘텐츠 최대 너비 | 1280px (max-w-5xl) |
| 사이드바 | 없음 (MVP) |

### 디자인 시스템 공유 범위

**공유 (tarot과 동일)**:
```typescript
// 1. 디자인 토큰 (@theme) - globals.css
bg-tarot-bg-deep, bg-tarot-bg-midnight
text-tarot-text, text-tarot-gold
border-tarot-gold, shadow-tarot-card

// 2. 폰트 시스템
font-tarot-sans (Pretendard)
font-tarot-display (Noto Serif KR)

// 3. 애니메이션 variants
import { SPRING, DURATION } from '@/tarot/_lib/animations'

// 4. 공통 UI 컴포넌트 (필요시)
Button, Input, Modal 등 (shadcn 기반)
```

**별도 구현 (Arcana 전용)**:
```
arcana/_components/layout/
├── arcana-layout.tsx       # 반응형 레이아웃
├── arcana-header.tsx       # 데스크톱 헤더+GNB
├── arcana-mobile-header.tsx
├── arcana-mobile-nav.tsx   # 모바일 하단 GNB
└── arcana-container.tsx    # 콘텐츠 래퍼
```

### 구현 가이드

#### 디자인 토큰 사용
```tsx
// ✅ 올바른 사용 - tarot 토큰 그대로
<div className="bg-tarot-bg-deep text-tarot-text">
  <h1 className="text-tarot-gold font-tarot-display">Arcana</h1>
</div>

// ❌ 피해야 할 사용 - 하드코딩
<div style={{ background: '#0D0B1A' }}>
```

#### 레이아웃 분리
```tsx
// arcana/layout.tsx
import '@/app/globals.css'  // 디자인 토큰 포함

export default function ArcanaLayout({ children }) {
  return (
    <div className="min-h-screen bg-tarot-bg-deep">
      <ArcanaHeader className="hidden md:block" />
      <ArcanaMobileHeader className="md:hidden" />
      <main className="pb-16 md:pb-0">{children}</main>
      <ArcanaMobileNav className="md:hidden" />
    </div>
  )
}
```

#### 공통 훅 재사용
```typescript
// 인증 - 그대로 사용
import { useTarotAuth } from '@/tarot/_lib/hooks/use-tarot-auth'

// 카드 데이터 - 그대로 사용
import { getCardById } from '@/tarot/_data/cards'
```

---

## 관련 문서

- [레이아웃 시스템 분석](../research/internal/04-layout-system-analysis.md)
- [Tossfeed 분석](../research/external/01-tossfeed-analysis.md)

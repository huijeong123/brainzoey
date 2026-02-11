# Subtopic 05: Docs 스타일 레이아웃

**상태**: research 📋
**담당**: Human + AI
**우선순위**: HIGH
**생성일**: 2026-01-24

---

## 배경

사용자가 Next.js Docs 스타일의 문서 레이아웃을 Arcana 콘텐츠에 적용하고자 함.

### 레퍼런스
- [Next.js Docs](https://nextjs.org/docs)
- 기존 `/app/contents/` 구현 (Notion CMS 기반, 참고용)

---

## 제안된 구조

### 대분류 (Primary Navigation)
데스크톱 좌측 상단에서 선택하는 큰 카테고리:

| ID | 이름 | 설명 |
|----|------|------|
| `spreads` | 스프레드 | 타로 배열법 가이드 |
| `basics` | 기초 | 타로 입문, 용어, 역사 |
| `reading-tips` | 리딩 팁 | 해석 테크닉, 직관 활용법 |

### 중분류 (Secondary Navigation - 사이드바)
대분류 선택 후 좌측 사이드바에 표시:

#### spreads 대분류 예시
```
스프레드
├── 원카드 (one-card)
│   ├── 기본 사용법
│   ├── 위치별 해석
│   └── 리딩 예시
├── 쓰리카드 (three-card)
│   ├── 기본 사용법
│   ├── 변형 스프레드들
│   └── 위치별 해석
├── 켈틱 크로스 (celtic-cross)
│   ├── 배열법
│   ├── 10개 위치 해석
│   └── 고급 해석법
├── 연애 스프레드 (relationship)
└── ⭐ Showroom (동적)        ← 서비스 내 리딩 사례 모음
    ├── 최신 리딩 (자동 수집)
    └── 추천 리딩 (큐레이션)
```

### Showroom 컨셉
- 실제 서비스에서 진행된 리딩 사례를 자동/수동으로 수집
- 사용자 동의 하에 익명화하여 공개
- 각 스프레드별로 실제 해석 예시 제공
- 동적 콘텐츠 (Firestore 연동)

---

## URL 구조

```
/tarot/arcana/
├── docs/                           # Docs 스타일 콘텐츠 허브
│   ├── spreads/                    # 대분류: 스프레드
│   │   ├── one-card/               # 중분류: 원카드
│   │   │   ├── intro               # 소분류: 기본 사용법
│   │   │   ├── positions           # 위치별 해석
│   │   │   └── examples            # 리딩 예시
│   │   ├── celtic-cross/
│   │   └── showroom/               # 동적: 리딩 사례
│   │       ├── [readingId]         # 개별 사례
│   │       └── page.tsx            # 목록
│   ├── basics/                     # 대분류: 기초
│   │   ├── history/
│   │   ├── terminology/
│   │   └── how-to-start/
│   └── reading-tips/               # 대분류: 리딩 팁
│       ├── intuition/
│       └── context-reading/
└── cards/                          # 기존 카드 백과 (유지)
```

### 대안: docs 없이 flat 구조
```
/tarot/arcana/
├── spreads/                        # 스프레드 (바로)
├── basics/                         # 기초
├── tips/                           # 리딩 팁
└── cards/                          # 카드 백과
```

---

## 레이아웃 설계

### 데스크톱 (≥ 1024px)

```
┌──────────────────────────────────────────────────────────────────┐
│ Logo            [Spreads ▼] [Basics] [Tips]    🔍   [Cards] [My] │  ← 상단 헤더 + 대분류
├───────────────┬──────────────────────────────────────────────────┤
│               │                                                  │
│ 📂 원카드     │  # 원카드 스프레드                               │
│   기본 사용법 │                                                  │
│   위치별 해석 │  원카드 스프레드는 가장 기본적인...              │
│   리딩 예시   │                                                  │
│               │  ## 기본 사용법                                  │
│ 📂 쓰리카드   │  ...                                            │
│   ...         │                                                  │
│               │  ## 위치의 의미                                  │
│ 📂 켈틱크로스 │  ...                                            │
│               │                                                  │
│ ⭐ Showroom   │                                                  │
│               │                                                  │
├───────────────┴──────────────────────────────────────────────────┤
│                        [이전] [다음]                             │  ← 페이지 네비게이션
└──────────────────────────────────────────────────────────────────┘
         240px                          나머지 (max-w-3xl)
```

### 태블릿 (768px ~ 1023px)

```
┌──────────────────────────────────────────────┐
│ ☰ Logo      [대분류 드롭다운 ▼]    🔍   [My] │
├──────────────────────────────────────────────┤
│                                              │
│  # 원카드 스프레드                           │
│                                              │
│  ...                                         │
│                                              │
├──────────────────────────────────────────────┤
│           [이전] [다음]                      │
└──────────────────────────────────────────────┘
  ← ☰ 클릭 시 사이드바 오버레이
```

### 모바일 (< 768px)

```
┌─────────────────────────────┐
│ ☰  Arcana      🔍           │
├─────────────────────────────┤
│                             │
│ [Spreads] [Basics] [Tips]   │  ← 대분류 칩/탭
│                             │
│ # 원카드 스프레드           │
│                             │
│ ...                         │
│                             │
├─────────────────────────────┤
│   [🏠] [📚] [🃏] [👤]       │  ← 하단 GNB
└─────────────────────────────┘
  ← ☰ 클릭 시 사이드바 드로어
```

---

## 컴포넌트 구조

```
arcana/docs/
├── layout.tsx                      # Docs 전용 레이아웃
├── _components/
│   ├── docs-sidebar.tsx            # 좌측 사이드바 (중분류)
│   ├── docs-nav.tsx                # 대분류 네비게이션
│   ├── docs-breadcrumb.tsx         # 경로 표시
│   ├── docs-pagination.tsx         # 이전/다음
│   ├── docs-toc.tsx                # 목차 (옵션)
│   └── mobile-docs-drawer.tsx      # 모바일 드로어
├── _lib/
│   ├── docs-config.ts              # 대분류/중분류 구조 정의
│   └── get-docs-content.ts         # 콘텐츠 로더
└── [category]/                     # 대분류 동적 라우트
    └── [...slug]/                  # 중분류 + 소분류
        └── page.tsx
```

### docs-config.ts 예시

```typescript
export interface DocsCategory {
  id: string
  title: string
  titleKo: string
  icon: string
  sections: DocsSection[]
}

export interface DocsSection {
  id: string
  title: string
  items: DocsItem[]
}

export interface DocsItem {
  id: string
  title: string
  href: string
  badge?: 'new' | 'updated' | 'dynamic'
}

export const DOCS_CATEGORIES: DocsCategory[] = [
  {
    id: 'spreads',
    title: 'Spreads',
    titleKo: '스프레드',
    icon: '🎴',
    sections: [
      {
        id: 'one-card',
        title: '원카드',
        items: [
          { id: 'intro', title: '기본 사용법', href: '/tarot/arcana/docs/spreads/one-card/intro' },
          { id: 'positions', title: '위치별 해석', href: '/tarot/arcana/docs/spreads/one-card/positions' },
          { id: 'examples', title: '리딩 예시', href: '/tarot/arcana/docs/spreads/one-card/examples' },
        ]
      },
      {
        id: 'showroom',
        title: 'Showroom',
        items: [
          { id: 'latest', title: '최신 리딩', href: '/tarot/arcana/docs/spreads/showroom', badge: 'dynamic' },
        ]
      }
    ]
  },
  // ... basics, reading-tips
]
```

---

## 구현 단계

### Phase 1: 스프레드만 먼저 (MVP)
1. `/tarot/arcana/docs/` 레이아웃 구현
2. `spreads` 대분류만 구현
3. 원카드, 쓰리카드 중분류 콘텐츠
4. 정적 MD 콘텐츠

### Phase 2: 확장
1. `basics`, `reading-tips` 추가
2. Showroom 동적 콘텐츠 연동
3. 검색 기능

### Phase 3: 고도화
1. 버전 관리 (Last updated)
2. 피드백/투표 시스템
3. 관련 콘텐츠 추천

---

## 결정 필요 사항

### Human 결정 필요

1. **URL 구조**: `/arcana/docs/spreads/...` vs `/arcana/spreads/...` (flat)
2. **대분류 확정**: spreads, basics, reading-tips 맞는지?
3. **Showroom 범위**: MVP에 포함? 아니면 Phase 2?
4. **카드 백과 위치**: `/arcana/cards/`는 docs와 별개로 유지?

---

## 관련 문서

- [01-content-architecture.md](./01-content-architecture.md) - 콘텐츠 아키텍처
- [03-layout-responsive.md](./03-layout-responsive.md) - 기존 레이아웃 결정
- [Next.js Docs](https://nextjs.org/docs) - 레퍼런스

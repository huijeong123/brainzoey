# Tarot 프로젝트 구조 분석

**분석일**: 2026-01-24

## 1. 디렉토리 구조

```
src/app/tarot/
├── page.tsx              # 메인 (인증 분기)
├── layout.tsx            # 전체 레이아웃
├── home/                 # 로그인 사용자 홈
├── reading/              # 리딩 플로우
│   ├── new/              # 새 리딩
│   └── _lib/, _components/
├── records/              # 리딩 기록
│   └── [id]/
├── collection/           # 카드 컬렉션
├── my/                   # 마이페이지
│   └── luna/
├── shared/[shareId]/     # 공유 리딩
├── payment/              # 결제
├── showcase/             # 컴포넌트 쇼케이스
└── _components/, _lib/, _data/, _design/, _docs/
```

## 2. 카드 Key 시스템

### ID 형식
- **Major Arcana**: `major-00` ~ `major-21` (22장)
- **Minor Arcana**: `{suit}-{number}` (56장)
  - Wands: `wands-01` ~ `wands-14`
  - Cups: `cups-01` ~ `cups-14`
  - Swords: `swords-01` ~ `swords-14`
  - Pentacles: `pentacles-01` ~ `pentacles-14`

### 데이터 구조
```typescript
interface TarotCardData {
  id: string              // "00_fool"
  number: number
  suit: Suit
  name: { en: string, ko: string }
  image: { path: string, alt: string }
  meta: { element, astrology, keywords }
  meanings: {
    upright: { core, summary, message, points, soulMessage }
    reversed: { core, summary, message, points }
  }
  narrative: { imageDescription, reflectionQuestions, relatedCards, sources }
}
```

### 데이터 파일 위치
```
_docs/05-data/cards/
├── major/     (22 JSON)
├── wands/     (14 JSON)
├── cups/      (14 JSON)
├── swords/    (14 JSON)
└── pentacles/ (14 JSON)
```

## 3. 레이아웃 시스템

### 계층 구조
```
layout.tsx (Server Component)
└── AuthLayoutWrapper
    └── NavProvider
        └── LunaChargeProvider
            └── AppShell
                ├── PromoSection (데스크톱 좌측)
                ├── MobileContainer
                │   ├── Content (children)
                │   ├── TarotBottomNav (GNB)
                │   └── Modal Portal
                └── 우측 빈 영역
```

### AppShell 반응형
- **모바일 (< md)**: 전체 화면
- **태블릿 (md ~ lg)**: 중앙 정렬, 430px, 90vh
- **데스크톱 (xl ~)**: iPhone 프레임 + 프로모션

### MobileContainer
- body 고정 (`overflow: hidden`)
- 내부에서만 스크롤
- 모달 포털 제공 (`useMobileContainer()`)

## 4. 인증 시스템

### 이중 레이어
1. **Shared Auth (NextAuth)**: Kakao, Google, Apple
2. **Tarot Auth (Context)**: Firebase + 모달 제어 + Guest

### TarotAuthContext
```typescript
interface TarotAuthContextValue {
  user: TarotUser | null
  isAuthenticated: boolean
  isGuest: boolean
  firebase: UseFirebaseAuthResult
  showAuthModal: boolean
  openAuthModal(returnUrl?): void
  signInWith{Kakao|Google|Apple}(): Promise<void>
  requireAuth(action, returnUrl?): void
}
```

## 5. 디자인 토큰

### @theme (Tailwind 유틸리티)
```css
/* 배경 */
--color-tarot-bg-deep: #0a0a0a
--color-tarot-bg-midnight: #1a1a1a
--color-tarot-bg-twilight: #2a2a2a

/* 텍스트 */
--color-tarot-text: #F5F5F5
--color-tarot-text-secondary: #A0A0A0
--color-tarot-gold: #C4A962
```

### 사용법
```tsx
className="bg-tarot-bg-deep text-tarot-text border-tarot-gold"
```

## 6. MD 콘텐츠 서빙

### 현재 구현
- `_components/markdown-renderer.tsx`
- `react-markdown` + `remark-gfm`
- 타로 커스텀 스타일 (`prose-tarot`)

### 콘텐츠 위치
```
_docs/06-content/
├── knowledge.md
└── spreads.md
```

### 로딩 패턴
```typescript
// 정적 임포트
import content from '@/tarot/_docs/06-content/knowledge.md?raw'

// 렌더링
<MarkdownRenderer content={content} size="sm" />
```

## Arcana 확장 시 활용 포인트

### 공유 가능
- 카드 Key 시스템 (동일 ID 사용)
- 인증 시스템 (TarotAuthContext 확장)
- 디자인 토큰 (tarot 테마)
- MD 렌더러 (콘텐츠 표시)

### 별도 구현 필요
- 레이아웃 (반응형 데스크톱 지원)
- 네비게이션 (GNB 헤더 통합)
- 커뮤니티 기능 (댓글, 피드)

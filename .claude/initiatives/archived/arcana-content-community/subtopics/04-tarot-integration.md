# Subtopic 04: 타로 서비스 연동

**상태**: research-complete
**담당**: AI
**우선순위**: MEDIUM

---

## 연동 범위

### 공유 리소스 (이미 결정됨)

| 카테고리 | 항목 | 경로 |
|----------|------|------|
| **디자인 토큰** | bg-tarot-*, text-tarot-* | `globals.css @theme` |
| **폰트** | font-tarot-sans, font-tarot-display | `globals.css @theme` |
| **애니메이션** | SPRING, DURATION, variants | `_lib/animations/` |
| **인증** | useTarotAuth, TarotAuthContext | `_lib/hooks/use-tarot-auth` |
| **카드 데이터** | getCardById, getAllCards 등 | `_data/cards/` |

---

## 핵심 연동 포인트

### 1. 카드 Key 연동

**현재 카드 ID 체계**:
```
Major Arcana: major-00 ~ major-21
Minor Arcana: {suit}-{number}
  - wands-01 ~ wands-14
  - cups-01 ~ cups-14
  - swords-01 ~ swords-14
  - pentacles-01 ~ pentacles-14
```

**콘텐츠 파일명 매핑**:
```
major-00 → cards/major/00-fool.md
wands-01 → cards/minor/wands/01-ace.md
```

**연동 함수**:
```typescript
// arcana/_lib/utils/card-content.ts
export function getContentPathFromCardId(cardId: string): string {
  const [suit, number] = cardId.split('-')
  if (suit === 'major') {
    return `cards/major/${number}-*.md`
  }
  return `cards/minor/${suit}/${number}-*.md`
}

export function getCardIdFromContentSlug(slug: string): string {
  // 00-fool → major-00
  // wands/01-ace → wands-01
}
```

### 2. 인증 공유

**현재 구조**:
```
shared/auth/         # NextAuth 기반
└── hooks/use-auth.ts

tarot/_lib/
└── hooks/use-tarot-auth.ts  # Firebase + 모달 + 게스트
```

**Arcana에서 사용**:
```typescript
// arcana/_components/layout/arcana-header.tsx
import { useTarotAuth } from '@/tarot/_lib/hooks/use-tarot-auth'

export function ArcanaHeader() {
  const { user, isAuthenticated, openAuthModal } = useTarotAuth()

  return (
    <header>
      {isAuthenticated ? (
        <UserMenu user={user} />
      ) : (
        <Button onClick={() => openAuthModal()}>로그인</Button>
      )}
    </header>
  )
}
```

### 3. 리딩 ↔ 콘텐츠 연결

**리딩 결과에서 콘텐츠로**:
```tsx
// tarot/records/[id]/page.tsx
<Link href={`/tarot/arcana/cards/${card.id}`}>
  이 카드 더 알아보기 →
</Link>
```

**콘텐츠에서 리딩으로**:
```tsx
// arcana/cards/[cardId]/page.tsx
<Link href="/tarot/reading/new">
  이 카드로 리딩 시작하기 →
</Link>
```

### 4. 공유 리딩 ↔ 커뮤니티

**현재 TarotShare 구조**:
```typescript
interface TarotShare {
  shareId: string
  sessionId: string
  includeQuestion: boolean
  includeInterpretation: boolean
  viewCount: number
}
```

**향후 확장 (Phase 2)**:
- 공유 리딩에 댓글 연결
- "해석 요청" 플래그 추가
- 커뮤니티 피드에 노출

---

## 데이터 흐름

### 카드 콘텐츠 페이지
```
1. URL: /tarot/arcana/cards/major-00
2. cardId 파라미터 추출
3. 카드 데이터 조회 (getCardById)
4. 콘텐츠 파일 조회 (getCardContent)
5. 댓글 조회 (getComments)
6. 렌더링
```

### 연결 포인트

```
┌─────────────────┐     ┌─────────────────┐
│  타로 서비스    │     │    Arcana       │
│  /tarot/*       │     │  /tarot/arcana/*│
├─────────────────┤     ├─────────────────┤
│ 리딩 결과       │────→│ 카드 콘텐츠     │
│ /records/[id]   │     │ /cards/[cardId] │
├─────────────────┤     ├─────────────────┤
│ 카드 컬렉션     │────→│ 카드 콘텐츠     │
│ /collection     │     │ /cards/[cardId] │
├─────────────────┤     ├─────────────────┤
│ 공유 리딩       │────→│ (Phase 2)       │
│ /shared/[id]    │     │ 해석 요청       │
└─────────────────┘     └─────────────────┘
         ↑                      │
         └──────────────────────┘
         "리딩 시작하기" CTA
```

---

## 구현 가이드

### 카드 데이터 접근

```typescript
// 기존 데이터 API 그대로 사용
import {
  getCardById,
  getCardsBySuit,
  getAllCards,
  getSimpleCardById,
} from '@/tarot/_data/cards'

// 콘텐츠 페이지에서
const card = getCardById('major-00')
const content = await getCardContent('major-00')
```

### 인증 컨텍스트

```typescript
// Arcana layout.tsx에서 Provider 불필요
// 이미 tarot/layout.tsx에서 래핑됨

// arcana는 tarot 하위이므로 자동 상속
// /tarot/arcana/* → tarot/layout.tsx의 Provider 적용
```

### CTA 컴포넌트

```tsx
// arcana/_components/card-cta.tsx
export function CardReadingCTA({ cardId }: { cardId: string }) {
  return (
    <div className="mt-8 p-4 rounded-lg bg-tarot-gold/10 border border-tarot-gold/20">
      <p className="text-tarot-text-secondary text-sm mb-3">
        이 카드가 나에게 어떤 의미인지 궁금하다면?
      </p>
      <Link
        href="/tarot/reading/new"
        className="inline-flex items-center gap-2 px-4 py-2 bg-tarot-gold text-tarot-bg-deep rounded-lg font-medium"
      >
        <Sparkles className="w-4 h-4" />
        타로 리딩 받아보기
      </Link>
    </div>
  )
}
```

---

## 결정 필요 사항

### 자동 결정 (연동이므로 별도 옵션 없음)

| 항목 | 결정 |
|------|------|
| 카드 Key | 기존 체계 그대로 사용 |
| 인증 | useTarotAuth 공유 |
| 디자인 | tarot 토큰 공유 |

### 확인 필요

1. **리딩→콘텐츠 링크 텍스트**: "이 카드 더 알아보기" / "카드 해설 보기" / 기타?
2. **콘텐츠→리딩 CTA 노출 위치**: 상단 / 하단 / 사이드?

---

## 관련 문서

- [콘텐츠 아키텍처](./01-content-architecture.md)
- [타로 프로젝트 구조](../research/internal/01-tarot-project-structure.md)

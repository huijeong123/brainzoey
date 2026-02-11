# Subtopic 01: 콘텐츠 아키텍처

**상태**: decided ✅
**담당**: AI
**우선순위**: HIGH
**결정일**: 2026-01-24

---

## 결정 사항

### 아키텍처: Option A - 현재 시스템 확장

기존 gray-matter + remark + react-markdown 파이프라인을 그대로 활용하고, Zod 스키마와 정적 생성을 추가하는 방식으로 결정.

**이유**:
- 기존 코드 100% 재사용
- 학습 비용 0
- 일관성 (SEO 콘텐츠와 동일 패턴)
- 타로 특화 커스터마이징 자유

---

## 정리된 코드 변경

### 제거됨
1. **next.config.js**: `@next/mdx` 설정 제거 (MDX 파일 미사용)
2. **package.json**: `watch:obsidian-vault` 스크립트 제거 (nodemon 미설치, 미사용)

### 유지됨
- `gray-matter` - 프론트매터 파싱
- `react-markdown` + `remark-gfm` + `rehype-raw` - 렌더링
- `remark` + `remark-html` - 변환
- Obsidian 기반 콘텐츠 프로세서

---

## 구현 가이드

### 콘텐츠 디렉토리 구조
```
src/app/tarot/arcana/_content/
├── cards/
│   ├── major/
│   │   ├── 00-fool.md
│   │   └── ... (22개)
│   └── minor/
│       ├── wands/ (14개)
│       ├── cups/ (14개)
│       ├── swords/ (14개)
│       └── pentacles/ (14개)
├── spreads/
│   ├── one-card.md
│   ├── three-card.md
│   └── celtic-cross.md
└── guides/
    ├── beginner/
    └── advanced/
```

### 프론트매터 스키마 (Zod)

```typescript
// src/app/tarot/arcana/_lib/schemas/content.ts
import { z } from 'zod'

export const cardContentSchema = z.object({
  cardId: z.string(),           // major-00, wands-01 등 (서비스 Key 동일)
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string(),
  keywords: z.array(z.string()),
  readingTime: z.number().optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
  topics: z.array(z.string()).optional(),
  author: z.string().optional(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
})

export const spreadContentSchema = z.object({
  spreadId: z.string(),         // 서비스 Key 동일
  title: z.string(),
  description: z.string(),
  cardCount: z.number(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  readingTime: z.number().optional(),
  publishedAt: z.string(),
})

export type CardContent = z.infer<typeof cardContentSchema>
export type SpreadContent = z.infer<typeof spreadContentSchema>
```

### 콘텐츠 로더 유틸리티

```typescript
// src/app/tarot/arcana/_lib/content-loader.ts
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { cardContentSchema } from './schemas/content'

const CONTENT_DIR = path.join(process.cwd(), 'src/app/tarot/arcana/_content')

export async function getCardContent(cardId: string) {
  // cardId: major-00 → cards/major/00-fool.md
  const [suit, number] = cardId.split('-')
  const dir = suit === 'major' ? 'major' : `minor/${suit}`

  const files = fs.readdirSync(path.join(CONTENT_DIR, 'cards', dir))
  const file = files.find(f => f.startsWith(number))

  if (!file) return null

  const fullPath = path.join(CONTENT_DIR, 'cards', dir, file)
  const fileContent = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContent)

  // Zod 검증
  const validated = cardContentSchema.parse({ ...data, cardId })

  return { ...validated, content }
}

export async function getAllCardIds() {
  const cardIds: string[] = []

  // Major
  const majorDir = path.join(CONTENT_DIR, 'cards/major')
  if (fs.existsSync(majorDir)) {
    const files = fs.readdirSync(majorDir)
    files.forEach(f => {
      const num = f.split('-')[0]
      cardIds.push(`major-${num}`)
    })
  }

  // Minor suits
  for (const suit of ['wands', 'cups', 'swords', 'pentacles']) {
    const suitDir = path.join(CONTENT_DIR, `cards/minor/${suit}`)
    if (fs.existsSync(suitDir)) {
      const files = fs.readdirSync(suitDir)
      files.forEach(f => {
        const num = f.split('-')[0]
        cardIds.push(`${suit}-${num}`)
      })
    }
  }

  return cardIds
}
```

### 정적 생성 (generateStaticParams)

```typescript
// src/app/tarot/arcana/cards/[cardId]/page.tsx
import { getAllCardIds, getCardContent } from '../../_lib/content-loader'

export async function generateStaticParams() {
  const cardIds = await getAllCardIds()
  return cardIds.map(cardId => ({ cardId }))
}

export default async function CardContentPage({
  params
}: {
  params: Promise<{ cardId: string }>
}) {
  const { cardId } = await params
  const content = await getCardContent(cardId)

  if (!content) notFound()

  return <CardContentView content={content} />
}
```

---

## 카드 데이터 연동

기존 카드 JSON 데이터 (`_docs/05-data/cards/`)와 콘텐츠 MD 파일의 Key 연동:

| 카드 데이터 ID | 콘텐츠 파일 |
|---------------|------------|
| `00_fool` | `cards/major/00-fool.md` |
| `wands-01` | `cards/minor/wands/01-ace.md` |

```typescript
// 카드 데이터 조회 후 콘텐츠 연결
const cardData = getCardById('00_fool')
const cardContent = await getCardContent('major-00')

// 리딩 결과에서 콘텐츠로 링크
<Link href={`/tarot/arcana/cards/${card.id}`}>
  이 카드 더 알아보기
</Link>
```

---

## 다음 단계

1. ~~불필요한 코드 정리~~ ✅
2. 커뮤니티 구조 리서치 (Subtopic 02)
3. 레이아웃 & 반응형 전략 리서치 (Subtopic 03)

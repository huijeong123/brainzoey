# Subtopic #02: Admin 콘텐츠 관리 UI

> **상태**: decided ✅
> **Owner**: 🤖 AI
> **우선순위**: high
> **의존성**: 없음

---

## 목표

Admin 시스템을 확장하여 Arcana 콘텐츠를 웹 UI에서 편집할 수 있도록 합니다.

## 배경

**현재 상황**:
- Arcana 콘텐츠는 JSON 파일 직접 수정 필요
- 개발자 의존도 높음, 콘텐츠 담당자 진입 장벽

**필요성**:
- 비개발자도 콘텐츠 수정 가능
- 실시간 미리보기
- Zod 검증으로 데이터 무결성 보장

## 범위

### MVP (Phase 1)
- Arcana 카드 목록 조회
- 개별 카드 편집 UI
- Markdown 에디터 (message 필드)
- Zod 검증 및 에러 표시
- 저장 (JSON 파일 overwrite)

### 향후 확장
- 버전 히스토리
- 승인 워크플로우
- 이미지 업로드
- 점성술 콘텐츠 편집

## 아키텍처 설계

### Bulletproof Architecture 패턴 적용

**디렉토리 구조**:
```
src/features/admin/
├── components/
│   └── content/
│       ├── card-list.tsx            # 카드 목록 테이블
│       ├── card-edit-form.tsx       # 편집 폼
│       └── markdown-editor.tsx      # MD 에디터
├── services/
│   └── admin-content.service.ts     # 비즈니스 로직
├── repositories/
│   └── card-content.repository.ts   # 파일 I/O
├── api/
│   └── content/
│       ├── list/route.ts            # GET /api/admin/content/list
│       ├── [id]/route.ts            # GET/PUT /api/admin/content/[id]
│       └── validate/route.ts        # POST /api/admin/content/validate
└── types/
    └── content.ts                   # AdminContentUpdate 등
```

### Service Layer

**파일**: `src/features/admin/services/admin-content.service.ts`

```typescript
export class AdminContentService {
  constructor(private repository: CardContentRepository) {}

  async getCardList(): Promise<CardSummary[]> {
    const cards = await this.repository.getAllCards()
    return cards.map(card => ({
      id: card.id,
      nameKo: card.nameKo,
      arcana: card.arcana,
      lastModified: card._metadata?.lastModified || null
    }))
  }

  async getCardForEdit(id: string): Promise<CardEditData> {
    const card = await this.repository.getCardById(id)
    if (!card) throw new Error('Card not found')
    
    return {
      ...card,
      _originalJson: JSON.stringify(card, null, 2)
    }
  }

  async updateCard(
    id: string,
    updates: Partial<CardData>,
    userId: string
  ): Promise<void> {
    // 1. Zod 검증
    const validated = CardDataSchema.parse({
      ...await this.repository.getCardById(id),
      ...updates
    })

    // 2. 메타데이터 추가
    const withMetadata = {
      ...validated,
      _metadata: {
        lastModified: new Date().toISOString(),
        lastModifiedBy: userId
      }
    }

    // 3. 파일 저장
    await this.repository.saveCard(id, withMetadata)

    // 4. imports 재생성
    await this.repository.regenerateImports()
  }

  async validateCardData(data: unknown): Promise<{
    valid: boolean
    errors?: z.ZodError
  }> {
    try {
      CardDataSchema.parse(data)
      return { valid: true }
    } catch (e) {
      if (e instanceof z.ZodError) {
        return { valid: false, errors: e }
      }
      throw e
    }
  }
}
```

### Repository Layer

**파일**: `src/features/admin/repositories/card-content.repository.ts`

```typescript
export class CardContentRepository {
  private readonly cardsDir = path.join(process.cwd(), 'src/app/tarot/_data/cards')

  async getAllCards(): Promise<CardData[]> {
    // major/minor 디렉토리 스캔, JSON 파싱
  }

  async getCardById(id: string): Promise<CardData | null> {
    // 파일 읽기, JSON.parse
  }

  async saveCard(id: string, data: CardData): Promise<void> {
    const arcanaDir = data.arcana === 'major' ? 'major' : `minor/${data.suit}`
    const filePath = path.join(this.cardsDir, arcanaDir, `${id}.json`)
    
    await fs.promises.writeFile(
      filePath,
      JSON.stringify(data, null, 2),
      'utf-8'
    )
  }

  async regenerateImports(): Promise<void> {
    // npm run generate:card-imports 실행
    execSync('npm run generate:card-imports', { cwd: process.cwd() })
  }
}
```

### API Routes

**파일**: `src/features/admin/api/content/[id]/route.ts`

```typescript
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const service = getAdminContentService()
  const card = await service.getCardForEdit(params.id)
  
  return successResponse(card)
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return errorResponse('Unauthorized', 401)
  }

  const updates = await req.json()
  const service = getAdminContentService()
  
  await service.updateCard(params.id, updates, session.user.id)
  
  return successResponse({ message: 'Card updated successfully' })
}
```

### UI Components

**파일**: `src/features/admin/components/content/card-edit-form.tsx`

```typescript
'use client'

export function CardEditForm({ cardId }: { cardId: string }) {
  const { data: card, isLoading } = useQuery({
    queryKey: ['admin', 'content', cardId],
    queryFn: () => fetch(`/api/admin/content/${cardId}`).then(r => r.json())
  })

  const updateMutation = useMutation({
    mutationFn: (updates: Partial<CardData>) =>
      fetch(`/api/admin/content/${cardId}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      })
  })

  if (isLoading) return <Spinner />

  return (
    <form onSubmit={handleSubmit}>
      <Input label="한글 이름" value={card.nameKo} onChange={...} />
      <Input label="영문 이름" value={card.name} onChange={...} />
      <Textarea label="요약" value={card.summary} onChange={...} />
      
      <Tabs>
        <Tab label="일반">
          <MarkdownEditor value={card.message.general} onChange={...} />
        </Tab>
        <Tab label="연애">
          <MarkdownEditor value={card.message.love} onChange={...} />
        </Tab>
        {/* ... */}
      </Tabs>

      <Button type="submit" loading={updateMutation.isPending}>
        저장
      </Button>
    </form>
  )
}
```

## 구현 체크리스트

### Backend
- [ ] AdminContentService 구현
- [ ] CardContentRepository 구현
- [ ] API 라우트 3개 구현 (list, [id], validate)
- [ ] Zod 검증 통합
- [ ] 파일 저장 및 imports 재생성 로직

### Frontend
- [ ] CardList 컴포넌트 (테이블)
- [ ] CardEditForm 컴포넌트
- [ ] MarkdownEditor 컴포넌트 (react-markdown-editor-lite 등)
- [ ] 실시간 미리보기
- [ ] 에러 표시 (Zod 에러 메시지)

### 통합
- [ ] Admin 페이지 라우트 추가 (`/admin/content`)
- [ ] 권한 체크 (Admin만 접근)
- [ ] E2E 테스트

## 참고 자료

- [Admin Feature 기존 구현](../../../src/features/admin/)
- [react-markdown-editor-lite](https://github.com/HarryChen0506/react-markdown-editor-lite)
- [TanStack Query Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations)

## 성공 기준

- [ ] Admin UI에서 Arcana 카드 목록 조회
- [ ] 개별 카드 편집 및 저장
- [ ] Zod 검증 에러 표시
- [ ] imports 자동 재생성
- [ ] 권한 없는 사용자 접근 차단

---

## ✅ 결론 (2026-02-01)

### 최종 설계 결정

1. **Bulletproof Architecture 패턴 완전 적용**
   - Service Layer: `AdminContentService` (비즈니스 로직)
   - Repository Layer: `CardContentRepository` (파일 I/O)
   - API Routes: RESTful 엔드포인트 (list, [id], validate)
   - Components: React Query 기반 UI

2. **기존 Admin 시스템 확장**
   - 위치: `src/features/admin/` 하위
   - 인증/권한 시스템 재사용 (NextAuth + Firebase)
   - 타입 안전성 유지 (Branded Types)

3. **MVP 범위**
   - Phase 1: Arcana 카드 목록 + 편집 UI
   - Markdown 에디터 (message 필드)
   - Zod 검증 및 실시간 에러 표시
   - 파일 저장 + imports 자동 재생성

4. **핵심 기능**
   - GET `/api/admin/content/list`: 카드 목록
   - GET `/api/admin/content/[id]`: 카드 상세
   - PUT `/api/admin/content/[id]`: 카드 수정
   - POST `/api/admin/content/validate`: Zod 검증

### 구현 순서

1. **Phase 1**: Backend (Service + Repository + API)
2. **Phase 2**: Frontend (CardList + CardEditForm)
3. **Phase 3**: Markdown Editor 통합
4. **Phase 4**: 실시간 미리보기
5. **Phase 5**: 권한 체크 + E2E 테스트

### 의존성

- **Blocked by**: 없음
- **Blocks**: 없음 (독립적 작업, 향후 점성술 콘텐츠 편집에 재사용)

### 확장성

향후 확장 가능:
- **점성술 콘텐츠 편집** (Moon Phase, Element 등)
- **버전 히스토리** (Git 통합)
- **승인 워크플로우** (Status: draft → review → published)
- **이미지 업로드** (Cloudinary/S3 통합)
- **다국어 콘텐츠** (en, ko 탭)

### 기술 스택

- **Backend**: Next.js Server Actions / API Routes
- **Frontend**: React Query, shadcn/ui
- **Editor**: react-markdown-editor-lite 또는 Tiptap
- **Validation**: Zod
- **Auth**: NextAuth + Firebase (기존 재사용)

### 다음 단계

→ PRD 생성 시 구현 태스크로 변환

---

_이 작업은 향후 점성술 콘텐츠, Numerology 등 모든 콘텐츠 시리즈에 재사용 가능한 Admin 기반을 구축합니다._

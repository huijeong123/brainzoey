# Subtopic 02: 커뮤니티 구조 설계

**상태**: decided ✅
**담당**: AI
**우선순위**: HIGH
**결정일**: 2026-01-24
**결정**: Option A - 콘텐츠 기반 댓글만 (MVP)

---

## 리서치 결과 요약

### 기존 구현 현황
- ✅ 리딩 공유 시스템 (TarotShare)
- ✅ 관리자 초대 시스템
- ✅ 기본 역할 (user/admin)
- ❌ 댓글 시스템 없음
- ❌ 피드 시스템 없음
- ❌ 사용자 참여 기능 없음

### Best Practices
- Firestore 서브컬렉션 활용 (문서 크기 제한 회피)
- onSnapshot으로 실시간 업데이트
- react-firebase-hooks 활용
- 리스너 정리 필수

---

## 설계 옵션

### Option A: 콘텐츠 기반 댓글만 (MVP 권장) ⭐

```
카드 콘텐츠 → 댓글 작성/조회
스프레드 콘텐츠 → 댓글 작성/조회
```

**장점**:
- 개발 비용 최소
- 콘텐츠와 자연스럽게 연결
- 모더레이션 부담 낮음

**구현 범위**:
- 댓글 CRUD
- 실시간 업데이트 (onSnapshot)
- 신고 기능 (기본)

### Option B: 댓글 + 해석 요청

```
Option A
+ 리딩 결과 공유 → 커뮤니티 해석 요청
```

**추가 구현**:
- 공유 리딩에 댓글 기능
- "내 해석 요청" 플로우
- 피드 통합

### Option C: 전체 커뮤니티

```
Option B
+ 독립 게시글
+ 피드 (운세, 인기 콘텐츠)
+ 사용자 프로필 공개
```

**추가 구현**:
- Posts 컬렉션
- 피드 알고리즘
- 프로필 페이지

---

## 권장 설계 (Option A 기준)

### Firestore 스키마

```typescript
// 컬렉션: arcana_comments
interface ArcanaComment {
  id: string

  // 연결 대상
  contentType: 'card' | 'spread' | 'guide'
  contentId: string           // major-00, celtic-cross 등

  // 작성자
  userId: string
  userDisplayName: string     // 비정규화 (조회 최적화)
  userRole: 'user' | 'tarot_reader'

  // 내용
  content: string             // 최대 1000자

  // 메타
  createdAt: Timestamp
  updatedAt: Timestamp
  isEdited: boolean
  isDeleted: boolean          // soft delete

  // 모더레이션
  reportCount: number
  isHidden: boolean           // 관리자 숨김
}
```

### 인덱스 설계
```
contentType + contentId + createdAt (desc)
userId + createdAt (desc)
reportCount (desc)
```

### API 설계

```typescript
// 댓글 조회 (공개)
GET /api/arcana/comments?contentType=card&contentId=major-00
→ { comments: ArcanaComment[], hasMore: boolean }

// 댓글 작성 (인증 필수)
POST /api/arcana/comments
Body: { contentType, contentId, content }
→ { success: true, comment: ArcanaComment }

// 댓글 수정 (작성자)
PATCH /api/arcana/comments/[id]
Body: { content }
→ { success: true, comment: ArcanaComment }

// 댓글 삭제 (작성자/관리자)
DELETE /api/arcana/comments/[id]
→ { success: true }

// 댓글 신고 (인증 필수)
POST /api/arcana/comments/[id]/report
Body: { reason }
→ { success: true }
```

### Repository 구조

```typescript
// _lib/repositories/firestore/comment.repository.ts
class CommentRepository extends BaseRepository<ArcanaComment> {
  // 콘텐츠별 댓글 조회
  async findByContent(
    contentType: string,
    contentId: string,
    options?: { limit?: number; cursor?: string }
  ): Promise<{ comments: ArcanaComment[]; hasMore: boolean }>

  // 사용자 댓글 조회
  async findByUser(userId: string): Promise<ArcanaComment[]>

  // 신고 증가
  async incrementReportCount(id: string): Promise<void>

  // 숨김 처리
  async hide(id: string): Promise<void>
}
```

### 실시간 훅

```typescript
// _lib/hooks/use-comments.ts
export function useComments(contentType: string, contentId: string) {
  const [comments, setComments] = useState<ArcanaComment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(
      collection(db, 'arcana_comments'),
      where('contentType', '==', contentType),
      where('contentId', '==', contentId),
      where('isDeleted', '==', false),
      where('isHidden', '==', false),
      orderBy('createdAt', 'desc'),
      limit(20)
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setComments(data)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [contentType, contentId])

  return { comments, loading }
}
```

---

## 사용자 역할 확장

### 제안
```typescript
type UserRole =
  | 'user'           // 일반 사용자
  | 'tarot_reader'   // 타로 리더 (전문가)
  | 'moderator'      // 모더레이터
  | 'admin'          // 관리자
```

### 역할별 권한
| 권한 | user | tarot_reader | moderator | admin |
|------|------|--------------|-----------|-------|
| 댓글 작성 | ✅ | ✅ | ✅ | ✅ |
| 댓글 수정 (본인) | ✅ | ✅ | ✅ | ✅ |
| 댓글 삭제 (본인) | ✅ | ✅ | ✅ | ✅ |
| 댓글 삭제 (타인) | - | - | ✅ | ✅ |
| 댓글 숨김 | - | - | ✅ | ✅ |
| 전문가 배지 | - | ✅ | ✅ | ✅ |
| 역할 부여 | - | - | - | ✅ |

### tarot_reader 신청 플로우 (Phase 2)
1. 사용자 신청 (자기소개, 경력)
2. 관리자 검토
3. 승인 시 역할 변경

---

## 피드 설계 (Phase 2)

### 구성 요소
1. **인기 콘텐츠**: 조회수/댓글 기반 랭킹
2. **최신 활동**: 최근 댓글이 달린 콘텐츠
3. **운세 피드**: 오늘의 운세 TOP 5 (별자리/띠)

### 피드 알고리즘 (단순)
```typescript
// 인기도 점수
score = viewCount * 1 + commentCount * 5 + daysSincePublish * -1
```

---

## 결정 사항

### 채택: Option A - 콘텐츠 기반 댓글만

| 항목 | 결정 |
|------|------|
| 커뮤니티 범위 | 댓글만 (콘텐츠 기반) |
| 사용자 역할 | 기본 유지 (user/admin) |
| 실시간 업데이트 | onSnapshot 사용 |
| 댓글 익명성 | 로그인 필수 (닉네임 표시) |

### MVP 구현 범위
- 카드 콘텐츠 댓글 CRUD
- 스프레드 콘텐츠 댓글 CRUD
- 실시간 업데이트 (onSnapshot)
- 기본 신고 기능

### 제외 (별도 Initiative로 분리)
- 해석 요청 기능
- 피드 시스템
- tarot_reader 역할
- 게시글 시스템

→ [커뮤니티 확장 Initiative](../../drafts/community-expansion/main.md)

---

## 관련 문서

- [기존 구현 분석](../research/internal/03-community-features-analysis.md)
- [Firestore Best Practices](../research/external/04-comment-system-best-practices.md)

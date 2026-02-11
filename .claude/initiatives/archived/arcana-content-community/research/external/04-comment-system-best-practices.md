# Firestore 댓글 시스템 Best Practices

**분석일**: 2026-01-24

## 실시간 업데이트

### onSnapshot 사용
```typescript
// 실시간 댓글 리스너
const unsubscribe = onSnapshot(
  collection(db, 'comments'),
  (snapshot) => {
    const comments = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    setComments(comments)
  }
)

// 컴포넌트 언마운트 시 해제
return () => unsubscribe()
```

### Latency Compensation
- 로컬 쓰기 시 즉시 UI 반영
- `metadata.hasPendingWrites`로 동기화 상태 확인

## 데이터 구조

### Option A: 서브컬렉션 (권장)
```
arcana_cards/{cardId}/comments/{commentId}
```
- 카드별 댓글 분리
- 쿼리 효율적
- 문서 크기 제한 회피

### Option B: 최상위 컬렉션 + 인덱스
```
arcana_comments/{commentId}
  - contentId: string   // 카드 ID
  - contentType: 'card' | 'spread' | 'guide'
```
- 여러 콘텐츠 타입 통합
- 복합 인덱스 필요

## React 통합

### react-firebase-hooks
```typescript
import { useCollection } from 'react-firebase-hooks/firestore'

function Comments({ cardId }) {
  const [snapshot, loading, error] = useCollection(
    query(
      collection(db, 'arcana_cards', cardId, 'comments'),
      orderBy('createdAt', 'desc'),
      limit(20)
    )
  )
  // ...
}
```

## 성능 최적화

### 1. 페이지네이션
```typescript
const lastDoc = comments[comments.length - 1]
const nextQuery = query(
  commentsRef,
  orderBy('createdAt', 'desc'),
  startAfter(lastDoc),
  limit(20)
)
```

### 2. 리스너 정리
- 컴포넌트 언마운트 시 반드시 해제
- 메모리 누수 및 비용 방지

### 3. 서브컬렉션 활용
- 문서당 1MiB 제한 고려
- 댓글 배열 대신 서브컬렉션 사용

## 보안 규칙

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /arcana_cards/{cardId}/comments/{commentId} {
      // 읽기: 모든 사용자
      allow read: if true;

      // 생성: 인증된 사용자
      allow create: if request.auth != null
        && request.resource.data.userId == request.auth.uid;

      // 수정/삭제: 작성자 또는 관리자
      allow update, delete: if request.auth != null
        && (resource.data.userId == request.auth.uid
            || get(/databases/$(database)/documents/tarot_profiles/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

## 참고 자료

- [Firebase Realtime Updates](https://firebase.google.com/docs/firestore/query-data/listen)
- [Firestore Best Practices 2026](https://estuary.dev/blog/firestore-query-best-practices/)
- [React Firebase Hooks](https://github.com/CSFrequency/react-firebase-hooks)

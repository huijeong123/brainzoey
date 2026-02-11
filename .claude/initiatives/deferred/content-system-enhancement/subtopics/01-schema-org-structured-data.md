# Subtopic #01: Schema.org 구조화 데이터

> **상태**: decided ✅
> **Owner**: 🤖 AI
> **우선순위**: high
> **의존성**: 없음

---

## 목표

Arcana 카드 페이지에 Schema.org JSON-LD 구조화 데이터를 추가하여 SEO를 강화합니다.

## 배경

**현재 상황**:
- Metadata API로 기본 SEO 구현됨 (title, description, OG tags)
- **누락**: Schema.org JSON-LD 구조화 데이터 (검색 엔진 이해도 향상)

**기대 효과**:
- 구글 Rich Results (별점, 리뷰 등 미래 확장 가능)
- 검색 랭킹 개선
- Knowledge Graph 정보 제공

## 범위

### In Scope
- TarotCard 엔티티 Schema 정의
- Person (타로리더/서비스) Schema 정의
- Organization (서비스) Schema 정의
- 모든 Arcana 페이지에 JSON-LD 추가

### Out of Scope
- Review/Rating Schema (향후 사용자 리뷰 기능 추가 시)
- FAQ Schema
- BreadcrumbList Schema (네비게이션 구조 단순)

## 구현 계획

### 1. Schema.org 타입 선택

**Thing > CreativeWork > Article** 확장:
```typescript
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "The Fool - 바보",
  "description": "새로운 시작과 무한한 가능성",
  "image": "https://tarot.zenga.app/og-images/00-fool.jpg",
  "author": {
    "@type": "Organization",
    "name": "Zenga Tarot",
    "url": "https://tarot.zenga.app"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Zenga",
    "logo": {
      "@type": "ImageObject",
      "url": "https://tarot.zenga.app/logo.png"
    }
  },
  "datePublished": "2025-01-01",
  "dateModified": "2026-02-01",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://tarot.zenga.app/tarot/arcana/00-fool"
  },
  "keywords": ["타로", "바보", "시작", "순수", "모험"],
  "articleSection": "Major Arcana",
  "inLanguage": "ko-KR"
}
```

### 2. 파일 수정 위치

**파일**: `src/app/tarot/(arcana)/arcana/[id]/page.tsx`

**추가 함수**:
```typescript
function generateStructuredData(card: TarotCard): string {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${card.name} - ${card.nameKo}`,
    description: card.summary,
    image: `https://tarot.zenga.app/og-images/${card.id}.jpg`,
    author: {
      "@type": "Organization",
      name: "Zenga Tarot",
      url: "https://tarot.zenga.app"
    },
    publisher: {
      "@type": "Organization",
      name: "Zenga",
      logo: {
        "@type": "ImageObject",
        url: "https://tarot.zenga.app/logo.png"
      }
    },
    datePublished: "2025-01-01", // 초기 출시일
    dateModified: new Date().toISOString().split('T')[0],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://tarot.zenga.app/tarot/arcana/${card.id}`
    },
    keywords: ["타로", card.nameKo, ...card.keywords],
    articleSection: card.arcana === 'major' ? 'Major Arcana' : 'Minor Arcana',
    inLanguage: "ko-KR"
  }

  return JSON.stringify(structuredData)
}

// Page 컴포넌트에 추가
export default async function ArcanaPage({ params }: Props) {
  const card = getCardById(params.id)
  const structuredData = generateStructuredData(card)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      {/* 기존 UI */}
    </>
  )
}
```

### 3. 검증

**도구**:
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)

**검증 항목**:
- JSON-LD 문법 오류 없음
- Required 필드 모두 포함
- 이미지 URL 유효성
- 날짜 형식 준수

## 구현 체크리스트

- [ ] Schema.org 타입 선택 및 구조 설계
- [ ] `generateStructuredData()` 함수 구현
- [ ] 모든 Arcana 페이지에 JSON-LD script 태그 추가
- [ ] Google Rich Results Test 통과
- [ ] Schema.org Validator 통과
- [ ] OG 이미지 경로 확인 (존재하는 이미지 사용)

## 참고 자료

- [Schema.org Article](https://schema.org/Article)
- [Google Search Structured Data Guide](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)

## 성공 기준

- [ ] 78개 카드 페이지 모두에 JSON-LD 추가
- [ ] Google Rich Results Test 통과
- [ ] 검색 콘솔에서 구조화 데이터 인식 확인

---

## ✅ 결론 (2026-02-01)

### 최종 설계 결정

1. **Schema.org 타입**
   - `Article` 타입 사용 (CreativeWork 확장)
   - TarotCard는 표준 Schema가 없으므로 Article로 표현
   - Person, Organization 엔티티 포함

2. **구현 위치**
   - `src/app/tarot/(arcana)/arcana/cards/[cardId]/page.tsx` 수정
   - `generateStructuredData()` 유틸 함수 추가
   - `<script type="application/ld+json">` 태그로 JSON-LD 삽입

3. **필수 필드**
   - `@type`: "Article"
   - `headline`: `${card.name.ko} - ${card.name.en}`
   - `description`: 카드 요약 (from card.meanings.upright.summary)
   - `image`: OG 이미지 경로
   - `author`, `publisher`: Organization
   - `datePublished`, `dateModified`
   - `mainEntityOfPage`: 카드 페이지 URL
   - `keywords`: 타로, 카드명, keywords 배열
   - `inLanguage`: "ko-KR"

4. **검증 도구**
   - Google Rich Results Test
   - Schema.org Validator

### 구현 순서

1. **Phase 1**: `generateStructuredData()` 유틸 함수 작성
2. **Phase 2**: CardDetailPage에 JSON-LD script 추가
3. **Phase 3**: 샘플 카드로 Rich Results Test
4. **Phase 4**: 전체 78개 카드 빌드 및 검증
5. **Phase 5**: Search Console 구조화 데이터 모니터링

### 의존성

- **Blocked by**: 없음
- **Blocks**: 없음 (독립적 작업)

### 확장성

향후 점성술 콘텐츠 페이지 추가 시:
- Moon Phase → `Article` 또는 `HowTo`
- Element Compatibility → `Article`
- 동일한 `generateStructuredData()` 패턴 재사용

### 다음 단계

→ PRD 생성 시 구현 태스크로 변환

---

_이 작업은 콘텐츠 시스템의 SEO 기반을 강화하며, 향후 점성술 콘텐츠 페이지에도 동일 패턴 적용 가능합니다._

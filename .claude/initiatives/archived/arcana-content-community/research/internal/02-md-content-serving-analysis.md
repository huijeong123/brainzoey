# MD 콘텐츠 서빙 코드 상세 분석

**분석일**: 2026-01-24

## 1. 현재 프로젝트 콘텐츠 아키텍처

### 의존성 패키지
```json
{
  "gray-matter": "^4.0.3",      // YAML 프론트매터 파싱
  "react-markdown": "^10.1.0",  // React 마크다운 렌더러
  "remark-gfm": "^4.0.1",       // GitHub Flavored Markdown
  "remark-html": "^16.0.1",     // MD → HTML 변환
  "remark": "^15.0.1",          // 마크다운 프로세서
  "rehype-raw": "^7.0.0"        // HTML 파싱
}
```

**미사용**: ContentLayer, next-mdx-remote, MDX

### 파이프라인 구조
```
Obsidian Vault (public/contents/seo/)
       ↓ 빌드타임
obsidian-content-processor.mjs
       ↓
JSON 블록 구조 (public/generated/seo/*.json)
       ↓ 런타임
gray-matter + remark → HTML
       ↓
react-markdown 렌더링
```

## 2. 주요 구현체

### 2.1 Markdown Renderer (2종)

**공유 라이브러리** (`src/shared/libs/md-cms/markdown-renderer.tsx`):
- 범용 목적
- 커스텀 컴포넌트 머징
- JSON 코드블록 → JsonCard 변환

**Tarot 전용** (`src/app/tarot/_components/markdown-renderer.tsx`):
- prose-tarot 스타일
- 다크 테마 (prose-invert)
- 크기 옵션 (sm/base/lg)

### 2.2 콘텐츠 프로세서

**obsidian-content-processor.mjs**:
- MD → Notion 스타일 블록 구조 변환
- 인라인 요소 파싱 (위키링크, 강조, 코드)
- 카테고리별 네비게이션 메타데이터 생성
- JSON 파일로 출력

**obsidian-vault-map-generator.cjs**:
- 포워드링크 (`[[]]`) 추출
- 백링크 자동 계산
- vault-map.json 생성

### 2.3 런타임 파서

**markdown.ts** (`src/shared/libs/md-cms/parser/`):
```typescript
export async function getSeoContent(slug: string) {
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark()
    .use(html)
    .process(content)

  return applyMarkdownTransformers(processedContent.toString())
}
```

### 2.4 커스텀 변환기

**transformers/index.ts**:
- 위키링크: `[[링크명|표시명]]` → `<a href="...">`
- 해시태그: `#태그` → `<span class="tag-reference">`

## 3. 개발 워크플로우

```bash
# 개발 시
npm run dev
# → watch:seo-content (MD 파일 감시)
# → generate:obsidian-vault:watch (링크 추적)
# → next dev --turbopack

# 빌드 시
npm run build
# → generate:seo-content (MD → JSON)
# → generate:obsidian-vault (vault map)
# → next build
```

## 4. 콘텐츠 디렉토리 구조

```
src/app/tarot/_docs/
├── 01-design/        # 디자인 문서
├── 02-architecture/  # 아키텍처 문서
├── 03-features/      # 기능 스펙
├── 04-implementation/
├── 05-data/cards/    # 카드 데이터 (JSON)
│   ├── major/        # 22개
│   ├── wands/        # 14개
│   ├── cups/
│   ├── swords/
│   └── pentacles/
└── 06-content/       # SEO/교육 콘텐츠 (MD)

public/contents/seo/  # Obsidian Vault (SEO 콘텐츠)
```

## 5. 프론트매터 메타데이터

**SEO 콘텐츠 예시**:
```yaml
---
title: 테크니컬 SEO 시작하기
description: SEO 가이드
keywords: SEO, 테크니컬
author: 강남언니 테크팀
date: 2025-04-05
category: SEO 소개
tags: [SEO, 테크니컬]
status: published
slug: getting-started-with-technical-seo
featured_image: /images/seo/guide.jpg
---
```

## 6. 아키텍처 특징

### 장점
- ✅ Obsidian 기반 편집 (개발자 친화적)
- ✅ 링크 추적 (vault map)
- ✅ 유연한 변환기 시스템
- ✅ 실시간 감시 (개발 경험)
- ✅ 프론트매터 지원

### 한계
- ❌ 정적 생성 없음 (모두 런타임)
- ❌ 타입 안전성 부족 (런타임 파싱)
- ❌ 빌드 시 검증 없음 (깨진 링크 등)
- ❌ MDX 미지원 (React 컴포넌트 임베딩 불가)

## 7. Arcana 적용 시 고려사항

### 재사용 가능
- MarkdownRenderer 컴포넌트
- gray-matter + remark 파이프라인
- prose 스타일 시스템
- 변환기 패턴 (위키링크, 해시태그)

### 개선 필요
- 카드 콘텐츠 전용 메타데이터 스키마
- 정적 생성 (generateStaticParams)
- 타입 안전성 (Zod 스키마 + 빌드 검증)
- 카드 데이터(JSON)와 콘텐츠(MD) 연결

### 아키텍처 옵션
1. **현재 시스템 확장**: 가장 빠름, 일관성 유지
2. **Fumadocs 도입**: 대규모 문서, 타입 안전
3. **Content Collections**: Contentlayer 대체, Zod 통합

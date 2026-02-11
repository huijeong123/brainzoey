# Next.js 15 콘텐츠 관리 도구 비교

**분석일**: 2026-01-24

## 도구별 상태 및 특징

| 도구 | 상태 | 특징 | 권장 용도 |
|------|------|------|-----------|
| **@next/mdx** | ✅ Active (공식) | 파일 기반 라우팅, RSC 지원 | 단순한 로컬 MDX |
| **next-mdx-remote** | ⚠️ 유지보수 저조 | 원격/CMS 콘텐츠 | Remote 콘텐츠 |
| **Contentlayer** | ❌ Deprecated | 타입 생성, 검증 | 사용 금지 |
| **Content Collections** | ✅ Active | Zod 스키마, Contentlayer 대체 | 타입 안전 콘텐츠 |
| **Fumadocs** | ✅ Active | 문서 프레임워크, 고성능 | 대규모 문서 사이트 |

## 상세 분석

### @next/mdx (공식)
- Next.js 공식 지원
- App Router + RSC 완벽 호환
- mdx-components.js 필수
- @tailwindcss/typography 연동 용이

**장점**:
- 공식 지원, 안정성
- 파일 기반 라우팅 자연스러움
- 클라이언트 번들 최소화 (RSC)

**단점**:
- 콘텐츠 소스 로딩 기능 없음
- 타입 생성/검증 없음
- 메타데이터 관리 수동

### Content Collections
- Contentlayer의 "best drop-in successor"
- Zod 스키마 기반 검증
- RSC 호환

**장점**:
- 타입 안전성
- Zod 통합 (기존 사용 시 친숙)
- Contentlayer 마이그레이션 용이

**단점**:
- 상대적으로 새로움
- 문서화 부족

### Fumadocs
- 문서 프레임워크
- 번들러 플러그인 기반 (고성능)
- Webpack/Turbopack 지원
- Content Collections 네이티브 지원

**장점**:
- 500+ MDX 파일도 빠름
- 클라이언트 컴포넌트 임베딩 가능
- 활발한 유지보수
- Million, Turborepo 등 사용

**단점**:
- 문서 특화 (블로그/콘텐츠에는 과할 수 있음)
- 학습 곡선

## Arcana 프로젝트 권장안

### Option A: 현재 시스템 확장 (권장)
```
기존 gray-matter + remark 파이프라인
+ Zod 스키마 추가 (프론트매터 검증)
+ generateStaticParams (정적 생성)
+ 카드별 콘텐츠 구조화
```

**이유**:
- 기존 코드 재사용
- 학습 비용 없음
- 점진적 개선 가능
- 타로 특화 커스터마이징 자유

### Option B: Content Collections 도입
```
Content Collections
+ Zod 스키마
+ 타입 자동 생성
```

**이유**:
- 타입 안전성 강화
- 빌드 시 검증
- 미래 확장성

### Option C: Fumadocs (문서 섹션용)
```
가이드/튜토리얼 → Fumadocs
카드 콘텐츠 → 현재 시스템
```

**이유**:
- 가이드 문서에 최적화
- 대규모 확장 대비

## 참고 자료

- [Next.js MDX Guide](https://nextjs.org/docs/app/guides/mdx)
- [Contentlayer Comparison](https://contentlayer.dev/docs/concepts/comparison-d7093dfb)
- [Content Collections Migration](https://dub.co/blog/content-collections)
- [Fumadocs vs Others](https://medium.com/frontendweb/nextra-fumadocs-docusaurus-or-content-layer)
- [Fumadocs Performance](https://www.fumadocs.dev/docs/mdx/performance)

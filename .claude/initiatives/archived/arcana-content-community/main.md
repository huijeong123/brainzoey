# Arcana 콘텐츠 & 커뮤니티 플랫폼

## 개요

타로 서비스와 긴밀하게 연동되는 콘텐츠 허브 + 커뮤니티 플랫폼 구축

### 비전
- **콘텐츠**: 타로 카드별 깊이 있는 해설, 스프레드 가이드, 타로 지식
- **커뮤니티**: 콘텐츠 기반 댓글로 경험 공유
- **서비스 연동**: 리딩 결과에서 콘텐츠로, 콘텐츠에서 리딩으로

### 레퍼런스
- 콘텐츠 구조: [Tossfeed](https://toss.im/tossfeed)
- 커뮤니티 구조: [n8n Community](https://community.n8n.io/)

---

## 결정 사항 요약

| # | Subtopic | 결정 | 상태 |
|---|----------|------|------|
| 01 | 콘텐츠 아키텍처 | 기존 gray-matter + remark 확장, Zod 스키마 | ✅ 구현 완료 |
| 02 | 커뮤니티 구조 | 댓글만 (MVP), 확장안은 별도 Initiative | ✅ 구현 완료 |
| 03 | 레이아웃 & 반응형 | 별도 레이아웃 + 디자인 시스템 공유 | ✅ 구현 완료 |
| 04 | 타로 서비스 연동 | 카드 상세 → 리딩 CTA | ✅ 구현 완료 |
| 05 | URL 구조 | `/tarot/arcana/cards/`, `/tarot/arcana/docs/` | ✅ 구현 완료 |
| 06 | MVP 범위 | 현재 상태로 MVP 완료 | ✅ 완료 |

---

## 핵심 아키텍처

### 디렉토리 구조 (예정)

```
src/app/tarot/arcana/
├── layout.tsx                    # Arcana 전용 레이아웃
├── page.tsx                      # 메인/피드
├── _components/
│   └── layout/
│       ├── arcana-header.tsx     # 데스크톱 헤더+GNB
│       ├── arcana-mobile-nav.tsx # 모바일 하단 GNB
│       └── ...
├── _content/                     # MD 콘텐츠
│   ├── cards/
│   │   ├── major/                # 22개
│   │   └── minor/{suit}/         # 56개
│   ├── spreads/
│   └── guides/
├── _lib/
│   ├── schemas/                  # Zod 스키마
│   └── content-loader.ts         # 콘텐츠 로더
├── cards/
│   ├── page.tsx                  # 카드 목록
│   └── [cardId]/page.tsx         # 카드 상세
├── spreads/
└── guides/
```

### 공유 리소스 (tarot과 동일)

| 카테고리 | 항목 | 출처 |
|----------|------|------|
| 디자인 토큰 | bg-tarot-*, text-tarot-* | `globals.css @theme` |
| 폰트 | font-tarot-sans, font-tarot-display | `globals.css @theme` |
| 애니메이션 | SPRING, DURATION | `tarot/_lib/animations/` |
| 인증 | useTarotAuth | `tarot/_lib/hooks/` |
| 카드 데이터 | getCardById, getAllCards | `tarot/_data/cards/` |

### 레이아웃 전환 (768px 기준)

```
모바일 (< 768px)         데스크톱 (≥ 768px)
┌─────────────────┐      ┌────────────────────────────┐
│ Header (간소화) │      │ Logo │ GNB Items │ User   │
├─────────────────┤      ├────────────────────────────┤
│    Content      │      │   Content (max-w-5xl)      │
├─────────────────┤      └────────────────────────────┘
│   Bottom GNB    │
└─────────────────┘
```

---

## MVP 범위 (✅ 완료)

### Phase 1 (핵심) - 완료
- [x] Arcana 레이아웃 (반응형)
- [x] 78장 카드 목록 + 상세 페이지 (JSON 데이터 기반)
- [x] 카드별 댓글 시스템 (Firestore)
- [x] 타로 서비스 연동 (CTA)
- [x] 문서 시스템 (스프레드 가이드)

### Phase 2 (확장) - 향후
- [ ] Major Arcana MD 콘텐츠 작성
- [ ] Minor Arcana MD 콘텐츠 작성
- [ ] 스프레드 가이드 보강
- [ ] 가이드/학습 콘텐츠

### Phase 3+ (별도 Initiative)
- [ ] 해석 요청 기능
- [ ] 피드 시스템
- [ ] tarot_reader 역할

→ [커뮤니티 확장 Initiative](../drafts/community-expansion/main.md)

---

## URL 구조 제안

```
/tarot/arcana/                    # 메인 (피드/홈)
/tarot/arcana/cards/              # 카드 목록
/tarot/arcana/cards/major-00      # 카드 상세 (The Fool)
/tarot/arcana/cards/wands-01      # Minor Arcana
/tarot/arcana/spreads/            # 스프레드 목록
/tarot/arcana/spreads/celtic-cross
/tarot/arcana/guides/             # 가이드/학습
```

---

## 완료 (2026-01-24)

Initiative MVP 완료. 구현된 기능:
- Arcana 전용 레이아웃 (반응형: 데스크톱 헤더 + 모바일 GNB)
- 카드 목록 (78장, 수트 필터링)
- 카드 상세 (JSON 데이터 기반, MD 확장 가능)
- Firestore 댓글 시스템 (실시간 CRUD)
- 문서 시스템 (사이드바, 카테고리 네비)
- 타로 서비스 연동 CTA

---

## Subtopics

| ID | 제목 | 카테고리 | 담당 | 상태 | 구현 |
|----|------|----------|------|------|------|
| 01 | [콘텐츠 아키텍처](./subtopics/01-content-architecture.md) | architecture | AI | ✅ decided | ✅ |
| 02 | [커뮤니티 구조](./subtopics/02-community-structure.md) | architecture | AI | ✅ decided | ✅ |
| 03 | [레이아웃 & 반응형](./subtopics/03-layout-responsive.md) | architecture | AI | ✅ decided | ✅ |
| 04 | [타로 서비스 연동](./subtopics/04-tarot-integration.md) | architecture | AI | ✅ decided | ✅ |
| 05 | [Docs 스타일 레이아웃](./subtopics/05-docs-style-layout.md) | architecture | Human+AI | ✅ decided | ✅ |
| 06 | MVP 범위 정의 | implementation | Human | ✅ decided | ✅ |

---

## 결정 사항

| 날짜 | 항목 | 결정 | 근거 |
|------|------|------|------|
| 2026-01-24 | 콘텐츠 아키텍처 | gray-matter + remark 확장 | 기존 코드 재사용, 학습 비용 0 |
| 2026-01-24 | 커뮤니티 구조 | 댓글만 (MVP) | 개발 비용 최소화, 확장안 분리 |
| 2026-01-24 | 레이아웃 | 별도 + 디자인 공유 | 반응형 자유도, 일관된 브랜딩 |

---

## 관련 문서

### Research
- [Tossfeed 분석](./research/external/01-tossfeed-analysis.md)
- [n8n Community 분석](./research/external/02-n8n-community-analysis.md)
- [콘텐츠 도구 비교](./research/external/03-content-tools-comparison.md)
- [Firestore 댓글 Best Practices](./research/external/04-comment-system-best-practices.md)
- [타로 프로젝트 구조](./research/internal/01-tarot-project-structure.md)
- [MD 서빙 분석](./research/internal/02-md-content-serving-analysis.md)
- [커뮤니티 기능 분석](./research/internal/03-community-features-analysis.md)
- [레이아웃 시스템 분석](./research/internal/04-layout-system-analysis.md)

### Related Initiatives
- [커뮤니티 확장 (Draft)](../drafts/community-expansion/main.md)

---

## 코드 변경 이력

| 날짜 | 파일 | 변경 내용 |
|------|------|----------|
| 2026-01-24 | next.config.js | 미사용 @next/mdx 설정 제거 |
| 2026-01-24 | package.json | 미사용 nodemon 스크립트 제거 |

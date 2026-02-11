# 콘텐츠 시스템 확장성 개선 및 점성술 콘텐츠화

> **상태**: 🔄 Phase 1 준비
> **시작일**: 2026-02-01
> **참여자**: Human, Claude
> **선행 작업**: astrology-integration initiative (완료)

---

## 1. 배경 및 문제 정의

타로 서비스의 콘텐츠 시스템을 확장하여 점성술(Astrology) 콘텐츠를 체계적으로 관리하고, 전체 콘텐츠 시스템의 확장성을 개선합니다.

### 현재 상황

**기존 Arcana 콘텐츠 시스템**:
- 78개 타로 카드 콘텐츠를 JSON + 선택적 Markdown 이중 레이어 구조로 관리
- Static Site Generation (SSG)으로 SEO 최적화
- Zod 스키마 기반 타입 안전성 보장
- AI 해석 시스템과 통합 (prompt.service.ts)

**점성술 기능 구현 완료**:
- Sun Sign, Decan, Element, Moon Sign, Rising Sign 계산 로직 구현 완료
- Moon Phase, Mercury Retrograde, Element Compatibility 환경 데이터 구현 완료
- AI 프롬프트 통합 완료 (generateDailyAstrologyContext)
- **문제**: 콘텐츠가 코드에 하드코딩되어 있어 관리 및 확장 어려움

### 식별된 문제점

1. **SEO 미흡**: Schema.org JSON-LD 구조화 데이터 누락
2. **콘텐츠 관리 부재**: Admin UI 없어 JSON 직접 수정 필요
3. **점성술 콘텐츠 분산**: 코드 내 하드코딩 (72개 콘텐츠 필요)
4. **확장성 제한**: 새로운 콘텐츠 시리즈 추가 시 중복 작업

---

## 2. 목표

### Goal 1: 콘텐츠 시스템 확장성 개선

- Schema.org 구조화 데이터 추가로 SEO 강화
- Admin UI를 통한 콘텐츠 관리 시스템 구축
- 새로운 콘텐츠 시리즈 추가를 위한 확장 가능한 아키텍처 설계

### Goal 2: 점성술 콘텐츠화

- Moon Phase 해석 8개 콘텐츠 작성
- Element Compatibility 해석 16개 콘텐츠 작성
- Mercury Retrograde 메시지 콘텐츠 작성
- Arcana 시스템과 유사한 관리 구조 적용

---

## 3. 기술적 맥락 (다음 Agent를 위한 Context)

### 3.1 기존 Arcana 콘텐츠 시스템 아키텍처

**파일 구조**:
```
src/app/tarot/
├── _data/cards/
│   ├── major/
│   │   ├── 00-fool.json              # 핵심 콘텐츠 (summary, detailed message)
│   │   ├── 01-magician.json
│   │   └── ...
│   ├── minor/
│   │   ├── wands/
│   │   ├── cups/
│   │   ├── swords/
│   │   └── pentacles/
│   └── index.ts                       # Auto-generated card imports
├── (arcana)/arcana/[id]/
│   └── page.tsx                       # SSG 페이지 (78개 카드)
└── _lib/services/prompt.service.ts    # AI 프롬프트 통합
```

**JSON 스키마 예시** (`00-fool.json`):
```json
{
  "id": "00-fool",
  "name": "The Fool",
  "nameKo": "바보",
  "arcana": "major",
  "number": 0,
  "keywords": ["시작", "순수", "모험"],
  "summary": "새로운 시작과 무한한 가능성",
  "message": {
    "general": "...",
    "love": "...",
    "career": "...",
    "health": "..."
  },
  "symbolism": "...",
  "astrology": {
    "planet": "천왕성",
    "element": "공기"
  }
}
```

**Zod 검증** (`src/app/tarot/_data/cards/schema.ts`):
```typescript
export const CardDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameKo: z.string(),
  arcana: z.enum(['major', 'minor']),
  // ... 타입 안전성 보장
})
```

**Static Generation** (`src/app/tarot/(arcana)/arcana/[id]/page.tsx`):
```typescript
export async function generateStaticParams() {
  return allCards.map(card => ({ id: card.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // SEO 메타데이터 생성
  // OG 이미지, 타이틀, 설명 등
}
```

**AI 통합** (`src/app/tarot/_lib/services/prompt.service.ts`):
```typescript
class PromptService {
  buildTarotReadingPrompt(cards: TarotCard[], userContext?: UserContext) {
    // 카드 콘텐츠를 AI 프롬프트에 주입
    const cardDescriptions = cards.map(card =>
      `${card.name}: ${card.summary}\n키워드: ${card.keywords.join(', ')}`
    )
  }
}
```

**콘텐츠 업데이트 플로우**:
1. JSON 파일 수정 (`_data/cards/major/00-fool.json`)
2. 스크립트 실행 (`npm run generate:card-imports`)
3. `_data/cards/index.ts` 자동 재생성
4. SSG 빌드 시 78개 페이지 자동 생성

### 3.2 완료된 점성술 통합 구현 (astrology-integration)

**구현 위치**: `src/app/tarot/_lib/features/zodiac/`

**핵심 기능 (모두 구현 완료)**:

1. **Moon Phase 계산** (`utils/calculate-moon-phase.ts`):
   - Jean Meeus 알고리즘 기반 공식 계산
   - 외부 API 불필요, <1ms 계산 속도
   - 8가지 위상: New Moon, Waxing Crescent, First Quarter, Waxing Gibbous, Full Moon, Waning Gibbous, Last Quarter, Waning Crescent
   - 타입: `MoonPhase`, `MoonPhaseInfo`

2. **Mercury Retrograde 데이터** (`constants/mercury-retrograde.ts`):
   - 2026-2027 역행 기간 정적 데이터
   - 연 3-4회 발생, 매년 초 수동 업데이트
   - 함수: `isMercuryRetrograde(date)`, `getMercuryRetrogradeMessage(isRetrograde)`

3. **Element Compatibility** (`constants/element-compatibility.ts`):
   - 16가지 조합 (Fire/Earth/Air/Water × 4)
   - 점수 범위: 0.8 (긴장) ~ 1.3 (강한 조화)
   - 함수: `getElementCompatibility(userElement, todayElement)`
   - **현재 상태**: 16개 조합의 description/keyword가 코드에 하드코딩

4. **Daily Context 생성** (`utils/generate-daily-context.ts`):
   - 사용자 프로필 + 환경 데이터 통합
   - 함수: `generateDailyAstrologyContext(userElement?, date, options?)`
   - 반환 타입: `DailyAstrologyContext`

5. **AI 프롬프트 통합** (`builders/astrology-profile-builder.ts`):
   - `buildAstrologyAnalysisContext()` 확장 (dailyContext 옵션 추가)
   - `generatePromptDescription()` 내부에서 일일 에너지 섹션 추가
   - ProfileService.getAstrologyAnalysisContext()에서 호출

**콘텐츠 현황 (코드 하드코딩 상태)**:

| 콘텐츠 유형 | 수량 | 현재 위치 | 상태 |
|-----------|------|----------|------|
| Sun Sign 설명 | 12개 | `constants/zodiac-signs.ts` | ✅ 완료 |
| Decan 설명 | 36개 | `constants/decans.ts` | ✅ 완료 |
| **Moon Phase 해석** | **8개** | **코드 하드코딩** | **⚠️ 콘텐츠화 필요** |
| **Element 궁합 문구** | **16개** | **코드 하드코딩** | **⚠️ 콘텐츠화 필요** |
| **역행 메시지** | **2개** | **코드 하드코딩** | **⚠️ 콘텐츠화 필요** |

**AI Inject Pattern** (`src/app/api/tarot/interpretation/route.ts`):
```typescript
// 기존 패턴 (Arcana 카드 콘텐츠 주입)
const cards = request.cards.map(c => getCardById(c.cardId))
const prompt = promptService.buildTarotReadingPrompt(cards, userContext)

// 확장된 패턴 (점성술 컨텍스트 주입)
const astrologyContext = await profileService.getAstrologyAnalysisContext(userId, true)
// → generateDailyAstrologyContext() 자동 호출
// → AI 프롬프트에 "=== 오늘의 점성술 에너지 ===" 섹션 추가
```

### 3.3 SEO 현황

**구현된 항목** ✅:
- Static Site Generation (78개 카드 페이지)
- Metadata API (title, description, keywords)
- Open Graph 태그 (og:title, og:description, og:image)
- Twitter Cards
- Canonical URLs

**누락된 항목** 🔴:
- **Schema.org JSON-LD** 구조화 데이터
  - TarotCard 엔티티 정의 필요
  - Person (타로리더) 정의 필요
  - Organization (서비스) 정의 필요

### 3.4 Admin UI 부재 문제

**현재 콘텐츠 수정 프로세스**:
1. 개발자가 JSON 파일 직접 수정
2. Git commit
3. Deploy
4. SSG 빌드

**필요한 기능**:
- 콘텐츠 편집 UI (마크다운 에디터)
- 미리보기 기능
- 버전 관리 (기존 Zod 검증 활용)
- 승인 워크플로우 (선택적)

**참고 구현**:
- Admin 시스템 이미 존재: `src/features/admin/`
- Bulletproof Architecture 패턴 적용
- 확장 가능: AdminContentService 추가

### 3.5 콘텐츠 시리즈 확장 시나리오

**현재 시리즈**:
- Arcana (78개 카드)
- Zodiac (12개 별자리, 36개 데칸)

**향후 확장 가능성**:
- **점성술 콘텐츠** (본 initiative):
  - Moon Phase 해석 (8개)
  - Element Compatibility (16개)
  - Mercury Retrograde 메시지 (2개)
  - Sun×Moon 조합 (144개) - 향후

- **기타 시리즈**:
  - Numerology (숫자학)
  - Runes (룬 문자)
  - I Ching (주역)

**확장 시 필요사항**:
- 콘텐츠 스키마 템플릿화
- 공통 Admin UI 컴포넌트
- SSG 파이프라인 재사용
- AI 프롬프트 주입 패턴 표준화

### 3.6 핵심 기술 패턴 및 파일 위치

**Inject Pattern** (AI 프롬프트 컨텍스트 주입):
```typescript
// 위치: src/app/api/tarot/interpretation/route.ts
// 패턴: 콘텐츠를 AI 프롬프트에 동적으로 주입

// 1. 콘텐츠 로드
const cards = request.cards.map(c => getCardById(c.cardId))

// 2. 프롬프트 빌드 (콘텐츠 주입)
const prompt = promptService.buildTarotReadingPrompt(cards, userContext)

// 3. AI 호출
const interpretation = await ai.generateInterpretation(prompt)
```

**Static Generation Pattern**:
```typescript
// 위치: src/app/tarot/(arcana)/arcana/[id]/page.tsx
export async function generateStaticParams() {
  // 모든 콘텐츠 ID를 빌드 타임에 생성
  return allCards.map(card => ({ id: card.id }))
}

export async function generateMetadata({ params }: Props) {
  // SEO 메타데이터 생성
  const card = getCardById(params.id)
  return {
    title: `${card.nameKo} - ${card.name}`,
    description: card.summary,
    openGraph: { ... }
  }
}
```

**Zod Validation Pattern**:
```typescript
// 위치: src/app/tarot/_data/cards/schema.ts
export const CardDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  // ... 런타임 검증 + TypeScript 타입 추론
})

// 사용:
const card = CardDataSchema.parse(jsonData) // 타입 안전성 보장
```

**Branded Types Pattern**:
```typescript
// 위치: src/features/admin/types/branded.ts
export type FirebaseUserId = string & { readonly __brand: 'FirebaseUserId' }

// 타입 안전성: 일반 string과 구분
function getUserProfile(userId: FirebaseUserId) { ... }
```

### 3.7 의존 라이브러리 및 도구

- **Next.js 15**: App Router, SSG, Server Actions
- **Zod**: 스키마 검증 및 타입 추론
- **Tailwind v4**: @theme 토큰 기반 스타일링
- **Framer Motion**: 애니메이션
- **TanStack Query**: 데이터 캐싱
- **NextAuth**: OAuth 인증
- **Firebase**: Auth, Firestore
- **PostHog**: 이벤트 트래킹

### 3.8 프로젝트 디렉토리 컨벤션

- **파일명**: kebab-case (`tarot-nav.tsx`, `use-reading-session.ts`)
- **디렉토리**: kebab-case (`_components/navigation/`, `_lib/hooks/`)
- **라우팅 제외**: `_` prefix (Next.js App Router 규칙)
- **Bulletproof Architecture**: Features는 `src/features/` 하위

---

## 4. 범위

### In Scope

**Phase 1: 콘텐츠 시스템 기반 강화**
- Schema.org JSON-LD 구조화 데이터 추가
- Admin UI 콘텐츠 관리 시스템 구축
- 콘텐츠 스키마 템플릿화

**Phase 2: 점성술 콘텐츠 작성 및 마이그레이션**
- Moon Phase 해석 8개 JSON 작성
- Element Compatibility 해석 16개 JSON 작성
- Mercury Retrograde 메시지 JSON 작성
- 기존 하드코딩 코드를 콘텐츠 로드 방식으로 리팩토링

**Phase 3: AI 통합 및 검증**
- 점성술 콘텐츠를 AI 프롬프트에 주입
- 기존 inject pattern 확장
- E2E 테스트

### Out of Scope

- Sun×Moon 조합 144개 콘텐츠 (향후 Phase 4)
- Numerology, Runes 등 다른 콘텐츠 시리즈
- 사용자 생성 콘텐츠 (UGC) 시스템
- 다국어 지원 (현재 한국어만)

---

## 5. 세부 주제 (Subtopics)

| ID | 주제 | Owner | 카테고리 | 우선순위 | 상태 |
|----|------|-------|----------|----------|------|
| 01 | [Schema.org 구조화 데이터](subtopics/01-schema-org-structured-data.md) | 🤖 AI | implementation | high | pending |
| 02 | [Admin 콘텐츠 관리 UI](subtopics/02-admin-content-management.md) | 🤖 AI | implementation | high | pending |
| 03 | [점성술 콘텐츠 스키마 설계](subtopics/03-astrology-content-schema.md) | 🤖 AI | design | critical | pending |
| 04 | [Moon Phase 콘텐츠 작성](subtopics/04-moon-phase-content.md) | 👤 Human | content | medium | pending |
| 05 | [Element Compatibility 콘텐츠](subtopics/05-element-compatibility-content.md) | 👤 Human | content | medium | pending |
| 06 | [콘텐츠 마이그레이션 및 AI 통합](subtopics/06-content-migration-ai-integration.md) | 🤖 AI | implementation | high | pending |

---

## 6. 결정 사항

| Subtopic | 결정 | 날짜 | 근거 |
|----------|------|------|------|
| #03 스키마 설계 | Arcana와 동일한 이중 레이어 구조 채택 | 2026-02-01 | 기존 패턴 재사용, 학습 비용 최소화 |
| #03 스키마 설계 | JSON 파일은 `_data/astrology/` 하위에 위치 | 2026-02-01 | 콘텐츠 종류별 격리 |
| #02 Admin UI | 기존 Admin 시스템 확장 (새 Feature 추가) | 2026-02-01 | Bulletproof 패턴 일관성 유지 |

---

## 7. 구현 우선순위

### Phase 1: 기반 강화 (P0)
1. Schema.org 구조화 데이터 (#01)
2. Admin 콘텐츠 관리 UI (#02)
3. 점성술 콘텐츠 스키마 설계 (#03)

### Phase 2: 콘텐츠 작성 (P1)
4. Moon Phase 콘텐츠 작성 (#04)
5. Element Compatibility 콘텐츠 작성 (#05)

### Phase 3: 통합 (P1)
6. 콘텐츠 마이그레이션 및 AI 통합 (#06)

---

## 8. 다음 단계

1. ⏭️ Subtopic #01 시작: Schema.org 구조화 데이터 추가
2. ⏭️ Subtopic #02: Admin 콘텐츠 관리 UI 설계 및 구현
3. ⏭️ Subtopic #03: 점성술 콘텐츠 스키마 설계
4. ⏭️ Subtopic #04-05: 콘텐츠 작성 (Human)
5. ⏭️ Subtopic #06: 기존 코드를 콘텐츠 로드 방식으로 리팩토링

---

## 9. 참고 자료

### 기존 시스템 문서
- [Arcana Content Schema](../../../src/app/tarot/_data/cards/schema.ts)
- [Astrology Integration Initiative](../astrology-integration/main.md)
- [Zodiac Feature Documentation](../../../src/app/tarot/_docs/03-features/astrology/)

### 구현 참고
- [Admin Feature (Bulletproof Pattern)](../../../src/features/admin/)
- [Prompt Service (AI Inject Pattern)](../../../src/app/tarot/_lib/services/prompt.service.ts)
- [Card SSG Page](../../../src/app/tarot/(arcana)/arcana/[id]/page.tsx)

### 외부 리소스
- [Schema.org Vocabulary](https://schema.org/)
- [Next.js SSG Documentation](https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation)
- [Zod Documentation](https://zod.dev/)

---

## 10. 성공 기준

### Phase 1
- [ ] Schema.org JSON-LD가 모든 Arcana 페이지에 적용
- [ ] Admin UI에서 Arcana 콘텐츠 수정 가능
- [ ] 점성술 콘텐츠 스키마 정의 및 검증 완료

### Phase 2
- [ ] Moon Phase 8개 콘텐츠 JSON 작성 완료
- [ ] Element Compatibility 16개 콘텐츠 JSON 작성 완료
- [ ] Mercury Retrograde 메시지 JSON 작성 완료

### Phase 3
- [ ] 기존 하드코딩 코드가 콘텐츠 로드 방식으로 전환
- [ ] AI 프롬프트에 점성술 콘텐츠 정상 주입
- [ ] E2E 테스트 통과

---

## 11. 리스크 및 대응 방안

| 리스크 | 영향도 | 대응 방안 |
|--------|--------|----------|
| Schema.org 타입 불일치 | 중 | 타로 특화 Schema 정의, 기존 Thing 타입 확장 |
| Admin UI 복잡도 증가 | 중 | 단계별 구현, MVP 먼저 (편집 기능만) |
| 콘텐츠 품질 관리 | 고 | Human 리뷰 프로세스, AI 검수 자동화 |
| 기존 코드 영향 | 중 | 하위 호환성 유지, Feature Flag 활용 |

---

_이 initiative는 astrology-integration의 후속 작업으로, 구현된 점성술 기능의 콘텐츠를 체계적으로 관리하기 위한 시스템을 구축합니다._

# Subtopic #06: 콘텐츠 마이그레이션 및 AI 통합

> **상태**: decided ✅
> **Owner**: 🤖 AI
> **우선순위**: high
> **의존성**: #03, #04, #05

---

## 목표

하드코딩된 점성술 콘텐츠를 JSON 로드 방식으로 전환하고, AI 프롬프트 통합을 완료합니다.

## 배경

**현재 상황**:
- Moon Phase 해석이 `calculate-moon-phase.ts`에 하드코딩
- Element Compatibility가 `element-compatibility.ts`에 하드코딩
- AI 프롬프트에 기본 정보만 주입됨

**목표**:
- 로직(계산)과 콘텐츠(해석)를 완전히 분리
- 풍부한 콘텐츠를 AI 프롬프트에 주입
- 하위 호환성 유지

## 범위

### In Scope
- Moon Phase 콘텐츠 로드 유틸리티 구현
- Element Compatibility 콘텐츠 로드 유틸리티 구현
- 기존 함수 리팩토링 (하위 호환 유지)
- AI 프롬프트에 콘텐츠 주입
- 유닛 테스트

### Out of Scope
- Mercury Retrograde (이미 정적 데이터로 구현됨)
- Admin UI 통합 (Subtopic #02의 후속 작업)

## 구현 계획

### 1. 콘텐츠 로드 서비스 생성

**파일**: `src/app/tarot/_lib/features/zodiac/services/content.service.ts` (NEW)

```typescript
import { allMoonPhases, allElementCompatibilities } from '@/tarot/_data/astrology'
import type { MoonPhase, Element } from '../types'
import type {
  MoonPhaseContent,
  ElementCompatibilityContent
} from '@/tarot/_data/astrology/schema'

export class AstrologyContentService {
  /**
   * Moon Phase 콘텐츠 조회
   */
  getMoonPhaseContent(phase: MoonPhase): MoonPhaseContent {
    const content = allMoonPhases.find(p => p.phase === phase)
    if (!content) {
      throw new Error(`Moon phase content not found: ${phase}`)
    }
    return content
  }

  /**
   * Element Compatibility 콘텐츠 조회
   */
  getElementCompatibilityContent(
    userElement: Element,
    todayElement: Element
  ): ElementCompatibilityContent {
    const id = `${userElement}-${todayElement}`
    const content = allElementCompatibilities.find(c => c.id === id)
    if (!content) {
      throw new Error(`Element compatibility content not found: ${id}`)
    }
    return content
  }

  /**
   * AI 프롬프트용 컨텍스트 생성
   */
  buildMoonPhasePromptContext(phase: MoonPhase): string {
    const content = this.getMoonPhaseContent(phase)
    return content.aiPromptContext
  }

  buildElementCompatibilityPromptContext(
    userElement: Element,
    todayElement: Element
  ): string {
    const content = this.getElementCompatibilityContent(userElement, todayElement)
    return content.aiPromptContext
  }
}

// Singleton
let instance: AstrologyContentService | null = null

export function getAstrologyContentService(): AstrologyContentService {
  if (!instance) {
    instance = new AstrologyContentService()
  }
  return instance
}
```

### 2. 기존 함수 리팩토링

#### 2.1 Moon Phase Info 리팩토링

**파일**: `src/app/tarot/_lib/features/zodiac/utils/calculate-moon-phase.ts` (MODIFY)

**Before**:
```typescript
const MOON_PHASE_INFO: Record<MoonPhase, { energy: string, tarotImplication: string }> = {
  'New Moon': {
    energy: '시작, 의도 설정',
    tarotImplication: '새 프로젝트 질문에 긍정적'
  },
  // ... 하드코딩
}

export function getMoonPhaseInfo(date: Date = new Date()): MoonPhaseInfo {
  const phase = getMoonPhase(date)
  return {
    phase,
    illumination: calculateIllumination(cyclePosition),
    cycleDay: Math.floor(daysSince % LUNAR_CYCLE) + 1,
    ...MOON_PHASE_INFO[phase]
  }
}
```

**After**:
```typescript
import { getAstrologyContentService } from '../services/content.service'

// MOON_PHASE_INFO 삭제

export function getMoonPhaseInfo(date: Date = new Date()): MoonPhaseInfo {
  const phase = getMoonPhase(date)
  const content = getAstrologyContentService().getMoonPhaseContent(phase)
  
  const daysSince = (date.getTime() - KNOWN_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24)
  const cyclePosition = (daysSince % LUNAR_CYCLE) / LUNAR_CYCLE

  return {
    phase,
    illumination: Math.round(cyclePosition <= 0.5 
      ? cyclePosition * 2 * 100 
      : (1 - cyclePosition) * 2 * 100),
    cycleDay: Math.floor(daysSince % LUNAR_CYCLE) + 1,
    energy: content.energy.title,
    tarotImplication: content.tarotApplication.general
  }
}

/**
 * AI 프롬프트용 상세 데이터 (NEW)
 */
export function getMoonPhaseData(date: Date = new Date()) {
  const phase = getMoonPhase(date)
  const content = getAstrologyContentService().getMoonPhaseContent(phase)
  const info = getMoonPhaseInfo(date)
  
  return {
    ...info,
    keywords: content.energy.keywords,
    description: content.energy.description,
    aiPromptContext: content.aiPromptContext
  }
}
```

#### 2.2 Element Compatibility 리팩토링

**파일**: `src/app/tarot/_lib/features/zodiac/constants/element-compatibility.ts` (MODIFY)

**Before**:
```typescript
export const ELEMENT_COMPATIBILITY: ElementCompatibility[] = [
  { userElement: 'fire', todayElement: 'fire', score: 1.3, description: '열정이 배가되는 날', keyword: '확장' },
  // ... 16개 하드코딩
]

export function getElementCompatibility(
  userElement: Element,
  todayElement: Element
): ElementCompatibility {
  const result = ELEMENT_COMPATIBILITY.find(...)
  if (!result) throw new Error(...)
  return result
}
```

**After**:
```typescript
import { getAstrologyContentService } from '../services/content.service'

// ELEMENT_COMPATIBILITY 배열 삭제

export function getElementCompatibility(
  userElement: Element,
  todayElement: Element
): ElementCompatibility {
  const content = getAstrologyContentService().getElementCompatibilityContent(
    userElement,
    todayElement
  )

  return {
    userElement: content.userElement,
    todayElement: content.todayElement,
    score: content.score,
    description: content.compatibility.description,
    keyword: content.compatibility.keyword
  }
}

// 기존 함수들은 하위 호환성 유지
export function getCompatibilityScore(...) { ... }
export function getEnergyLevel(...) { ... }

/**
 * AI 프롬프트용 상세 데이터 (NEW)
 */
export function getElementCompatibilityData(
  userElement: Element,
  todayElement: Element
) {
  const content = getAstrologyContentService().getElementCompatibilityContent(
    userElement,
    todayElement
  )

  return {
    ...getElementCompatibility(userElement, todayElement),
    title: content.compatibility.title,
    advice: content.compatibility.advice,
    tarotApplication: content.tarotApplication,
    aiPromptContext: content.aiPromptContext
  }
}
```

### 3. AI 프롬프트 통합 강화

**파일**: `src/app/tarot/_lib/features/zodiac/utils/generate-daily-context.ts` (MODIFY)

**Before**:
```typescript
export function formatDailyContextForPrompt(context: DailyAstrologyContext): string {
  const parts: string[] = []
  parts.push('=== 오늘의 점성술 에너지 ===')
  parts.push(`달 위상: ${context.moonPhase} - ${context.moonPhaseInfo.energy}`)
  // ... 기본 정보만
  return parts.join('\n')
}
```

**After**:
```typescript
import { getMoonPhaseData } from './calculate-moon-phase'
import { getElementCompatibilityData } from '../constants/element-compatibility'

export function formatDailyContextForPrompt(context: DailyAstrologyContext): string {
  const parts: string[] = []
  parts.push('=== 오늘의 점성술 에너지 ===\n')

  // 1. Moon Phase (상세)
  const moonData = getMoonPhaseData(new Date(context.date))
  parts.push(`🌙 **${moonData.phase}** (${moonData.illumination}%)`)
  parts.push(`에너지: ${moonData.description}`)
  parts.push(`키워드: ${moonData.keywords.join(', ')}`)
  parts.push(`타로 적용: ${moonData.tarotImplication}`)
  parts.push(`AI 가이드: ${moonData.aiPromptContext}\n`)

  // 2. Element Compatibility (상세)
  if (context.userElement && context.moonElement) {
    const compatData = getElementCompatibilityData(context.userElement, context.moonElement)
    parts.push(`🔥 **${context.userElement.toUpperCase()} × ${context.moonElement.toUpperCase()}**`)
    parts.push(`${compatData.title} (${compatData.keyword})`)
    parts.push(`설명: ${compatData.description}`)
    parts.push(`조언: ${compatData.advice}`)
    parts.push(`타로 적용: ${compatData.tarotApplication.general}`)
    parts.push(`AI 가이드: ${compatData.aiPromptContext}\n`)
  }

  // 3. Mercury Retrograde (기존 유지)
  if (context.mercuryRetrograde) {
    parts.push('⚠️ **수성 역행 기간**')
    parts.push(context.mercuryMessage || '')
  }

  return parts.join('\n')
}
```

### 4. Index 파일 업데이트

**파일**: `src/app/tarot/_lib/features/zodiac/index.ts` (MODIFY)

```typescript
// Services 추가
export {
  getAstrologyContentService,
  type AstrologyContentService
} from './services/content.service'

// 상세 데이터 함수 export
export { getMoonPhaseData } from './utils/calculate-moon-phase'
export { getElementCompatibilityData } from './constants/element-compatibility'
```

## 구현 체크리스트

### Service Layer
- [ ] AstrologyContentService 구현
- [ ] getMoonPhaseContent() 테스트
- [ ] getElementCompatibilityContent() 테스트
- [ ] Singleton 패턴 검증

### Refactoring
- [ ] calculate-moon-phase.ts 리팩토링
- [ ] element-compatibility.ts 리팩토링
- [ ] generate-daily-context.ts AI 프롬프트 강화
- [ ] 하위 호환성 검증 (기존 함수 동작 유지)

### Integration
- [ ] AI 프롬프트에 콘텐츠 주입 확인
- [ ] E2E 테스트 (실제 리딩에서 동작 확인)
- [ ] 기존 테스트 통과

### Documentation
- [ ] 마이그레이션 가이드 작성
- [ ] JSDoc 주석 업데이트
- [ ] README 업데이트

## 마이그레이션 검증

### 1. 하위 호환성 테스트

```typescript
// Before와 After의 결과가 동일해야 함
const before = MOON_PHASE_INFO['New Moon']
const after = getMoonPhaseInfo(new Date()).energy

expect(after).toContain(before.energy) // '시작, 의도 설정' 포함
```

### 2. AI 프롬프트 품질 테스트

```typescript
const context = generateDailyAstrologyContext('fire', new Date(), {
  userSunSign: 'leo',
  moonElement: 'fire'
})

const prompt = formatDailyContextForPrompt(context)

// 체크 항목
expect(prompt).toContain('AI 가이드:') // AI 프롬프트 컨텍스트 포함
expect(prompt).toContain('타로 적용:') // 타로 적용 방법 포함
expect(prompt).toContain('조언:') // 실용적 조언 포함
```

## 성공 기준

- [ ] 모든 하드코딩 제거 (MOON_PHASE_INFO, ELEMENT_COMPATIBILITY 배열)
- [ ] 콘텐츠 로드 방식으로 전환
- [ ] 기존 함수 하위 호환성 유지
- [ ] AI 프롬프트에 풍부한 콘텐츠 주입
- [ ] 유닛 테스트 통과
- [ ] E2E 테스트 통과

---

## ✅ 결론 (2026-02-01)

### 최종 설계 결정

1. **서비스 계층 추가**
   - `AstrologyContentService` (Singleton)
   - 콘텐츠 로드 및 캐싱
   - AI 프롬프트 컨텍스트 생성

2. **기존 코드 리팩토링**
   - `calculate-moon-phase.ts`: 하드코딩 제거, 콘텐츠 로드 방식 전환
   - `element-compatibility.ts`: 배열 제거, 콘텐츠 로드 방식 전환
   - `generate-daily-context.ts`: AI 프롬프트 강화

3. **하위 호환성 유지**
   - 기존 함수 시그니처 유지 (`getMoonPhaseInfo`, `getElementCompatibility`)
   - 새로운 상세 데이터 함수 추가 (`getMoonPhaseData`, `getElementCompatibilityData`)

4. **AI 프롬프트 통합**
   - `formatDailyContextForPrompt()` 강화
   - 풍부한 콘텐츠 주입 (description, keywords, advice, tarotApplication)

### 구현 순서

1. **Phase 1**: AstrologyContentService 구현
2. **Phase 2**: calculate-moon-phase.ts 리팩토링
3. **Phase 3**: element-compatibility.ts 리팩토링
4. **Phase 4**: generate-daily-context.ts AI 프롬프트 강화
5. **Phase 5**: 하위 호환성 테스트
6. **Phase 6**: E2E 테스트 (실제 리딩)

### 의존성

- **Blocked by**: #03 (스키마), #04 (Moon Phase 콘텐츠), #05 (Element 콘텐츠)
- **Blocks**: 없음 (마지막 단계)

### 다음 단계

→ PRD 생성 시 구현 태스크로 변환

---

_이 작업으로 콘텐츠와 로직이 완전히 분리되며, 향후 Admin UI를 통한 콘텐츠 관리가 가능해집니다._

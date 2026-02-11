# Subtopic 02: Moon Phase 계산 구현

## 상태
- **Status**: pending
- **Priority**: critical
- **Owner**: ai

## 문제

오늘의 달 위상(Moon Phase)을 계산하는 기능이 없음. 타로 리딩에 "오늘의 에너지" 맥락을 제공하기 위해 필요.

## 목표

Jean Meeus 알고리즘 기반 Moon Phase 계산 함수 구현

## 구현 계획

### 1. 파일 생성
- **위치**: `src/app/tarot/_lib/features/zodiac/utils/calculate-moon-phase.ts`

### 2. 타입 정의
```typescript
type MoonPhase =
  | "New Moon"
  | "Waxing Crescent"
  | "First Quarter"
  | "Waxing Gibbous"
  | "Full Moon"
  | "Waning Gibbous"
  | "Last Quarter"
  | "Waning Crescent"

interface MoonPhaseInfo {
  phase: MoonPhase
  illumination: number  // 0-100%
  cycleDay: number      // 1-29
  energy: string
  tarotImplication: string
}
```

### 3. 계산 함수 구현
- 기준점: 2000-01-06 18:14 UTC (New Moon)
- Lunar Cycle: 29.53058867일
- 8단계 위상 매핑

### 4. 헬퍼 함수
- `getMoonPhaseInfo(phase: MoonPhase): MoonPhaseInfo`
- 각 위상별 에너지 설명과 타로 적용 방법 반환

### 5. 테스트
- 알려진 New Moon/Full Moon 날짜로 검증
- Edge case 테스트 (경계 날짜)

## 영향 범위

- **신규 파일**: `utils/calculate-moon-phase.ts`
- **타입 추가**: `types.ts`에 MoonPhase, MoonPhaseInfo 추가
- **Export**: `index.ts`에 함수 export 추가

## 완료 조건

- [ ] `calculate-moon-phase.ts` 파일 생성
- [ ] `getMoonPhase(date: Date)` 함수 구현
- [ ] `getMoonPhaseInfo(phase)` 함수 구현
- [ ] 타입 정의 추가
- [ ] 8개 위상 에너지 설명 데이터 작성
- [ ] 알려진 날짜로 검증 (2026-02-01 등)

## 참고

- [data-schema.md 공식](../../../src/app/tarot/_docs/03-features/astrology/data-schema.md)
- [interpretation.md 해석 가이드](../../../src/app/tarot/_docs/03-features/astrology/interpretation.md)

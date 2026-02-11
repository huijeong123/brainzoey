# Subtopic 03: Mercury Retrograde 데이터

## 상태
- **Status**: pending
- **Priority**: high
- **Owner**: ai

## 문제

수성 역행 기간 데이터가 없어서 "오늘 수성이 역행 중인지" 판단 불가.

## 목표

2026-2027 수성 역행 기간 데이터 작성 및 판단 함수 구현

## 구현 계획

### 1. 파일 생성
- **위치**: `src/app/tarot/_lib/features/zodiac/constants/mercury-retrograde.ts`

### 2. 데이터 구조
```typescript
interface MercuryRetrogradePeriod {
  start: string      // "YYYY-MM-DD"
  end: string        // "YYYY-MM-DD"
  sign: ZodiacSign   // 역행이 일어나는 별자리
}

const MERCURY_RETROGRADE_2026: MercuryRetrogradePeriod[] = [
  { start: "2026-01-01", end: "2026-01-08", sign: "sagittarius" },
  { start: "2026-04-28", end: "2026-05-22", sign: "taurus" },
  { start: "2026-08-24", end: "2026-09-15", sign: "virgo" },
  { start: "2026-12-19", end: "2027-01-08", sign: "capricorn" },
]
```

### 3. 판단 함수
```typescript
function isMercuryRetrograde(date: Date): boolean
function getMercuryRetrogradeMessage(isRetrograde: boolean): string
```

## 완료 조건

- [ ] `mercury-retrograde.ts` 파일 생성
- [ ] 2026-2027 역행 기간 데이터 작성
- [ ] `isMercuryRetrograde()` 함수 구현
- [ ] `getMercuryRetrogradeMessage()` 함수 구현

# Subtopic 05: Daily Context 생성

## 상태
- **Status**: pending
- **Priority**: critical
- **Owner**: ai
- **의존성**: Subtopic 02, 03, 04

## 문제

개별 점성술 데이터는 있지만, 이를 통합하여 "오늘의 점성술 컨텍스트"를 생성하는 로직이 없음.

## 목표

사용자 프로필 + 오늘의 환경 데이터를 결합하여 Daily Astrology Context 생성

## 구현 계획

### 파일 생성
- **위치**: `src/app/tarot/_lib/features/zodiac/utils/generate-daily-context.ts`

### 생성 로직
1. 사용자 프로필 조회
2. Moon Phase 계산
3. Mercury Retrograde 확인
4. Element 궁합 계산
5. 에너지 레벨 판단

## 완료 조건

- [ ] `generate-daily-context.ts` 파일 생성
- [ ] `generateDailyAstrologyContext()` 함수 구현
- [ ] DailyAstrologyContext 타입 정의

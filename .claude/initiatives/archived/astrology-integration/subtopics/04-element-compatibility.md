# Subtopic 04: Element Compatibility

## 상태
- **Status**: pending
- **Priority**: high
- **Owner**: ai

## 문제

사용자 원소(Element)와 오늘의 달 원소 간 궁합 분석 기능 없음.

## 목표

16가지 원소 궁합 조합 데이터 및 조회 함수 구현

## 구현 계획

### 파일 생성
- **위치**: `src/app/tarot/_lib/features/zodiac/constants/element-compatibility.ts`

### 데이터
- 16가지 조합 (Fire/Earth/Air/Water × 4)
- 점수: 0.8 ~ 1.3

## 완료 조건

- [ ] `element-compatibility.ts` 파일 생성
- [ ] 16가지 조합 데이터 작성
- [ ] `getElementCompatibility()` 함수 구현

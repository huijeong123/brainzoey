# Subtopic 06: AI 프롬프트 통합

## 상태
- **Status**: pending
- **Priority**: medium
- **Owner**: ai
- **의존성**: Subtopic 05

## 문제

타로 리딩 AI 프롬프트에 점성술 컨텍스트가 반영되지 않아 개인화된 해석 불가.

## 목표

기존 AI 프롬프트에 Daily Astrology Context를 통합하여 점성술 기반 개인화 리딩 제공

## 구현 계획

### 프롬프트 통합
- AI 리딩 생성 함수에 astrologyContext 추가
- 프롬프트 템플릿에 점성술 섹션 추가
- 페르소나별 프롬프트에 점성술 맥락 통합

## 완료 조건

- [ ] AI 리딩 생성에 점성술 컨텍스트 추가
- [ ] 프롬프트 템플릿 수정
- [ ] 테스트: 점성술 O vs X 리딩 비교

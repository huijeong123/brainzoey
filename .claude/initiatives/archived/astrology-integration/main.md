# 점성술 기능 통합

> **상태**: 🔄 Phase 1 시작
> **시작일**: 2026-02-01
> **참여자**: Human, Claude

---

## 1. 배경 및 문제 정의

타로 서비스에 점성술(astrology) 기능을 통합하여 개인화된 리딩 제공:

1. **기반 구축 완료**: Sun Sign, Decan, Element, Moon Sign, Rising Sign 계산 로직 및 온보딩 플로우 구현됨
2. **환경 데이터 미구현**: Moon Phase, Mercury Retrograde 등 일일 변동 데이터 미구현
3. **AI 통합 부재**: 점성술 컨텍스트가 타로 리딩 AI 프롬프트에 통합되지 않음
4. **콘텐츠 부족**: 해석용 문구 (Moon Phase 8개, Element 궁합 16개) 미작성

## 2. 목표

- Moon Phase 계산 기능 구현 (공식 기반, API 불필요)
- Mercury Retrograde 데이터 구조 및 판단 로직 구현
- Element Compatibility Matrix 구현 (16가지 조합)
- Daily Astrology Context 생성 로직 구현
- AI 프롬프트에 점성술 컨텍스트 통합
- MVP 필수 콘텐츠 72개 작성 (현재 48/72)

## 3. 범위

### In Scope
- 환경 데이터 계산 (Moon Phase, Mercury Retrograde)
- 궁합 분석 (Element × Element)
- 일일 컨텍스트 생성 로직
- AI 프롬프트 통합
- 기본 해석 콘텐츠 작성

### Out of Scope
- VOC Moon (Void of Course) 계산
- Planetary Aspects (행성 간 각도)
- House System (하우스 계산)
- 실시간 Transit 분석
- Natal Chart 시각화

## 4. 세부 주제 (Subtopics)

| ID | 주제 | Owner | 카테고리 | 우선순위 | 상태 |
|----|------|-------|----------|----------|------|
| 01 | [문서 통합](subtopics/01-documentation-consolidation.md) | 🤖 AI | documentation | high | ✅ done |
| 02 | [Moon Phase 계산 구현](subtopics/02-moon-phase-calculation.md) | 🤖 AI | implementation | critical | pending |
| 03 | [Mercury Retrograde 데이터](subtopics/03-mercury-retrograde-data.md) | 🤖 AI | implementation | high | pending |
| 04 | [Element Compatibility](subtopics/04-element-compatibility.md) | 🤖 AI | implementation | high | pending |
| 05 | [Daily Context 생성](subtopics/05-daily-context-generation.md) | 🤖 AI | implementation | critical | pending |
| 06 | [AI 프롬프트 통합](subtopics/06-ai-prompt-integration.md) | 🤖 AI | implementation | medium | pending |

## 5. 결정 사항

| Subtopic | 결정 | 날짜 |
|----------|------|------|
| #02 Moon Phase | 공식 계산 방식 채택 (DB 저장 안 함) | 2026-02-01 |
| #03 Mercury | 정적 상수 데이터 (연간 배치 업데이트) | 2026-02-01 |
| #04 Element | 16가지 조합 정적 테이블 | 2026-02-01 |

### 상세 결정

**Moon Phase 구현 방식:**
- Jean Meeus 알고리즘 기반 공식 계산
- 기준점: 2000-01-06 18:14 UTC (New Moon)
- Lunar Cycle: 29.53058867일
- DB 저장 불필요 (실시간 계산)

**Mercury Retrograde:**
- 연 3-4회 역행 기간을 상수로 정의
- 2026-2027 데이터부터 시작
- 매년 초 수동 업데이트 (자동화는 향후 고려)

**Element Compatibility:**
- 1.3x (강한 조화) ~ 0.8x (긴장) 범위
- 해석용 가중치 (과학적 근거 아님, 전통 점성술 이론)

## 6. 구현 우선순위

### Phase 1: 데이터 레이어 (P0)
1. Moon Phase 계산 (#02)
2. Mercury Retrograde 상수 (#03)
3. Element Compatibility 테이블 (#04)

### Phase 2: 로직 레이어 (P0)
4. Daily Astrology Context 생성 (#05)

### Phase 3: AI 통합 (P1)
5. AI 프롬프트에 점성술 컨텍스트 추가 (#06)

## 7. 다음 단계

1. ✅ 문서 통합 완료 (research.md, data-schema.md 수정 + interpretation.md 생성)
2. ⏭️ Subtopic #02 시작: Moon Phase 계산 함수 구현
3. ⏭️ Subtopic #03: Mercury Retrograde 데이터 작성
4. ⏭️ Subtopic #04: Element Compatibility 구현

## 8. 참고 자료

- [Astrology Research](../../../src/app/tarot/_docs/03-features/astrology/research.md)
- [Data Schema](../../../src/app/tarot/_docs/03-features/astrology/data-schema.md)
- [Interpretation Guide](../../../src/app/tarot/_docs/03-features/astrology/interpretation.md)
- [Zodiac Implementation](../../../src/app/tarot/_lib/features/zodiac/)

# Reading History Tracker

> **Status**: Draft
> **Phase**: Initiate
> **Estimated Effort**: 80 hours (10 days)
> **Created**: 2026-02-04
> **Source**: Moved from reading-simulation-skill/features/backlog/feat-004

---

## Overview

사용자의 타로 리딩 이력을 추적하여 **개인화된 경험**을 제공하는 인프라 구축.

**Why Draft?**
- DB 스키마 설계 필요 (Firestore vs PostgreSQL)
- 데이터 파이프라인 구축 필요 (리딩 완료 → 자동 저장)
- 프라이버시 정책 수립 필요 (GDPR/개인정보보호법)
- Production 인프라 선행 필요

**Why Important?**
- 개인화된 경험 제공 ("나를 기억하는" 서비스)
- 과의존 방지 (반복 질문 감지)
- 재방문율 +25% 예상
- feat-003 (Experience Level Estimator) 정확도 향상 가능

---

## Goals

### Core Features

1. **리딩 히스토리 저장**
   - 질문, 스프레드, 카드, 해석, 페르소나
   - 최근 20개 리딩 조회 가능
   - 타임스탬프, 사용자 피드백

2. **반복 질문 감지**
   - 유사도 80% 이상 질문 자동 감지
   - "최근 2주간 같은 주제로 3번 질문하셨어요" 알림
   - 이전 조언 이행 여부 확인

3. **선호도 학습**
   - 선호 페르소나 자동 추천 (10회 중 7회 선택 시)
   - 선호 스프레드 학습
   - 선호 깊이 (light/balanced/deep)

4. **패턴 분석**
   - 주제별 빈도 (관계 60%, 진로 30%, ...)
   - 감정 트렌드 분석
   - 리딩 빈도 패턴

---

## Technical Architecture

### Database Schema

```sql
-- 리딩 기록 테이블 (PostgreSQL 예시)
CREATE TABLE reading_history (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  question TEXT,
  question_type VARCHAR(50),
  spread_type VARCHAR(50),
  persona_id VARCHAR(50),
  cards JSONB,
  interpretation TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_user_readings ON reading_history(user_id, created_at DESC);
CREATE INDEX idx_question_type ON reading_history(question_type);
```

**Alternative: Firestore**
```typescript
// readings_history/{userId}/readings/{readingId}
interface ReadingHistoryDocument {
  id: string
  userId: string
  question: string
  questionType: QuestionType
  spreadType: SpreadType
  personaId: PersonaId
  cards: DrawnCard[]
  interpretation: string
  userFeedback?: UserFeedback
  createdAt: Timestamp
}
```

### Data Pipeline

```typescript
// 리딩 완료 이벤트 훅
export async function onReadingComplete(reading: Reading) {
  // 1. 히스토리 저장
  await saveReadingHistory({
    userId: reading.userId,
    question: reading.question,
    spreadType: reading.spreadType,
    cards: reading.drawnCards,
    interpretation: reading.synthesis,
    createdAt: new Date()
  })

  // 2. 패턴 분석 (비동기)
  await analyzeUserPatterns(reading.userId)

  // 3. 선호도 업데이트 (비동기)
  await updateUserPreferences(reading.userId)
}
```

### Privacy Compliance

**GDPR/개인정보보호법 준수**:
- 사용자 동의 필수 (opt-in)
- 데이터 보존 기간: 6개월 (설정 가능)
- 삭제 요청 처리 (Right to be Forgotten)
- 익명화 옵션 (개인정보 제거)
- 데이터 다운로드 지원 (Data Portability)

---

## Three-Phase Plan

### Phase 1: Database Setup (Week 1-2, 16 hours)

**Goal**: 데이터 저장 인프라 구축

**Tasks**:
1. **DB 선택 결정** (4 hours)
   - Firestore vs PostgreSQL 비교
   - 비용, 확장성, 쿼리 성능 분석
   - Decision: [TBD]

2. **스키마 설계** (6 hours)
   - 리딩 히스토리 테이블 설계
   - 패턴 분석 테이블 (선택적)
   - 인덱스 최적화 (user_id, created_at)

3. **마이그레이션 스크립트** (4 hours)
   - 초기 스키마 생성
   - 테스트 데이터 시드
   - Rollback 스크립트

4. **프라이버시 UI** (2 hours)
   - 사용자 동의 체크박스
   - 데이터 삭제 요청 버튼
   - 보존 기간 설정

**Output**: 데이터 저장 준비 완료

### Phase 2: Data Pipeline (Week 2-3, 24 hours)

**Goal**: 리딩 완료 → 자동 저장 흐름 구축

**Tasks**:
1. **리딩 완료 이벤트 훅** (8 hours)
   - `onReadingComplete()` 함수 구현
   - Reading V2 machine 통합
   - 에러 핸들링 (retry logic)

2. **저장 로직 구현** (8 hours)
   - Repository pattern (ReadingHistoryRepository)
   - Firestore/PostgreSQL 어댑터
   - 트랜잭션 관리

3. **조회 API** (6 hours)
   - `GET /api/tarot/history` - 최근 20개 리딩
   - `GET /api/tarot/history/:id` - 특정 리딩 상세
   - Pagination 지원

4. **E2E 테스트** (2 hours)
   - 리딩 완료 → 저장 확인
   - 조회 API 테스트
   - 삭제 요청 테스트

**Output**: 데이터 저장 자동화 완료

### Phase 3: Analysis & Integration (Week 3-4, 40 hours)

**Goal**: 패턴 분석 + AI 프롬프트 통합

**Tasks**:
1. **반복 질문 감지** (10 hours)
   - 질문 유사도 계산 (Cosine similarity)
   - 2주간 3회 반복 감지 로직
   - 알림 메시지 UI

2. **선호도 계산** (8 hours)
   - 페르소나 빈도 계산
   - 스프레드 빈도 계산
   - 깊이 선호도 분석

3. **패턴 분석** (10 hours)
   - 주제별 빈도 (QuestionType 기반)
   - 감정 트렌드 (EmotionType 기반)
   - 리딩 빈도 패턴 (시간대별)

4. **AI 프롬프트 통합** (8 hours)
   - 히스토리 컨텍스트를 프롬프트에 추가
   - "이전에 X 조언을 드렸는데..." 멘트
   - 반복 질문 경고 멘트

5. **UI 개선** (4 hours)
   - 히스토리 페이지 (`/tarot/history`)
   - 리딩 상세 페이지
   - 패턴 인사이트 대시보드

**Output**: 개인화된 리딩 경험 제공

---

## Technology Stack

### Database
- **Option A**: Firestore (recommended for MVP)
  - Pros: 빠른 개발, 기존 인프라, 실시간 동기화
  - Cons: 복잡한 쿼리 제한, 비용 증가

- **Option B**: PostgreSQL (for scale)
  - Pros: 복잡한 쿼리, 트랜잭션, 비용 효율
  - Cons: 인프라 구축, 관리 복잡도

### Data Layer
- **Repository Pattern**: `ReadingHistoryRepository`
- **Service Layer**: `ReadingHistoryService`
- **API**: Next.js API routes

### Analytics
- **Similarity**: Cosine similarity (질문 벡터 비교)
- **Frequency**: Simple aggregation (COUNT, GROUP BY)

---

## Cost-Benefit Analysis

### Costs
- **Development**: 80 hours (10 days)
- **Infrastructure**: Firestore $10/month or PostgreSQL $20/month
- **Maintenance**: ~4 hours/month

### Benefits

**User Value**:
- 개인화된 경험 ("나를 기억하는" 서비스)
- 과의존 방지 (건강한 사용 유도)
- 재방문율 +25% 예상
- 사용자 만족도 +20% 예상

**Business Value**:
- 재방문 사용자 증가 → Luna 소비 증가
- 과의존 사용자 20% 감소 → 브랜드 이미지 개선

**Technical Value**:
- feat-003 (Experience Level) 정확도 향상 (히스토리 기반)
- feat-001 (Emotion) 트렌드 분석 가능
- feat-005 (Persona) 추천 개선

**ROI**:
- 80 hours investment
- 재방문율 +25% (MAU 5000 → 6250)
- 1250 users × 평균 3 리딩/월 × 평균 100 Luna = **375,000 Luna/월 증가**

---

## RICE Score

| Metric | Value | Rationale |
|--------|-------|-----------|
| **Reach** | 3,000 | 재방문 사용자 (MAU의 60%) |
| **Impact** | 2 (Medium) | 개인화 가치 높지만 핵심 아님 |
| **Confidence** | 50% | 인프라 복잡도, 프라이버시 이슈 |
| **Effort** | 10 days | DB 설계 + 파이프라인 + 분석 |

**Total**: (3,000 × 2 × 0.5) / 10 = **300**

---

## Decisions Needed

### Critical (Before Phase 1)

1. **DB 선택**
   - Firestore (빠른 MVP) vs PostgreSQL (확장성)
   - **Recommendation**: Firestore for v1, PostgreSQL for v2

2. **데이터 보존 기간**
   - 6개월 (권장) vs 1년 vs 무제한
   - **Recommendation**: 6개월 (자동 삭제)

3. **프라이버시 정책**
   - Opt-in (사용자 동의) vs Opt-out (기본 활성화)
   - **Recommendation**: Opt-in (GDPR 준수)

---

## Dependencies

### Blockers
- **DB 인프라**: Firestore 또는 PostgreSQL 구축
- **프라이버시 정책**: 법무 검토 필요
- **Reading V2 안정화**: 리딩 완료 이벤트 안정화

### Enables
- **feat-003**: Experience Level Estimator (히스토리 기반 정확도 향상)
- **feat-001**: Emotion Classifier (감정 트렌드 분석)
- **feat-005**: Persona Matcher (선호도 기반 추천)

---

## When to Resume?

**Triggers** (OR 조건):
1. **PMF 달성**: MAU 10,000+ (현재 5,000)
2. **재방문율 문제**: 재방문율 < 40% (개인화 필요)
3. **과의존 이슈**: 동일 질문 3회+ 사용자 > 10%

**Re-evaluation Criteria**:
- DB 인프라 구축 완료
- 프라이버시 정책 수립 완료
- Reading V2 안정화 완료

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| 프라이버시 이슈 | **High** | GDPR/개인정보보호법 준수, 법무 검토 |
| DB 성능 저하 | Medium | 적절한 인덱싱, TTL 설정 |
| 과도한 개인화 | Low | 사용자 설정으로 비활성화 가능 |
| 데이터 오용 | High | 명확한 사용 범위 정의, 감사 로그 |

---

## Future Enhancements (Out of Scope)

### ML-based Pattern Recognition
- 질문 임베딩 + Clustering
- 개인화된 조언 패턴 학습

### Cross-User Insights
- 유사한 고민을 가진 사용자 패턴
- 익명화된 집단 인사이트

### Gamification
- 리딩 스트릭 (연속 사용 일수)
- 성장 배지 (100회 리딩 달성)

---

## References

### Zenga 내부
- Reading V2 Machine: `src/features/tarot-reading/machine/reading.machine.ts`
- feat-003 Experience Estimator: `reading-simulation-skill/lib/experience-estimator.ts`
- feat-001 Emotion Classifier: `reading-simulation-skill/lib/emotion-classifier.ts`

### Initiative 소스
- [feat-004 스펙](../../reading-simulation-skill/features/backlog/feat-004-reading-history-tracker.md)

### External
- [GDPR Compliance Guide](https://gdpr.eu/)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [PostgreSQL Indexing](https://www.postgresql.org/docs/current/indexes.html)

---

**Next Action**: Monitor triggers → Revisit when MAU 10,000+ OR 재방문율 < 40%

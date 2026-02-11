# Reading Quality Agent Feature Roadmap

> **Version**: 1.0.0
> **Created**: 2026-02-04
> **Owner**: product-strategist
> **Status**: Active

---

## Executive Summary

Reading Quality Agent를 위한 9개 피처의 우선순위화된 로드맵입니다.
RICE 스코어와 MoSCoW 분류를 기반으로 4단계 실행 계획을 제시합니다.

### Key Metrics

| Metric | Value |
|--------|-------|
| Total Features | 9 |
| Completed | 1 (feat-009) |
| Backlog | 7 |
| Deferred | 1 (feat-004) |
| Estimated Duration | 6 months |

---

## RICE Priority Ranking

| Rank | ID | Feature | RICE Score | Priority | MoSCoW |
|------|----|---------|-----------:|----------|--------|
| 1 | feat-008 | Multi-dimensional Quality Metrics | **7,200** | P0 | Must |
| 2 | feat-002 | Question Type Classifier | **7,000** | P0 | Must |
| 3 | feat-001 | Emotion Classifier | **4,800** | P1 | Should |
| 4 | feat-006 | Depth Controller | **3,000** | P1 | Should |
| 5 | feat-005 | Persona Matcher | **2,800** | P1 | Should |
| 6 | feat-003 | User Experience Level Estimator | **1,333** | P2 | Could |
| 7 | feat-007 | Cultural Pattern Detector | **571** | P2 | Could |
| 8 | feat-004 | Reading History Tracker | **300** | P3 | Won't |
| - | feat-009 | Result Format Enhancement | N/A | Done | Must |

---

## Dependency Graph

```
                    ┌─────────────────────────────────┐
                    │  feat-008 Quality Metrics       │
                    │  (Foundation - No Dependencies) │
                    └─────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
            ┌───────────┐   ┌───────────┐   ┌───────────┐
            │ feat-002  │   │ feat-001  │   │ feat-006  │
            │ Question  │   │ Emotion   │   │ Depth     │
            │ Type      │   │ Classifier│   │ Controller│
            └───────────┘   └───────────┘   └───────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
┌───────────┐ ┌───────────┐ ┌───────────┐
│ feat-005  │ │ feat-007  │ │ feat-003  │
│ Persona   │ │ Cultural  │ │ Experience│
│ Matcher   │ │ Pattern   │ │ Level     │
└───────────┘ └───────────┘ └───────────┘


┌───────────────────────────────────────┐
│  feat-004 Reading History Tracker     │
│  (Independent - Infrastructure)       │
│  DEFERRED - Requires DB Schema        │
└───────────────────────────────────────┘


┌───────────────────────────────────────┐
│  feat-009 Result Format Enhancement   │
│  (Independent - UX)                   │
│  ✅ COMPLETED                          │
└───────────────────────────────────────┘
```

---

## Phased Roadmap

### Phase 1: Core Foundation (Month 1)

**Theme**: 품질 측정 기반 구축

**Goals**:
- 품질 메트릭 정의 및 구현
- 질문 유형 분류 기능 추가
- Agent 핵심 인프라 완성

| Week | Feature | Effort | Deliverable |
|------|---------|--------|-------------|
| 1-2 | feat-008 | 5 days | 5개 품질 메트릭 |
| 3-4 | feat-002 | 3 days | 질문 유형 분류기 |

**Success Criteria**:
- [ ] 5개 메트릭 모두 0-100 점수 산출
- [ ] 질문 유형 분류 정확도 80% 이상
- [ ] 시뮬레이션 결과에 품질 점수 포함

**Dependencies**: None (기반 인프라)

**Expected Impact**:
- 품질 개선 사이클 시간 50% 단축
- 구체성 점수 +20% 향상

---

### Phase 2: Intelligence Layer (Month 2-3)

**Theme**: 사용자 이해 및 맥락 파악

**Goals**:
- 감정 상태 파악
- 해석 깊이 조절
- 페르소나 자동 추천

| Week | Feature | Effort | Deliverable |
|------|---------|--------|-------------|
| 5-6 | feat-001 | 3 days | 감정 분류기 |
| 7-8 | feat-006 | 4 days | 깊이 조절기 |
| 9-10 | feat-005 | 5 days | 페르소나 매처 |

**Success Criteria**:
- [ ] 감정 분류 정확도 70% 이상
- [ ] 깊이별 해석 차별화 확인
- [ ] 페르소나 추천 만족도 70% 이상

**Dependencies**: feat-008, feat-002

**Expected Impact**:
- 공감도 점수 +15% 향상
- 통찰력 점수 +15% 향상
- 페르소나 만족도 +20% 향상

---

### Phase 3: Advanced Features (Month 4-6)

**Theme**: 고급 기능 및 개인화

**Goals**:
- 사용자 경험 레벨 추정
- 한국 문화 패턴 감지

| Month | Feature | Effort | Deliverable |
|-------|---------|--------|-------------|
| 4 | feat-003 | 3 days | 경험 레벨 추정기 |
| 5 | feat-007 | 7 days | 문화 패턴 감지기 |

**Success Criteria**:
- [ ] 경험 레벨 추정 가능
- [ ] 문화 패턴 5개 감지
- [ ] 문화 감수성 조언 생성

**Dependencies**: feat-005, feat-002

**Expected Impact**:
- 초보자 이해도 +20%
- 문화적 공감도 +20%

---

### Backlog: Infrastructure (Deferred)

**Theme**: 인프라 구축 (PMF 이후)

| Feature | Reason for Deferral |
|---------|---------------------|
| feat-004 | DB 스키마 설계 필요, 프라이버시 정책 수립 필요 |

**Prerequisites**:
- [ ] DB 스키마 설계 완료
- [ ] 프라이버시 정책 수립
- [ ] 데이터 파이프라인 구축

**Trigger Conditions**:
- PMF 달성 후
- 재방문 사용자 비율 40% 이상
- 개인화 요구 명확해질 때

---

## Timeline View

```
2026 Q1 (Feb-Mar)
├── Week 1-2: feat-008 Quality Metrics ████████████
├── Week 3-4: feat-002 Question Type   ██████████
├── Week 5-6: feat-001 Emotion         ███████
└── Week 7-8: feat-006 Depth           █████████

2026 Q2 (Apr-Jun)
├── Week 9-10: feat-005 Persona        ████████████
├── Week 11-14: feat-003 Experience    █████████
└── Week 15-20: feat-007 Cultural      ████████████████████

Backlog (TBD)
└── feat-004 History Tracker           ████████████████████████████
```

---

## MoSCoW Summary

### Must Have (P0)
핵심 기능, 없으면 Agent가 동작하지 않음

| ID | Feature | Status |
|----|---------|--------|
| feat-008 | Multi-dimensional Quality Metrics | Backlog |
| feat-002 | Question Type Classifier | Backlog |
| feat-009 | Result Format Enhancement | ✅ Done |

### Should Have (P1)
중요한 품질 향상, 우선순위 높음

| ID | Feature | Status |
|----|---------|--------|
| feat-001 | Emotion Classifier | Backlog |
| feat-006 | Depth Controller | Backlog |
| feat-005 | Persona Matcher | Backlog |

### Could Have (P2)
좋으면 추가, 리소스 여유 시

| ID | Feature | Status |
|----|---------|--------|
| feat-003 | User Experience Level Estimator | Backlog |
| feat-007 | Cultural Pattern Detector | Backlog |

### Won't Have (P3)
현재 버전에서는 안 함

| ID | Feature | Status | Reason |
|----|---------|--------|--------|
| feat-004 | Reading History Tracker | Deferred | 인프라 필요 |

---

## Risk Assessment

### High Risk

| Risk | Impact | Mitigation | Affected Features |
|------|--------|------------|-------------------|
| 한국어 NLP 정확도 | High | Rule-based fallback | feat-002, feat-007 |
| 주관적 품질 기준 | Medium | 캘리브레이션, 다양한 샘플 | feat-008 |

### Medium Risk

| Risk | Impact | Mitigation | Affected Features |
|------|--------|------------|-------------------|
| 감정 오분류 | Medium | 중립 톤 기본값 | feat-001 |
| 문화 고정관념 | Medium | 다양성 존중 | feat-007 |

### Low Risk

| Risk | Impact | Mitigation | Affected Features |
|------|--------|------------|-------------------|
| 페르소나 추천 오류 | Low | 수동 선택 허용 | feat-005 |
| 깊이 오판단 | Low | Balanced 기본값 | feat-006 |

---

## Success Metrics

### Phase 1 KPIs
- 품질 메트릭 커버리지: 100% (5개 모두)
- 질문 분류 정확도: 80%+
- 시뮬레이션 품질 점수 분산: CV < 30%

### Phase 2 KPIs
- 감정 분류 정확도: 70%+
- 공감도 점수 향상: +15%
- 페르소나 추천 수락률: 70%+

### Phase 3 KPIs
- 경험 레벨 추정 정확도: 60%+
- 문화 패턴 감지율: 80%+ (해당 질문)
- 사용자 만족도 향상: +20%

### Overall KPIs
- 전체 품질 점수 향상: +25%
- 사용자 만족도 향상: +30%
- 재방문율 향상: +15%

---

## Resource Requirements

### Development

| Phase | Effort | Skills Required |
|-------|--------|-----------------|
| Phase 1 | 8 days | NLP, TypeScript |
| Phase 2 | 12 days | NLP, Prompt Engineering |
| Phase 3 | 10 days | NLP, Cultural Research |

### Research

| Topic | Effort | Output |
|-------|--------|--------|
| 타로 커뮤니티 분석 | 3 days | 고민 패턴, 키워드 사전 |
| 한국 문화 연구 | 5 days | 문화 패턴 정의 |
| 페르소나 최적화 | 2 days | 페르소나-질문 매핑 |

---

## Review Schedule

| Milestone | Date | Review Items |
|-----------|------|--------------|
| Phase 1 Complete | Month 1 End | 품질 메트릭, 질문 분류 |
| Phase 2 Complete | Month 3 End | 감정, 깊이, 페르소나 |
| Phase 3 Complete | Month 6 End | 경험 레벨, 문화 패턴 |
| Quarterly Review | Every 3 months | 전체 로드맵 재평가 |

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-02-04 | Initial roadmap |

---

## References

- [index.json](./index.json) - Feature index
- [Subtopic 05: Reading Quality Agent](../subtopics/05-reading-quality-agent.md)
- [visual-system.md](../design/visual-system.md)
- [ux-guidelines.md](../design/ux-guidelines.md)

---

**Status**: Active
**Next Review**: Month 1 End
**Owner**: product-strategist

# Agent Prompt Improvements: Architect Advisor

**Last Updated**: 2026-02-04
**Total Improvements**: 5
**Current Agent Version**: 1.0.0
**Next Agent Update**: 1.1.0 (when 3+ improvements accumulated)

---

## Improvement Log

### 2026-02-04 (tarot-monetization-strategy)

**개선 1: 모델 비교 간소화**
- Source: Subtopic 01 (Luna 비용 구조 분석)
- Issue: 4-5개 모델 모두 상세 비교 → 정보 과부하
- Improvement: 권장 모델 + 대안 1개만 상세, 나머지는 참고 테이블
- Status: Pending

**개선 2: 아키텍처 결정 근거 강화**
- Source: Subtopic 02, 05, 07
- Issue: 여러 옵션 나열만 하고 선택 근거 부족
- Improvement: "왜 이 방식인가" 한 문장 근거 필수 포함
- Status: Pending

### 2026-02-04 (design-system-improvement)

**개선 3: Architecture Rationale 명시**
- Source: Subtopics 03-06
- Issue: 아키텍처 설계 시 구조만 제시, 근거 부족
- Improvement: Alternative structures 고려 여부 + trade-offs 명시
- Status: Pending

**개선 4: Incremental Validation**
- Source: Subtopics 03-06, 08
- Issue: 설계만 제시, 실제 적용 테스트 부족 (Subtopic 08에서 일괄 검증)
- Improvement: 각 subtopic에서 mini-verification 즉시 수행
- Status: Pending

**개선 5: 자동화 우선 고려**
- Source: Subtopics 03-04, 07
- Issue: 자동화 도구 구현을 후순위로 연기, 수동 관리 부담 증가
- Improvement: Derived data는 100% 자동화 대상, 초기 구현 우선
- Status: Pending

---

## Future Improvements (Pending)

1. **모델 비교 간소화**: 권장 + 대안 1개만 상세
2. **아키텍처 결정 근거 강화**: 선택 이유 한 문장 필수
3. **Architecture Rationale 명시**: Alternative structures + trade-offs
4. **Incremental Validation**: 각 subtopic에서 mini-verification
5. **자동화 우선 고려**: Derived data는 100% 자동화 대상

---

## Applied Improvements (Archive)

_Once improvements are applied to agent definition, they move here for reference._

---

# Subtopic 01: 문서 통합

## 상태
- **Status**: ✅ done
- **Priority**: high
- **Owner**: ai
- **완료일**: 2026-02-01

## 목표

astro.md의 점성술 내용을 타로 문서 구조에 통합

## 완료 내역

### 1. research.md 수정 완료
- ✅ MVP 설계 원칙 섹션 추가
- ✅ 데이터 선정 매트릭스 추가 (개인/환경)
- ✅ 원소 궁합 이론 확장 (16가지 조합)
- ✅ 개인화 레벨 가이드 추가 (Lv.1-4)
- ✅ 콘텐츠 준비 계획 추가

### 2. data-schema.md 수정 완료
- ✅ Moon Phase 계산 공식 추가
- ✅ Mercury Retrograde 데이터 구조 추가
- ✅ Element Compatibility 매트릭스 추가
- ✅ 계산 복잡도 표 추가
- ✅ DB 규모 계산 추가
- ✅ 파일 구조 업데이트

### 3. interpretation.md 신규 생성 완료
- ✅ 달 위상 해석 (8가지)
- ✅ 원소 궁합 해석 (16가지)
- ✅ 수성 역행 메시지
- ✅ Daily Astrology Context 생성 로직
- ✅ AI 프롬프트 통합 예시
- ✅ 상담 시뮬레이션 (참고용)
- ✅ 구현 체크리스트

### 4. astro.md 삭제 완료
- ✅ 루트 레벨 astro.md 파일 삭제

## 검증

```bash
# 확인 완료
cat src/app/tarot/_docs/03-features/astrology/research.md | grep "MVP 설계 원칙"
cat src/app/tarot/_docs/03-features/astrology/data-schema.md | grep "Moon Phase 계산"
ls -la src/app/tarot/_docs/03-features/astrology/interpretation.md
ls astro.md  # 파일이 없어야 함
```

## 영향 범위

- **문서**: research.md, data-schema.md 수정 + interpretation.md 신규
- **삭제**: astro.md

## 완료 조건

- [x] research.md에 MVP 원칙/매트릭스 추가
- [x] data-schema.md에 환경 데이터 섹션 추가
- [x] interpretation.md 생성 완료
- [x] astro.md 삭제
- [x] 내용 타당성 검증 완료 (Moon Phase 공식, 궁합 점수 등)

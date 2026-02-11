# 리서치 요약

**작성일**: 2026-01-24  
**리서치 완료**: ✅

---

## 리서치 완료 항목

### ✅ Internal Research
- [서비스 분석 및 필수 약관 파악](./internal/01-service-analysis.md)
  - 서비스 유형 및 기능 분석
  - 현재 상태 파악
  - 필수 문서 우선순위 정리
  - 웹/앱 노출 전략

### ✅ External Research
- [유사 서비스 약관 수집](./external/01-similar-services-terms.md)
  - 타로냥 AI 약관 분석
  - 공통 패턴 파악
  - 우리 서비스 적용 구조 제안

- [한국 법률 의무사항](./external/02-korean-legal-requirements.md)
  - 전자상거래법 필수 사항
  - 개인정보보호법 의무사항
  - 정보통신망법 요구사항
  - 청소년 보호법 적용

- [웹/앱 약관 관리 가이드](./external/03-web-app-terms-management.md)
  - 웹/앱 동일 약관 사용 가능성
  - 앱스토어 정책 (iOS, Android)
  - 노출 위치 상세 가이드
  - 약관 관리 방법

---

## 핵심 발견 사항

### 1. 필수 문서 (P0)

| 문서 | 법적 근거 | 상태 |
|------|----------|------|
| 이용약관 | 전자상거래법 제8조, 정보통신망법 | ❌ 없음 |
| 개인정보처리방침 | 개인정보보호법 | ❌ 없음 |
| 사업자 정보 | 전자상거래법 제8조 | ❌ 없음 |
| 환불/취소 정책 | 전자상거래법 제17조 | ⚠️ 문서만 |

### 2. 권장 문서 (P1)

| 문서 | 법적 근거 | 상태 |
|------|----------|------|
| 청소년 보호정책 | 청소년 보호법 | ❌ 없음 (우리 서비스는 필수) |
| 커뮤니티 가이드라인 | - | ❌ 없음 |
| 저작권 정책 | 저작권법 | ❌ 없음 |

### 3. 웹/앱 약관 관리

**결론:**
- ✅ **동일 약관 사용 가능** (서비스 본질 동일)
- 웹과 앱 모두 동일한 약관 적용
- 앱스토어 심사 시 약관 URL 제공 필요

**노출 위치:**
- **웹**: 푸터, 회원가입 모달, 결제 페이지, 마이페이지
- **앱**: 설정 페이지, 회원가입 화면, 결제 화면, 마이페이지

### 4. 약관 관리 방법

**버전 관리:**
```
public/legal/
├── terms/
│   ├── v1.0.0/terms.md
│   ├── v1.1.0/terms.md
│   └── latest.md
├── privacy/
│   └── ...
└── manifest.json  # 버전 메타데이터
```

**재동의 플로우:**
- 약관 변경 시 사용자에게 재동의 요청
- 동의 이력 저장 (Firestore)
- 변경 사항 하이라이트

---

## 다음 단계

### Phase 1: 문서 초안 작성
1. 이용약관 초안 작성
2. 개인정보처리방침 초안 작성
3. 환불/취소 정책 정리 (기존 문서 활용)
4. 청소년 보호정책 초안 작성
5. 사업자 정보 수집

### Phase 2: UI 구현
1. 푸터 컴포넌트 (사업자 정보 + 링크)
2. 약관 페이지 (Next.js)
3. 회원가입 약관 동의 UI
4. 마이페이지 약관 열람

### Phase 3: 동의 시스템
1. 약관 동의 저장 (Firestore)
2. 약관 변경 시 재동의 플로우
3. 동의 이력 조회

### Phase 4: 버전 관리
1. 약관 버전 관리 시스템
2. 변경 이력 추적
3. manifest.json 생성

---

## 참고 자료

### 법률
- [전자상거래법](https://www.law.go.kr/)
- [개인정보보호법](https://www.law.go.kr/)
- [정보통신망법](https://www.law.go.kr/)
- [청소년 보호법](https://www.law.go.kr/)

### 유사 서비스
- 타로냥 AI: https://awesomeeagleowl.com/tarotcatai/legal/

### 앱스토어 정책
- [Apple App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Developer Policy](https://play.google.com/about/developer-content-policy/)

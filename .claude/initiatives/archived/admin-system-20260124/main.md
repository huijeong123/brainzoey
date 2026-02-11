# Initiative: Admin System

통합 관리자 시스템 구축.

---

## Status: Draft

> **의존성**: arcana-content-community Initiative 완료 후 진행
>
> 현재 Initiative에서 결정된 콘텐츠/커뮤니티 구조를 포함하여 Admin 시스템 설계

---

## 문제 정의

현재 admin 시스템의 한계:
1. notion-cms 관리에 특화된 단일 기능
2. 결제, 사용자, AI 템플릿 등 서비스 전반 관리 기능 부재
3. 확장성 없는 레이아웃 구조 (Header 기반)
4. 디자인 시스템 부재

### 현재 상태

| 항목 | 상태 | 위치 |
|------|------|------|
| Firebase Email Link 인증 | **있음** | `features/admin/` |
| notion-cms 관리 | **있음** | `/admin/notions/` |
| 사용자 관리 | 기본 | `/admin/users/` |
| 초대 관리 | 있음 | `/admin/invites/` |
| 파이프라인 테스트 | 있음 | `/admin/tarot/test/` |
| 결제 관리 | **없음** | - |
| 수익 대시보드 | **없음** | - |
| AI 템플릿 관리 | **없음** | - |

---

## 목표

1. **확장 가능한 Admin 레이아웃**
   - 좌측 네비게이션 기반 sidebar 레이아웃
   - 모듈별 분리 가능한 구조

2. **Admin Design System**
   - 일관된 UI 컴포넌트
   - Tarot과 분리된 Admin 전용 디자인 토큰

3. **핵심 관리 기능**
   - 사용자 관리 (역할, 권한, 차단)
   - 결제 내역 조회 및 환불 처리
   - 서비스 수익 대시보드
   - AI 템플릿 관리 (프롬프트, 페르소나)

4. **확장 기능 (Phase 2+)**
   - 콘텐츠 관리 (arcana-content-community 결과 반영)
   - 커뮤니티 관리 (댓글, 신고)
   - 공지사항/이벤트 관리

---

## Subtopics

| ID | 주제 | Category | Owner | Status | Priority |
|----|------|----------|-------|--------|----------|
| 01 | Admin 레이아웃 설계 | architecture | ai | pending | high |
| 02 | Admin Design System | architecture | ai | pending | high |
| 03 | 사용자 관리 기능 | implementation | ai | pending | high |
| 04 | 결제/환불 관리 | implementation | ai | pending | high |
| 05 | 수익 대시보드 | implementation | ai | pending | medium |
| 06 | AI 템플릿 관리 | implementation | ai | pending | medium |
| 07 | 콘텐츠/커뮤니티 관리 | implementation | ai | pending | low |

---

## 기존 리소스

### 인증 시스템
```
src/features/admin/
├── components/
│   ├── admin-auth-check.tsx   # 인증 체크 래퍼
│   └── admin-login-form.tsx   # Firebase Email Link 로그인
└── index.ts
```

### 현재 Admin 라우트
```
src/app/(admin)/
├── layout.tsx                  # 독립 레이아웃 (맥락 분리)
└── admin/
    ├── layout.tsx              # 통합 Admin 레이아웃 (AdminAuthCheck + AdminSidebar)
    ├── page.tsx                # 대시보드
    ├── login/
    │   └── page.tsx            # 로그인 페이지 (인증 체크 제외)
    ├── _components/
    │   ├── admin-sidebar.tsx   # 좌측 사이드바 네비게이션
    │   ├── admin-header.tsx    # 상단 헤더
    │   └── admin-nav.tsx       # 수평 네비게이션
    ├── users/page.tsx          # 사용자 목록
    ├── reviews/page.tsx        # 리뷰/신고 관리
    ├── comments/page.tsx       # Arcana 댓글 관리
    ├── payments/page.tsx       # 결제 관리
    ├── invites/page.tsx        # 초대 관리
    ├── prompts/page.tsx        # AI 프롬프트 관리
    ├── notions/                # Notion CMS 관리
    │   ├── page.tsx
    │   └── [slug]/
    └── tarot/test/             # 파이프라인 테스트
```

### API 엔드포인트
```
src/app/api/admin/
├── auth/check/route.ts         # 인증 확인
├── prompts/                    # AI 프롬프트 CRUD
├── invites/                    # 초대 관리
└── setup/route.ts              # 초기 설정
```

---

## 결정 사항

> 리서치 및 논의 후 기록

---

## 참고 자료

- [arcana-content-community](../arcana-content-community/main.md) - 콘텐츠/커뮤니티 구조
- [payment/_docs](../../src/app/tarot/_docs/payment/) - 결제 시스템 문서

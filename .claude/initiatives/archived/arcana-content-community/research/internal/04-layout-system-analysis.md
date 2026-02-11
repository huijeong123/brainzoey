# 타로 프로젝트 레이아웃 시스템 분석

**분석일**: 2026-01-24

## 현재 아키텍처 요약

### 핵심 컴포넌트
| 컴포넌트 | 역할 |
|----------|------|
| `AppShell` | 전체 레이아웃 래퍼, 3열 그리드 (xl+) |
| `MobileContainer` | 모바일 뷰포트 (430px), 스크롤 영역 |
| `TarotHeader` | 상단 헤더 (sticky) |
| `TarotBottomNav` | 하단 GNB (5개 항목) |
| `PromoSection` | 데스크톱 좌측 프로모션 (xl+) |

### 브레이크포인트 체계

| 브레이크포인트 | 레이아웃 | MobileContainer |
|---------------|----------|-----------------|
| < md (768px) | flex 중앙 | 전체 화면 |
| md ~ lg | flex 중앙 | 430px × 932px, 90dvh |
| lg ~ xl | flex 중앙 | + rounded, shadow |
| xl+ (1280px) | 3열 그리드 | 중앙 430px 고정 |

### Grid 구조 (xl 이상)
```
grid-cols-[1fr_430px_1fr]
├── PromoSection (1fr)
├── MobileContainer (430px)
└── 빈 영역 (1fr)
```

---

## 스크롤 & 모달 시스템

### 스크롤 격리
- `body`: `overflow: hidden`
- `MobileContainer 내부`: `overflow-y-auto`
- 전역 스크롤 차단, 컨테이너 내부만 스크롤

### 모달 포털
```tsx
const { portalRef } = useMobileContainer()
createPortal(<Modal />, portalRef.current)
```
- 컨테이너 내부에 격리됨
- z-50, pointer-events-none (기본)

---

## 네비게이션 시스템

### TarotBottomNav (하단 GNB)
```
[Home] [Reading] [Records] [Collection] [My]
```
- 5개 아이템
- AnimatePresence로 표시/숨김
- 몰입 모드에서 숨김

### TarotHeader (상단)
- Logo + Luna 잔액 + 알림/로그인
- sticky top-0
- 몰입 모드에서 숨김

### 표시/숨김 로직 (useNavVisibility)
```typescript
IMMERSIVE_PATTERNS = [/^\/tarot\/reading\//]
// 리딩 진행 중에만 GNB/Header 숨김
```

---

## Arcana 레이아웃 요구사항 비교

### 현재 타로 서비스
- 모바일 앱 중심 (430px 고정)
- 데스크톱에서도 모바일 뷰포트 유지
- 하단 GNB (모바일 패턴)

### Arcana 요구사항
- 데스크톱 포함 반응형 (전체 너비 활용)
- 브레이크포인트 아래: 앱쉘 (하단 GNB)
- 브레이크포인트 이상: 데스크톱 (상단 헤더에 GNB)

### 차이점
| 항목 | 타로 서비스 | Arcana |
|------|-------------|--------|
| 데스크톱 너비 | 430px 고정 | 전체 활용 |
| GNB 위치 | 항상 하단 | 반응형 (하단/상단) |
| 레이아웃 | 앱쉘 고정 | 브레이크포인트 전환 |

---

## Arcana에 활용 가능한 코드

### 재사용
- 스크롤 격리 패턴
- 모달 포털 시스템
- 네비게이션 표시/숨김 로직
- 디자인 토큰 (@theme)
- 애니메이션 variants

### 새로 구현 필요
- 반응형 레이아웃 컴포넌트
- 데스크톱 헤더 + GNB 통합
- 브레이크포인트 전환 로직

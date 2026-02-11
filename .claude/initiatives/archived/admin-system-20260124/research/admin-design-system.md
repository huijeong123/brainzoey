# Admin Design System 가이드라인

> 리서치 일자: 2026-01-24

---

## 1. 설계 원칙

### 1.1 핵심 가치

1. **독립성**: Tarot 앱과 별개의 디자인 언어
2. **일관성**: 동일한 패턴의 반복 사용
3. **효율성**: 빠른 작업 수행을 위한 UI
4. **접근성**: 키보드 네비게이션, 스크린리더 지원

### 1.2 Tarot vs Admin 구분

| 구분 | Tarot (Client) | Admin |
|------|----------------|-------|
| **분위기** | 신비로운, 몰입감 | 전문적, 효율적 |
| **색상** | 다크 퍼플/골드 | 밝은 그레이/인디고 |
| **애니메이션** | 풍부한 전환 효과 | 미니멀한 피드백 |
| **레이아웃** | 모바일 중심 | 데스크톱 중심 |
| **폰트** | 감성적 | 가독성 우선 |

---

## 2. 색상 시스템

### 2.1 Primary Palette

```css
/* Indigo - Primary Action */
--admin-primary-50: #eef2ff;
--admin-primary-100: #e0e7ff;
--admin-primary-500: #6366f1;
--admin-primary-600: #4f46e5;
--admin-primary-700: #4338ca;

/* Gray - Neutral */
--admin-gray-50: #f9fafb;
--admin-gray-100: #f3f4f6;
--admin-gray-200: #e5e7eb;
--admin-gray-300: #d1d5db;
--admin-gray-400: #9ca3af;
--admin-gray-500: #6b7280;
--admin-gray-600: #4b5563;
--admin-gray-700: #374151;
--admin-gray-800: #1f2937;
--admin-gray-900: #111827;
```

### 2.2 Semantic Colors

```css
/* Status */
--admin-success: #10b981;  /* green-500 */
--admin-warning: #f59e0b;  /* amber-500 */
--admin-error: #ef4444;    /* red-500 */
--admin-info: #3b82f6;     /* blue-500 */

/* Background */
--admin-bg-page: #f9fafb;  /* gray-50 */
--admin-bg-card: #ffffff;
--admin-bg-hover: #f3f4f6; /* gray-100 */

/* Border */
--admin-border: #e5e7eb;   /* gray-200 */
--admin-border-focus: #6366f1; /* primary-500 */
```

### 2.3 Tailwind 사용

```tsx
// 배경
className="bg-gray-50"      // 페이지 배경
className="bg-white"        // 카드 배경
className="hover:bg-gray-100" // 호버

// 텍스트
className="text-gray-900"   // 제목
className="text-gray-600"   // 본문
className="text-gray-500"   // 보조 텍스트
className="text-gray-400"   // 비활성

// 테두리
className="border-gray-200"
className="focus:ring-indigo-500"

// 상태
className="text-green-700 bg-green-50"  // 성공
className="text-red-700 bg-red-50"      // 에러
className="text-yellow-700 bg-yellow-50" // 경고
```

---

## 3. 애니메이션 가이드라인

### 3.1 허용되는 애니메이션 (DO)

| 유형 | 용도 | 예시 | Duration |
|------|------|------|----------|
| **Fade** | 요소 나타남/사라짐 | 모달, 드롭다운 | 150-200ms |
| **Slide** | 패널 열기/닫기 | 사이드바, 서랍 | 200-300ms |
| **Scale** | 클릭 피드백 | 버튼 press | 100ms |
| **Skeleton** | 로딩 상태 | 콘텐츠 로딩 | pulse |
| **Spinner** | 진행 중 | 버튼 로딩 | spin |
| **Progress** | 진행률 | 업로드, 처리 | linear |

### 3.2 금지되는 애니메이션 (DON'T)

| 유형 | 이유 |
|------|------|
| **Bounce** | 전문성 저해 |
| **Complex transforms** | 성능 이슈 |
| **Auto-play animations** | 집중 방해 |
| **Long transitions (>500ms)** | 작업 지연 |
| **Decorative animations** | 불필요한 복잡도 |

### 3.3 애니메이션 기준 결정 트리

```
Q: 이 애니메이션이 없으면 UX가 나빠지는가?
├── Yes → 사용 (피드백, 상태 변화)
└── No
    Q: 이 애니메이션이 사용자 작업을 지연시키는가?
    ├── Yes → 사용 금지
    └── No
        Q: 이 애니메이션이 300ms 이내인가?
        ├── Yes → 검토 후 사용 가능
        └── No → 사용 금지
```

### 3.4 Framer Motion 설정 (권장)

```tsx
// admin-animation-config.ts
export const adminTransition = {
  duration: 0.15,
  ease: 'easeOut',
}

export const adminVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: adminTransition,
  },
  slideUp: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
    transition: adminTransition,
  },
}

// 사용
<motion.div {...adminVariants.fadeIn}>
  {content}
</motion.div>
```

### 3.5 CSS Transition (대안)

```css
/* Tailwind utilities */
.admin-transition {
  @apply transition-all duration-150 ease-out;
}

.admin-transition-slow {
  @apply transition-all duration-200 ease-out;
}
```

---

## 4. 컴포넌트 시스템

### 4.1 shadcn/ui 활용

기존 `@/shared/components/ui/` 컴포넌트를 적극 활용:

```tsx
// 사용 가능 컴포넌트
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Badge } from '@/shared/components/ui/badge'
import { Card } from '@/shared/components/ui/card'
import { Dialog } from '@/shared/components/ui/dialog'
import { DropdownMenu } from '@/shared/components/ui/dropdown-menu'
import { Table } from '@/shared/components/ui/table'
import { Tabs } from '@/shared/components/ui/tabs'
import { Toast } from '@/shared/components/ui/toast'
```

### 4.2 Admin 전용 컴포넌트

```
src/app/(admin)/admin/_components/
├── layout/
│   ├── admin-sidebar.tsx      ✅ 완성
│   ├── admin-page-header.tsx  🔲 예정
│   └── admin-breadcrumb.tsx   🔲 예정
│
├── data-display/
│   ├── stat-card.tsx          ✅ 완성 (page.tsx 내)
│   ├── data-table.tsx         🔲 예정
│   └── empty-state.tsx        🔲 예정
│
├── feedback/
│   ├── loading-spinner.tsx    🔲 예정
│   ├── skeleton-table.tsx     🔲 예정
│   └── status-badge.tsx       ✅ 완성 (payments/page.tsx 내)
│
└── forms/
    ├── search-input.tsx       🔲 예정
    └── filter-dropdown.tsx    🔲 예정
```

### 4.3 컴포넌트 작성 규칙

```tsx
// 1. Props 인터페이스 명시
interface StatCardProps {
  title: string
  value: string | number
  subValue?: string
  icon: React.ReactNode
  href?: string
}

// 2. cn() 사용한 조건부 스타일링
className={cn(
  'base-styles',
  isActive && 'active-styles',
  className  // 외부에서 오버라이드 가능
)}

// 3. Lucide React 아이콘 사용
import { Users, CreditCard } from 'lucide-react'
<Users size={18} className="text-gray-600" />

// 4. 반응형 필수
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
```

---

## 5. 레이아웃 패턴

### 5.1 페이지 구조

```tsx
// 표준 Admin 페이지 구조
export default function AdminPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">페이지 제목</h1>
          <p className="text-gray-500 mt-1">페이지 설명</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Actions */}
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-200">
        {/* ... */}
      </div>
    </div>
  )
}
```

### 5.2 간격 시스템

```css
/* 페이지 패딩 */
p-6 lg:p-8

/* 섹션 간격 */
mb-6, mb-8

/* 카드 내부 패딩 */
p-6

/* 요소 간격 */
gap-2, gap-3, gap-4

/* 테이블 셀 */
px-6 py-4
```

### 5.3 반응형 브레이크포인트

```css
/* 사이드바 */
ml-60 (sidebar 너비)

/* 그리드 */
grid-cols-1           /* mobile */
md:grid-cols-2        /* tablet */
lg:grid-cols-3        /* small desktop */
lg:grid-cols-4        /* large desktop */

/* 테이블 */
overflow-x-auto       /* 모바일에서 가로 스크롤 */
```

---

## 6. 타이포그래피

### 6.1 텍스트 스타일

| 용도 | 클래스 |
|------|--------|
| 페이지 제목 | `text-2xl font-bold text-gray-900` |
| 섹션 제목 | `text-lg font-semibold text-gray-900` |
| 카드 제목 | `text-base font-medium text-gray-900` |
| 본문 | `text-sm text-gray-600` |
| 보조 텍스트 | `text-sm text-gray-500` |
| 캡션 | `text-xs text-gray-400` |
| 테이블 헤더 | `text-xs font-medium text-gray-500 uppercase tracking-wider` |

### 6.2 폰트 설정

```css
/* 시스템 폰트 스택 사용 (성능) */
font-family: ui-sans-serif, system-ui, sans-serif;

/* 또는 Tailwind default */
font-sans
```

---

## 7. 아이콘 가이드

### 7.1 Lucide React 사용

```tsx
import {
  // Navigation
  LayoutDashboard,
  Users,
  CreditCard,
  Settings,

  // Actions
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Search,
  Filter,
  RefreshCw,

  // Status
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Loader2,

  // Navigation
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,

  // Misc
  MoreHorizontal,
  ExternalLink,
  LogOut,
} from 'lucide-react'
```

### 7.2 아이콘 크기

| 용도 | Size |
|------|------|
| 네비게이션 | 18px |
| 버튼 내부 | 16px |
| 상태 배지 | 12px |
| 큰 표시용 | 20-24px |

---

## 8. 접근성

### 8.1 필수 요구사항

```tsx
// 1. 키보드 네비게이션
<button
  tabIndex={0}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>

// 2. ARIA 레이블
<button aria-label="사용자 삭제">
  <Trash2 size={16} />
</button>

// 3. 포커스 표시
className="focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"

// 4. 충분한 색상 대비
// WCAG AA: 4.5:1 (일반 텍스트), 3:1 (큰 텍스트)
```

### 8.2 스크린 리더

```tsx
// 로딩 상태 알림
<span className="sr-only">로딩 중...</span>

// 테이블 설명
<table aria-label="사용자 목록">

// 상태 변경 알림
<div role="alert">저장되었습니다</div>
```

---

## 9. 체크리스트

### 새 컴포넌트 작성 시

- [ ] Props 인터페이스 정의
- [ ] cn()으로 조건부 스타일링
- [ ] 반응형 스타일 적용
- [ ] 키보드 접근성
- [ ] 로딩/에러 상태 처리
- [ ] 애니메이션 가이드라인 준수

### 새 페이지 작성 시

- [ ] 표준 레이아웃 구조 사용
- [ ] 페이지 헤더 (제목 + 설명 + 액션)
- [ ] 로딩 상태 (Skeleton 또는 Spinner)
- [ ] 빈 상태 처리
- [ ] 에러 핸들링

---

## 10. 참고 자료

- [Admin Dashboard UI/UX Best Practices 2025](https://medium.com/@CarlosSmith24/admin-dashboard-ui-ux-best-practices-for-2025-8bdc6090c57d)
- [Dashboard Design Principles](https://www.uxpin.com/studio/blog/dashboard-design-principles/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)

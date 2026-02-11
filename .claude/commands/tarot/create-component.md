# Tarot 컴포넌트 생성

타로 서비스용 UI 컴포넌트를 생성합니다.

입력: $ARGUMENTS (예: tarot-card, card-back, spread-layout, question-input)

---

## 실행 단계

### 1. 스타일 가이드 확인
다음 문서를 읽고 디자인 시스템을 파악하세요:

```
docs/tarot/01-design/visual.md       # 색상, 타이포, 컴포넌트 스타일
docs/tarot/01-design/voice-tone.md   # 톤앤매너 (텍스트 컴포넌트용)
```

### 2. 기존 컴포넌트 패턴 확인
프로젝트의 컴포넌트 패턴을 참조하세요:

```
src/shared/components/linear-button/index.tsx   # 버튼 패턴
src/shared/components/linear-card/index.tsx     # 카드 패턴
src/shared/components/linear-input/index.tsx    # 입력 패턴
```

### 3. 컴포넌트 파일 생성
다음 위치에 컴포넌트를 생성하세요:

```
src/features/tarot/shared/components/$ARGUMENTS/
├── index.tsx              # 메인 컴포넌트
└── $ARGUMENTS.types.ts    # Props 타입 정의 (필요시)
```

### 4. 컴포넌트 구조
다음 패턴을 따르세요:

```typescript
'use client'

import { forwardRef } from 'react'
import { clsx } from 'clsx'

export interface ${PascalCase}Props extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  // 커스텀 props
}

export const ${PascalCase} = forwardRef<HTMLDivElement, ${PascalCase}Props>(
  ({ variant = 'default', size = 'md', className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          // 기본 스타일
          'base-styles',
          // variant 스타일
          {
            'variant-default': variant === 'default',
            'variant-primary': variant === 'primary',
          },
          // size 스타일
          {
            'size-sm': size === 'sm',
            'size-md': size === 'md',
            'size-lg': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

${PascalCase}.displayName = '${PascalCase}'
```

### 5. 타로 디자인 토큰
다음 색상/스타일을 사용하세요:

```typescript
// 색상
const colors = {
  background: {
    deep: '#0A0A0F',      // 페이지 배경
    midnight: '#14141F',   // 카드/패널 배경
  },
  accent: {
    gold: '#C4A962',       // 주요 강조
    goldLight: '#D4B972',  // 호버
  },
  suit: {
    wands: '#F59E0B',      // 불 (완드)
    cups: '#3B82F6',       // 물 (컵)
    swords: '#8B5CF6',     // 바람 (소드)
    pentacles: '#10B981',  // 땅 (펜타클)
  }
}

// 카드 크기
const cardSizes = {
  sm: { width: 80, height: 120 },
  md: { width: 120, height: 180 },
  lg: { width: 150, height: 225 },
}
```

---

## 출력
- 생성된 컴포넌트 파일
- Props 인터페이스
- 사용 예시

---

## 공통 컴포넌트 목록

| 컴포넌트 | 용도 |
|----------|------|
| tarot-card | 카드 표시 (앞/뒷면) |
| card-back | 카드 뒷면 디자인 |
| card-deck | 카드 덱 스택 |
| spread-layout | 스프레드 레이아웃 |
| question-input | 질문 입력 필드 |
| user-input-field | 카드별 입력 필드 |
| loading-spinner | 로딩 상태 |
| progress-indicator | 단계 진행 표시 |

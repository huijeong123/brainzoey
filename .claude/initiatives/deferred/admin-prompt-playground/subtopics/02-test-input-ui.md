# 02. 테스트 입력 UI 설계

## 목적

Playground에서 타로 리딩을 시뮬레이션하기 위한 입력 UI 설계.
질문, 스프레드, 카드, 상담사를 직접 선택하여 AI 호출에 필요한 파라미터를 구성한다.

## 기존 Admin UI 패턴 분석

### 레이아웃
- 고정 사이드바 (`AdminSidebar`, w-60) + 오른쪽 콘텐츠 영역
- 페이지 구조: Header → Stats Cards → Filters → Content → Modals
- 카드 스타일: `bg-white rounded-xl border border-gray-200 p-6`
- 색상: Primary `indigo-600`, Success `green-600`, Neutral `gray-*`

### 사용 컴포넌트
- `Select` (shadcn/ui): 드롭다운 필터
- `Input` (shadcn/ui): 텍스트 입력
- `Button` (shadcn/ui): 액션 버튼
- lucide-react 아이콘
- URL 기반 모달 (`useUrlModal`)

### 폼 패턴
- 직접 state 관리 (react-hook-form 미사용)
- `Select` + `SelectTrigger` + `SelectContent` + `SelectItem`
- Duration picker: 버튼 그룹으로 옵션 선택

## Playground 입력 UI 설계

### 페이지 위치
```
/admin/playground → src/app/(admin)/admin/playground/page.tsx
```

### 전체 레이아웃

```
┌─────────────────────────────────────────────────┐
│ Prompt Playground                         [실행] │
├─────────────────────┬───────────────────────────┤
│ 입력 설정            │  결과 영역               │
│                     │                           │
│ ┌─ 질문 ──────────┐ │  (subtopic 05-07에서     │
│ │ textarea        │ │   설계)                   │
│ └─────────────────┘ │                           │
│                     │                           │
│ ┌─ 스프레드 ──────┐ │                           │
│ │ Select dropdown │ │                           │
│ └─────────────────┘ │                           │
│                     │                           │
│ ┌─ 카드 선택 ─────┐ │                           │
│ │ 카드 그리드/     │ │                           │
│ │ 역방향 토글     │ │                           │
│ └─────────────────┘ │                           │
│                     │                           │
│ ┌─ 상담사 ────────┐ │                           │
│ │ 카드형 선택     │ │                           │
│ └─────────────────┘ │                           │
│                     │                           │
│ ┌─ AI 설정 ──────┐ │                           │
│ │ (subtopic 03)  │ │                           │
│ └─────────────────┘ │                           │
└─────────────────────┴───────────────────────────┘
```

좌측: 입력 패널 (스크롤 가능, 고정 너비 ~400px)
우측: 결과 패널 (나머지 영역)

### 입력 섹션 상세

#### 1. 질문 입력
```tsx
<section>
  <label>질문</label>
  <textarea
    placeholder="타로에 물어볼 질문을 입력하세요..."
    rows={3}
  />
</section>
```

#### 2. 스프레드 선택
- **방식**: `Select` 드롭다운
- **데이터 소스**: `spread-data.ts` (one-card, three-card, celtic-cross)
- **표시 정보**: 이름, 카드 수, Luna 비용
- **선택 시 동작**: 카드 선택 UI 업데이트 (필요 카드 수 변경)

```tsx
<Select value={spreadId} onValueChange={setSpreadId}>
  <SelectTrigger>
    <SelectValue placeholder="스프레드 선택" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="one-card">원카드 (1장)</SelectItem>
    <SelectItem value="three-card">쓰리카드 (3장)</SelectItem>
    <SelectItem value="celtic-cross">켈틱크로스 (10장)</SelectItem>
  </SelectContent>
</Select>
```

#### 3. 카드 선택
- **방식**: 스프레드의 각 포지션별 카드 선택
- **카드 검색**: 이름(한/영)으로 필터링 가능한 드롭다운
- **역방향 토글**: 각 카드별 reversed 체크박스
- **데이터 소스**: 78장 카드 JSON (`src/app/tarot/_docs/05-data/cards/`)
- **랜덤 선택**: "랜덤 배치" 버튼으로 자동 채우기

```tsx
{positions.map((pos, i) => (
  <div key={i} className="flex items-center gap-2">
    <span className="text-sm text-gray-500 w-24">{pos.name}</span>
    <CardSelect
      value={selectedCards[i]}
      onChange={(card) => setCard(i, card)}
      excludeIds={selectedCards.filter(Boolean).map(c => c.id)}
    />
    <label className="flex items-center gap-1">
      <input type="checkbox" checked={reversedFlags[i]} onChange={() => toggleReversed(i)} />
      <span className="text-xs">역방향</span>
    </label>
  </div>
))}
<Button variant="outline" size="sm" onClick={randomizeCards}>
  랜덤 배치
</Button>
```

#### 4. 상담사 선택
- **방식**: 카드형 선택 (5명 중 택 1)
- **데이터 소스**: `personas.ts` (seoyun, hayul, chaewon, dohyun, siha)
- **표시 정보**: 이름, 타이틀, 스타일 요약
- **선택 시 미리보기**: promptStyle 전문 표시

```tsx
<div className="grid grid-cols-2 gap-2">
  {personas.map(p => (
    <button
      key={p.id}
      className={cn(
        "p-3 rounded-lg border text-left",
        selected === p.id ? "border-indigo-500 bg-indigo-50" : "border-gray-200"
      )}
      onClick={() => setPersona(p.id)}
    >
      <div className="font-medium text-sm">{p.name}</div>
      <div className="text-xs text-gray-500">{p.title}</div>
    </button>
  ))}
</div>
```

### 데이터 로딩

#### 클라이언트 측 (초기 로드)
1. **스프레드**: 정적 데이터 (`spread-data.ts`) → import로 직접 사용
2. **상담사**: 정적 데이터 (`personas.ts`) → import로 직접 사용
3. **카드**: 78장 JSON → API로 조회 또는 빌드 타임에 정적 로드

#### API 엔드포인트 (필요 시)
```
GET /api/admin/tarot/cards     → 전체 카드 목록
GET /api/admin/tarot/spreads   → 스프레드 목록 (포지션 정보 포함)
GET /api/admin/tarot/personas  → 상담사 목록 (promptStyle 포함)
```

### State 관리

```typescript
interface PlaygroundInput {
  question: string
  spreadId: string
  cards: Array<{
    cardId: string
    position: string
    isReversed: boolean
  }>
  personaId: CounselorPersonaId
}
```

직접 `useState`로 관리 (기존 Admin 패턴 준수).

### 컴포넌트 구조

```
src/app/(admin)/admin/playground/
├── page.tsx                      # 메인 페이지
├── _components/
│   ├── playground-layout.tsx     # 좌우 분할 레이아웃
│   ├── input-panel.tsx           # 좌측 입력 패널
│   ├── result-panel.tsx          # 우측 결과 패널 (stub)
│   ├── question-input.tsx        # 질문 입력
│   ├── spread-select.tsx         # 스프레드 선택
│   ├── card-selector.tsx         # 카드 선택 (포지션별)
│   ├── card-search-select.tsx    # 카드 검색 드롭다운
│   ├── persona-select.tsx        # 상담사 선택
│   └── ai-config-panel.tsx       # AI 설정 (subtopic 03)
```

### 사이드바 네비게이션 추가

`admin-sidebar.tsx`의 '타로' 그룹에 항목 추가:
```typescript
{
  title: '타로',
  items: [
    // 기존 항목...
    { href: '/admin/playground', label: 'Prompt Playground', icon: FlaskConical }
  ]
}
```

## 미결정 사항

- 카드 데이터 로드 방식 (정적 import vs API): 78장 JSON 파일을 어떻게 playground에서 사용할지
- 사용자 컨텍스트 시뮬레이션: 별자리/연령대를 추가 입력으로 둘지 여부

## 관련 Subtopic

- **03 (AI 설정)**: `ai-config-panel.tsx`에서 모델/파라미터 설정
- **05 (시뮬레이션 구현)**: 이 UI에서 수집한 입력을 실행 API에 전달
- **08 (공통 인프라)**: 데이터 조회 API 공유

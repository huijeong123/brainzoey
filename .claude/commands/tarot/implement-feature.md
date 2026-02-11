# Tarot Feature 구현 시작

타로 서비스의 특정 기능 모듈 구현을 시작합니다.

입력: $ARGUMENTS (예: reading, journal, collection, luna, onboarding)

---

## 실행 단계

### 1. 문서 로드
다음 문서들을 읽고 기능 요구사항을 파악하세요:

```
docs/tarot/03-features/$ARGUMENTS/spec.md      # 기능 스펙
docs/tarot/03-features/$ARGUMENTS/components.md # 컴포넌트 (있는 경우)
docs/tarot/03-features/$ARGUMENTS/api.md       # API 스펙 (있는 경우)
docs/tarot/04-implementation/data-schema.md    # 타입 정의
docs/tarot/01-design/visual.md                 # 비주얼 스타일
```

### 2. 기존 패턴 확인
프로젝트의 기존 패턴을 확인하세요:

```
src/features/consultation/                     # 참조 feature 구조
src/shared/components/linear-*/                # 컴포넌트 패턴
```

### 3. 디렉토리 구조 생성
다음 구조로 feature 디렉토리를 생성하세요:

```
src/features/tarot/$ARGUMENTS/
├── components/
│   └── .gitkeep
├── hooks/
│   └── .gitkeep
├── types/
│   └── index.ts
└── index.ts
```

### 4. 타입 정의 생성
`docs/tarot/04-implementation/data-schema.md` 기반으로 TypeScript 타입을 정의하세요.

위치: `src/features/tarot/$ARGUMENTS/types/index.ts`

### 5. Task Master 연동
구현 작업을 Task Master에 등록하세요:

```bash
task-master add-task --prompt="Implement tarot $ARGUMENTS feature" --research
```

---

## 출력
- 생성된 디렉토리 구조
- 타입 정의 파일 내용
- 다음 구현 단계 제안

---

## 기능별 참고사항

### reading
- 핵심 플로우 (질문 → 스프레드 → 드로우 → 합성)
- 애니메이션 스펙: `docs/tarot/04-implementation/animations.md`
- 프롬프트: `docs/tarot/04-implementation/prompts.md`

### journal
- 세션 목록/상세/회고 기능
- Firebase 연동 필수

### collection
- 게이미피케이션 스펙 포함
- 덱 컬렉션 + 가차 시스템

### luna
- 결제 플로우 포함
- PortOne 연동

### onboarding
- 첫 방문자 플로우
- 튜토리얼 단계

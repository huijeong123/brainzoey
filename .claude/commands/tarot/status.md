# Tarot 개발 상태 확인

타로 서비스 개발 진행 상황을 확인합니다.

---

## 실행 단계

### 1. 문서 구조 확인

```bash
ls -la docs/tarot/
```

예상 구조:
```
01-design/           # 디자인 원칙
02-architecture/     # 기술 구조
03-features/         # 기능별 스펙
04-implementation/   # 공통 기술 참조
05-data/             # 카드 데이터
06-content/          # 콘텐츠
```

### 2. 코드 구조 확인

```bash
ls -la src/features/tarot/ 2>/dev/null || echo "아직 생성되지 않음"
```

예상 구조:
```
src/features/tarot/
├── reading/
├── journal/
├── collection/
├── luna/
├── shared/
└── index.ts
```

### 3. API Routes 확인

```bash
ls -la src/app/api/tarot/ 2>/dev/null || echo "아직 생성되지 않음"
```

### 4. Task Master 태스크 확인

```bash
task-master list --status=pending
task-master list --status=in-progress
```

### 5. 카드 데이터 현황

```bash
# 각 suit별 카드 수 확인
echo "Major: $(ls docs/tarot/05-data/cards/major/*.json 2>/dev/null | wc -l)"
echo "Wands: $(ls docs/tarot/05-data/cards/wands/*.json 2>/dev/null | wc -l)"
echo "Cups: $(ls docs/tarot/05-data/cards/cups/*.json 2>/dev/null | wc -l)"
echo "Swords: $(ls docs/tarot/05-data/cards/swords/*.json 2>/dev/null | wc -l)"
echo "Pentacles: $(ls docs/tarot/05-data/cards/pentacles/*.json 2>/dev/null | wc -l)"
```

---

## 체크리스트

### 문서
- [ ] `01-design/` - 디자인 문서 (3개)
- [ ] `02-architecture/` - 아키텍처 문서 (4개)
- [ ] `03-features/reading/` - Reading 스펙 (3개)
- [ ] `04-implementation/` - 구현 문서 (4개)
- [ ] `05-data/cards/` - 78장 카드 데이터

### 코드
- [ ] `src/features/tarot/shared/types/` - 공통 타입
- [ ] `src/features/tarot/shared/utils/` - 유틸리티
- [ ] `src/features/tarot/reading/` - Reading 기능
- [ ] `src/app/api/tarot/` - API Routes

### 커맨드
- [ ] `/tarot/implement-feature`
- [ ] `/tarot/create-component`
- [ ] `/tarot/update-card`
- [ ] `/tarot/generate-prompt`
- [ ] `/tarot/status`

---

## 출력

- 문서 구조 현황
- 코드 구조 현황
- Task Master 태스크 요약
- 다음 작업 제안

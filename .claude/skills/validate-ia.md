---
description: Validate Information Architecture consistency between code and documentation
user_invocable: true
---

# Validate IA

코드의 실제 route와 `information-architecture.md`의 Route Registry 간 일관성을 검사합니다.

## Instructions

다음 검사들을 순차적으로 실행하고 결과를 요약해주세요:

### 1. 실제 Route 수집

```bash
find src/app/tarot -type f -name "page.tsx" | sed 's|src/app/tarot||' | sed 's|/page.tsx||' | sed 's|(reading)||' | sed 's|(arcana)||' | sed 's|^|/tarot|' | sort
```

**설명**:
- `src/app/tarot/**/page.tsx` 파일 찾기
- 경로를 route 형식으로 변환
- Route group `(reading)`, `(arcana)` 제거
- `/tarot` prefix 추가

**Expected Output**: 실제 route 목록 (예: `/tarot/home`, `/tarot/reading/[id]`)

---

### 2. IA 문서의 Route Registry 파싱

```bash
grep "^|" src/app/tarot/_docs/02-architecture/information-architecture.md | grep -E "^/tarot" | awk -F'|' '{print $2}' | sed 's/^ *//;s/ *$//' | sort
```

**설명**:
- `information-architecture.md`의 Route Registry 테이블 추출
- `/tarot`로 시작하는 route만 필터링
- 공백 제거 후 정렬

**Expected Output**: IA에 명시된 route 목록

---

### 3. 비교 및 불일치 탐지

**Step 3.1**: 코드에 있지만 IA에 없는 route

```bash
comm -23 <(find src/app/tarot -type f -name "page.tsx" | sed 's|src/app/tarot||' | sed 's|/page.tsx||' | sed 's|(reading)||' | sed 's|(arcana)||' | sed 's|^|/tarot|' | sort) <(grep "^|" src/app/tarot/_docs/02-architecture/information-architecture.md | grep "/tarot" | awk -F'|' '{print $2}' | sed 's/^ *//;s/ *$//' | sort)
```

**Step 3.2**: IA에 있지만 코드에 없는 route

```bash
comm -13 <(find src/app/tarot -type f -name "page.tsx" | sed 's|src/app/tarot||' | sed 's|/page.tsx||' | sed 's|(reading)||' | sed 's|(arcana)||' | sed 's|^|/tarot|' | sort) <(grep "^|" src/app/tarot/_docs/02-architecture/information-architecture.md | grep "/tarot" | awk -F'|' '{print $2}' | sed 's/^ *//;s/ *$//' | sort)
```

---

### 4. Auth 및 Immersive 속성 검증 (선택적)

다음 route의 속성이 코드와 일치하는지 수동 확인:

**Immersive Mode Routes** (IA에서 Immersive = "Yes"):
- `/tarot/reading/[id]`
- `/tarot/reading-v2/[id]`

**확인 방법**: 해당 `layout.tsx` 또는 `page.tsx`에서 `useNavVisibility(false)` 또는 immersive prop 확인

---

## 결과 형식

각 검사 결과를 다음 형식으로 요약:

| 검사 항목 | 상태 | 이슈 |
|----------|------|------|
| 실제 Route 수집 | ✅ | N개 route 발견 |
| IA Route 파싱 | ✅ | N개 route 명시 |
| 코드 → IA 불일치 | ✅/⚠️ | 없음/누락된 route 목록 |
| IA → 코드 불일치 | ✅/⚠️ | 없음/존재하지 않는 route 목록 |
| Immersive 속성 검증 | ✅/⚠️ | 없음/불일치 내용 |

---

## 이슈 발견 시 조치

**코드에 있지만 IA에 없는 route**:
- `information-architecture.md`의 Route Registry 테이블에 추가
- Auth, Nav State, Immersive, Feature, Description 컬럼 작성

**IA에 있지만 코드에 없는 route**:
- Deprecated route인지 확인
- 삭제된 route라면 IA에서 제거
- 아직 구현 안 된 route라면 "Draft" 또는 "Planned" 표시

**Immersive 속성 불일치**:
- 코드에서 `useNavVisibility` 호출 확인
- IA 문서의 Immersive 컬럼 수정

---

## 실행 타이밍

**권장**:
- Route 구조 변경 후 (`page.tsx` 추가/삭제/이동)
- Information Architecture 문서 갱신 후
- `/initiative:complete` 실행 전 (route 변경 initiative인 경우)

**자동화하지 않는 이유**:
- IA 변경은 분기 1-2회
- Hook 추가 cost > benefit
- 수동 실행으로 충분

---

## Example Output

```
✅ Route 일관성 검증 완료

| 검사 항목 | 상태 | 이슈 |
|----------|------|------|
| 실제 Route 수집 | ✅ | 22개 route 발견 |
| IA Route 파싱 | ✅ | 22개 route 명시 |
| 코드 → IA 불일치 | ✅ | 없음 |
| IA → 코드 불일치 | ✅ | 없음 |
| Immersive 속성 검증 | ✅ | 일치 |

**결과**: 코드와 IA 문서가 완전히 동기화되어 있습니다. ✅
```

---

## Related

- [information-architecture.md](../src/app/tarot/_docs/02-architecture/information-architecture.md) - Route Registry SSOT
- [routes.md](../src/app/tarot/_docs/02-architecture/routes.md) - URL 라우팅 상세 (있는 경우)

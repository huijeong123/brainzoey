---
description: Compare different prompt versions for A/B testing
user_invocable: true
---

# Tarot Simulate Compare

두 프롬프트 버전으로 동일한 리딩을 실행하고 결과를 비교합니다.

## Usage

```
/tarot:simulate:compare
/tarot:simulate:compare v1 v2    # 특정 버전 비교
```

---

## Instructions

### Step 1: 비교 설정 수집

AskUserQuestion 도구를 사용하여:

1. **프롬프트 버전 A**: `.claude/simulations/prompts/` 에서 선택
2. **프롬프트 버전 B**: 비교할 다른 버전
3. **테스트 설정**:
   - 질문 (고정)
   - 스프레드 (고정)
   - 페르소나 (고정)
   - 카드 (고정 - 동일 조건 비교)

---

### Step 2: 프롬프트 버전 로드

`.claude/simulations/prompts/` 디렉토리에서 선택된 버전 파일을 읽습니다.

**파일 명명 규칙:**
- `v1-system.md` - 시스템 프롬프트 버전 1
- `v2-system.md` - 시스템 프롬프트 버전 2
- `v1-synthesis.md` - 종합 프롬프트 버전 1

---

### Step 3: 동일 조건으로 두 번 실행

**Version A 실행:**
- Step 4-7 of `/tarot:simulate` 수행
- 결과 저장: `result_a`

**Version B 실행:**
- 동일 카드, 동일 질문으로 수행
- 프롬프트만 Version B 사용
- 결과 저장: `result_b`

---

### Step 4: Side-by-Side 비교 표시

```markdown
## 🔬 프롬프트 A/B 비교 결과

**테스트 설정:**
- 질문: {질문}
- 스프레드: {스프레드}
- 페르소나: {페르소나}
- 카드: {카드 목록}

---

### 카드 1: {위치} - {카드명}

| Version A ({버전A}) | Version B ({버전B}) |
|---------------------|---------------------|
| {해석 A} | {해석 B} |

---

### 종합 해석 비교

**Version A:**
{synthesis A}

**Version B:**
{synthesis B}

---

## 차이점 분석

### 톤 & 스타일
- Version A: {분석}
- Version B: {분석}

### 구체성
- Version A: {분석}
- Version B: {분석}

### 질문 관련성
- Version A: {분석}
- Version B: {분석}
```

---

### Step 5: 평가 요청

사용자에게 평가를 요청합니다:

```
어느 버전이 더 나은 것 같나요?

1. Version A가 더 좋음
2. Version B가 더 좋음
3. 비슷함
4. 각각 장단점 있음

추가 코멘트가 있다면 알려주세요.
```

---

### Step 6: 비교 결과 저장

`.claude/simulations/analysis/comparison-reports/` 에 비교 결과를 저장합니다.

**파일명:** `compare-{versionA}-{versionB}-{timestamp}.json`

**저장 형식:**
```json
{
  "id": "compare-v1-v2-20260204",
  "timestamp": "2026-02-04T10:30:00Z",
  "versions": {
    "a": "v1",
    "b": "v2"
  },
  "config": {
    "question": "...",
    "spread": "three-card",
    "persona": "seoyun",
    "cards": ["00_fool", "06_lovers", "10_wheel"]
  },
  "results": {
    "a": { "individual": [...], "synthesis": "..." },
    "b": { "individual": [...], "synthesis": "..." }
  },
  "evaluation": {
    "winner": "a" | "b" | "tie" | "mixed",
    "comments": "..."
  }
}
```

---

## 새 프롬프트 버전 생성

비교 후 새 버전을 만들려면:

1. `.claude/simulations/prompts/v{N}-{type}.md` 파일 생성
2. 수정된 프롬프트 내용 작성
3. `index.json`의 `promptVersions` 배열에 추가

**예시:**
```markdown
# Prompt Version: v2-system

> **Version**: 2
> **Based on**: v1
> **Changes**: 더 구체적인 조언 강조
> **Created**: 2026-02-04

## System Prompt

{수정된 프롬프트}

## Change Notes

- v1 대비 변경점 설명
- 왜 이렇게 변경했는지
```

---

## 분석 가이드라인

비교 시 다음 기준으로 평가합니다:

| 기준 | 설명 | 가중치 |
|------|------|--------|
| **질문 관련성** | 질문에 직접 답변하는가 | 높음 |
| **구체성** | 실행 가능한 조언인가 | 높음 |
| **페르소나 일관성** | 선택한 페르소나 스타일인가 | 중간 |
| **카드 연결** | 카드들이 자연스럽게 연결되는가 | 중간 |
| **길이 적절성** | 너무 길거나 짧지 않은가 | 낮음 |

---

## Related

- [tarot-simulate.md](tarot-simulate.md) - 단일 시뮬레이션
- [prompts/](../simulations/prompts/) - 프롬프트 버전 저장소
- [comparison-reports/](../simulations/analysis/comparison-reports/) - 비교 결과

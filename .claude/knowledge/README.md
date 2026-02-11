# Knowledge Base

Initiative 완료 시 재활용 가능한 지식을 축적하는 시스템입니다.

---

## 디렉토리 구조

```
knowledge/
├── README.md          # 이 파일
├── index.json         # 검색 인덱스 (메타데이터)
├── research/          # 코드 분석, 내부 리서치 결과
├── references/        # 외부 자료 정리 (블로그, 논문, API 문서)
└── studies/           # 학습 노트 (튜토리얼, 가이드, 개념 정리)
```

## 사용법

### 검색

```bash
# index.json에서 키워드로 검색
jq '.entries[] | select(.tags[] | contains("auth"))' knowledge/index.json
```

### 추가 프로세스

1. Initiative 완료 시 (`/initiative:complete`)
2. `research/` 폴더 자동 검토
3. 재활용 가능한 내용 식별
4. `index.json` 검색 (중복 확인)
5. 없으면 새로 추가 / 있으면 업데이트

### index.json 엔트리 스키마

```typescript
interface KnowledgeEntry {
  id: string              // 고유 ID
  title: string           // 제목
  path: string            // 파일 경로
  tags: string[]          // 검색 태그
  sourceInitiative: string // 원본 Initiative slug
  createdAt: string
  updatedAt: string
  summary: string         // 한 줄 요약
}
```

## 원칙

- **SSOT**: 동일 정보는 한 곳에만 저장
- **참조 우선**: 원본 경로 링크 유지
- **자동 갱신**: Initiative 완료 시 자동 업데이트
- **중복 방지**: index.json으로 중복 확인 후 추가

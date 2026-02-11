# 새 Initiative 시작

새로운 Initiative를 생성합니다.

## 사용법
```
/initiative:start <topic-slug>
```

**별칭 (호환성):**
```
/discussion:start <topic-slug>
```

## 실행 단계

1. **디렉토리 구조 생성**
   ```
   .claude/initiatives/active/<topic-slug>/
   ├── main.md           # 메인 문서
   ├── state.json        # 상태 추적
   ├── subtopics/        # Subtopic 문서
   ├── research/         # 리서치 자료
   │   ├── internal/     # 코드베이스 분석
   │   ├── external/     # 외부 자료 정리
   │   └── study/        # 학습 자료
   ├── meetings/         # 미팅 기록
   ├── reports/          # 외부 공유용 문서
   └── verification/     # 검증 결과
   ```

2. **main.md 템플릿 생성**
   - 문제 정의
   - 목표
   - 세부 주제 (Subtopics) 테이블
   - 결정 사항 섹션

3. **state.json 초기화**
   ```json
   {
     "topic": "<topic-slug>",
     "title": "<표시용 제목>",
     "status": "draft",
     "phase": "initiate",
     "createdAt": "<today>",
     "updatedAt": "<today>",
     "subtopics": [],
     "participants": ["human", "claude"],
     "relatedPrd": [],
     "meetings": [],
     "reports": []
   }
   ```

4. **초기 안내 제공**
   - 다음 단계: Subtopic 정의 후 리서치 실행

## 예시
```
/initiative:start auth-improvement
```

## 생성 결과
```
✅ Initiative 생성: auth-improvement

📁 디렉토리 구조:
.claude/initiatives/active/auth-improvement/
├── main.md
├── state.json
├── subtopics/
├── research/
│   ├── internal/     ← 코드 분석 결과 필수 기록
│   ├── external/
│   └── study/
├── meetings/
├── reports/
└── verification/

🎯 다음 단계:
1. main.md에서 문제 정의 및 목표 작성
2. Subtopics 정의 (최소 2개 이상)
3. 리서치 시작 - 코드 분석 시 research/internal/에 기록
```

---

## ⚠️ Agent 필수 규칙: Internal Research 자동 기록

Initiative 작업 중 코드를 분석할 때:

1. **코드 탐색 즉시 기록**: Glob, Grep, Read 사용 시 발견 사항을 `research/internal/`에 기록
2. **분석 후가 아닌 분석 중 기록**: 컨텍스트를 잃기 전에 즉시 문서화
3. **state.json 업데이트**: 해당 subtopic의 `research.internal: true` 설정

**예시 흐름:**
```
1. Subtopic 정의 (예: Provider 아키텍처 분석)
2. Glob으로 layout.tsx 파일 검색
3. Read로 Provider 구조 분석
4. → 즉시 research/internal/02-provider-analysis.md 작성
5. → state.json의 subtopic research.internal = true 업데이트
6. subtopics/02-provider-architecture.md에 결론 정리
```

이 규칙을 따르지 않으면 분석 근거가 사라지고 반복 작업이 발생합니다.

---

## Deferred → Active 복귀

Deferred initiative를 재개할 때:

1. **디렉토리 이동:**
   ```bash
   mv .claude/initiatives/deferred/{topic-slug} .claude/initiatives/active/{topic-slug}
   ```

2. **Deferred Index 갱신:**
   - `deferred/index.json`에서 해당 initiative 항목 제거
   - `updatedAt` 갱신
   - `deferred/index.json` 저장

3. **state.json 업데이트:**
   - `updatedAt` 갱신

## Phase 연계

| Phase | 설명 | 다음 단계 |
|-------|------|----------|
| initiate | 시작 | explore |
| explore | 리서치 진행 | discuss |
| discuss | 논의 진행 | execute |
| execute | 구현 | verify |
| verify | 검증 | document |
| document | 문서화 | archive |

## 참고
- Subtopic 정의 시 MECE 원칙 고려 (상호 배타적, 전체 포괄)
- 각 Subtopic에 category 지정: research, architecture, implementation, human-action, verification, experience, tooling
- owner 지정: ai (Agent 수행) / human (사용자 수행)

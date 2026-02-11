# 08. 공통 인프라 인터페이스 설계

## 목적

Admin UI Playground와 향후 Claude Code Agent Workflow 모두에서
프롬프트/데이터를 읽고 수정하는 **공통 인터페이스**를 정의한다.

## 공통 인프라 요소

| 인프라 | 현재 소비자 | 향후 소비자 |
|--------|------------|------------|
| 프롬프트 CRUD + 버전 관리 | Admin UI | Claude Code Agent |
| 카드/상담사/스프레드 데이터 조회 | Admin UI | Claude Code Agent |
| AI API 호출 (파라미터 오버라이드) | Admin UI | Claude Code Agent |
| 결과 JSON 추출 | Admin UI | Claude Code Agent |
| 테스트 히스토리 저장/조회 | Admin UI | Claude Code Agent |

## 설계 원칙

1. **API 기반**: 모든 인프라는 REST API로 노출 (UI와 CLI 모두 소비 가능)
2. **파라미터 오버라이드**: AI 호출 시 model, temperature, maxTokens, templateId를 외부에서 주입 가능
3. **결과 포맷 통일**: UI든 CLI든 동일한 JSON 구조로 결과 추출
4. **데이터 캐싱 지원**: 카드/상담사/스프레드는 캐싱 가능한 엔드포인트 제공

## 필요 API 엔드포인트

```
# 프롬프트 관리
GET    /api/admin/prompts              # 프롬프트 목록
GET    /api/admin/prompts/:type        # 특정 프롬프트 조회
PUT    /api/admin/prompts/:type        # 프롬프트 수정 (버전 생성)
GET    /api/admin/prompts/:type/versions  # 버전 히스토리

# 데이터 조회 (캐싱 가능)
GET    /api/admin/tarot/cards          # 전체 카드 데이터
GET    /api/admin/tarot/spreads        # 스프레드 목록
GET    /api/admin/tarot/personas       # 상담사 목록

# 테스트 실행
POST   /api/admin/playground/run       # 테스트 실행 (파라미터 오버라이드 포함)

# 테스트 결과
GET    /api/admin/playground/history   # 테스트 히스토리
GET    /api/admin/playground/:id       # 특정 테스트 결과
```

## 연관 Subtopic

- **04 (프롬프트 템플릿 관리)**: 프롬프트 CRUD API 설계 시 이 인터페이스 따르기
- **06 (결과 추출)**: JSON 구조를 CLI에서도 사용 가능하게 설계
- **별도 Initiative**: Claude Code Agent Workflow에서 이 API를 소비

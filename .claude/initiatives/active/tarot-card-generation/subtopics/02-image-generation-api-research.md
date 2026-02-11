# Subtopic 02: 이미지 생성 API/도구 리서치

> **Status**: done
> **Owner**: 🤖 AI
> **Category**: research
> **Priority**: high
> **Updated**: 2026-02-04

---

## 목표

DALL-E, Midjourney, Stable Diffusion, Flux 등 이미지 생성 API/도구의 특성, 비용, 제약사항을 조사하여 타로 카드 78장 생성에 최적의 기술 스택을 선정한다.

---

## 리서치 결과 요약

### 비교 분석

| API/도구 | 강점 | 약점 | 가격 | 추천도 |
|---------|------|-----|------|-------|
| **DALL-E 3** | 안정성, 안전 시스템, OpenAI 생태계 | 가격, 스타일 제한 | $0.04-0.12/img | ⭐⭐⭐ |
| **Midjourney** | 예술적 품질 최고 | 공식 API 없음, TOS 위반 위험 | ~$0.04/img (비공식) | ⭐⭐ |
| **Stable Diffusion 3.5** | 오픈소스, 커스터마이징 | 설정 복잡 | 6.5 credits/img | ⭐⭐⭐⭐ |
| **Flux 2** | 속도, 품질, 일관성 | 비교적 새로움 | 미정 | ⭐⭐⭐⭐⭐ |

---

## 주요 도구별 분석

### 1. DALL-E 3 (OpenAI)

**타로 적합성**: ⭐⭐⭐ (3/5)

**장점**:
- 안정적인 API 접근
- 강력한 콘텐츠 안전 시스템
- OpenAI 생태계 통합

**단점**:
- Art Nouveau 스타일에서 일관성 유지 어려움
- 캐릭터/요소 일관성 도구 부족
- 비교적 높은 가격 ($0.04-0.12/img)

**결론**: 단일 이미지 품질은 좋으나, 78장 전체의 스타일 일관성 유지가 어려움.

---

### 2. Midjourney

**타로 적합성**: ⭐⭐ (2/5)

**장점**:
- **예술적 품질 최고** (아트워크, 컨셉 아트)
- 풍부한 텍스처, 드라마틱한 조명

**단점**:
- **공식 API 없음** (가장 큰 제약)
- 비공식 API 사용 시 계정 정지 위험
- 자동화 파이프라인 구축 어려움

**결론**: 품질은 최고이나, 자동화 파이프라인 구축이 어렵고 TOS 위반 위험이 있어 프로덕션 파이프라인에는 부적합.

---

### 3. Stable Diffusion 3.5 (Stability AI)

**타로 적합성**: ⭐⭐⭐⭐ (4/5)

**장점**:
- 오픈소스 기반 (커스터마이징 가능)
- **LoRA 파인튜닝 지원** (스타일 일관성 향상)
- **ControlNet, IP-Adapter 통합** 가능
- 합리적인 가격 (6.5 credits/img)

**단점**:
- 초기 설정 복잡도
- 모델 선택의 어려움

**결론**: LoRA와 ControlNet 조합으로 78장 일관성 유지 가능. 장기적으로 커스터마이징이 필요한 경우 최적.

---

### 4. Flux 2 (Black Forest Labs)

**타로 적합성**: ⭐⭐⭐⭐⭐ (5/5)

**장점**:
- **속도**: FLUX.2 Klein은 10 steps에서 프로덕션급 품질
- **품질**: 프롬프트 준수도 높음
- **일관성**: LoRA 지원으로 스타일 일관성 유지 용이
- **유연성**: Max, Pro, Flex, Dev, Klein 등 다양한 변형

**단점**:
- 비교적 신규 모델 (2025.11 출시)
- API 가격 정보 확정 필요

**결론**: 타로 카드 78장 일관된 스타일 생성에 최적. **Flux 2 + LoRA 파인튜닝** 조합 추천.

---

## 추천

### Primary: Flux 2 + LoRA

**이유**:
1. **일관성**: LoRA 파인튜닝으로 78장 스타일 일관성 확보
2. **품질**: Art Nouveau 스타일에 적합한 고품질 생성
3. **속도**: 빠른 생성 속도로 프로토타입 이터레이션 용이
4. **확장성**: 향후 스타일 변경/개선 가능

### Secondary: Stable Diffusion 3.5 + LoRA

**이유**:
1. **오픈소스**: 완전한 제어 가능
2. **커스터마이징**: ControlNet, IP-Adapter 활용 가능
3. **비용 효율**: 장기적으로 self-hosted 옵션 가능

---

## 일관성 유지 기술

### LoRA (Low-Rank Adaptation)

**목적**: 적은 데이터로 특정 스타일 학습

**사용 시나리오**:
1. 5-10장 샘플 생성
2. LoRA 파인튜닝 (Art Nouveau + zenga 스타일)
3. 나머지 68장 생성

### ControlNet

**목적**: 구조적 일관성 유지 (포즈, 레이아웃)

**사용 시나리오**:
1. 레퍼런스 이미지의 구조 추출
2. ControlNet으로 동일 구조 유지하며 재생성

### IP-Adapter

**목적**: 캐릭터/요소 재사용

**사용 시나리오**:
1. 특정 캐릭터 (예: The Fool의 주인공) 생성
2. IP-Adapter로 다른 카드에 동일 캐릭터 재사용

---

## 다음 단계

1. **최신 방법론 탐색** → Subtopic 03: ControlNet, LoRA, IP-Adapter 심화 조사
2. **프롬프트 실험** → Subtopic 04: Flux 2로 3-5장 카드 생성 테스트
3. **파이프라인 설계** → Subtopic 05: Flux 2 + LoRA 기반 아키텍처 초안

---

## Artifacts

- [research/external/02-image-generation-api-research.md](../research/external/02-image-generation-api-research.md)
- [research/external/03-extended-research.md](../research/external/03-extended-research.md)

---

## 결론

✅ **Flux 2 + LoRA 파인튜닝** 조합이 타로 카드 78장 일관된 스타일 생성에 최적임을 확인했습니다.

다음 단계로 ControlNet, LoRA, IP-Adapter 등 일관성 유지 기술을 심화 조사합니다.

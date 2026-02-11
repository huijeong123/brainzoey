# 확장 리서치: 빅테크 동향 및 영상 생성 기술

> **Date**: 2026-02-04
> **Source**: Web Research (추가 조사)
> **Purpose**: 이미지/영상 생성 기술 최신 동향 및 타로 프로젝트 적용 가능성 분석

---

## 요약

기존 이미지 생성 API 리서치에 더해, 빅테크(Google, Meta, OpenAI)의 최신 동향과 영상 생성 기술까지 범위를 확장하여 조사했습니다.

### 핵심 결론

| 영역 | 추천 | 이유 |
|-----|------|------|
| **이미지 생성** | Flux 2 + LoRA (유지) | 품질, 속도, 커스터마이징 |
| **대안** | Imagen 4 (Google) | 미세 디테일, 빅테크 안정성 |
| **영상 확장 (선택)** | Kling 2.0 / CogVideoX | 카드 애니메이션 용도 |

---

## 1. Google 동향

### 1.1 Imagen 4

- **해상도**: 최대 2K
- **강점**: 미세 디테일 (섬유 질감, 물방울, 동물 털)
- **스타일**: 포토리얼리즘 ~ 추상 아트 모두 지원
- **접근**: Google Vertex AI

**타로 적용 가능성**:
- Art Nouveau 스타일의 섬세한 장식 표현에 적합
- Suit별 원소 표현 (물, 불, 공기, 땅) 디테일 우수

### 1.2 Veo 3

- **핵심 기능**: **네이티브 오디오 생성** (효과음, 대사, 배경음악)
- **해상도**: 4K
- **길이**: 분 단위 영상 생성 가능
- **물리 엔진**: 자연스러운 인체 움직임

**타로 적용 가능성**:
- 카드 공개 시 드라마틱한 애니메이션 + 사운드
- 리딩 결과 영상 콘텐츠화

### 1.3 Flow (통합 도구)

- Veo 3 + Imagen 4 + Gemini AI를 하나의 플랫폼으로 통합
- 영화 제작 수준의 창작 도구
- 자연어 명령으로 영상 편집

### Sources
- [Google Veo/Imagen Announcement](https://blog.google/technology/google-labs/video-image-generation-update-december-2024/)
- [Veo 3, Imagen 4 on Vertex AI](https://cloud.google.com/blog/products/ai-machine-learning/announcing-veo-3-imagen-4-and-lyria-2-on-vertex-ai)

---

## 2. Meta 동향

### 2.1 Movie Gen (현재)

| 항목 | 값 |
|-----|-----|
| **비디오 모델** | 30B 파라미터 |
| **오디오 모델** | 13B 파라미터 |
| **비디오 길이** | 최대 16초 @ 16fps |
| **오디오 길이** | 45초 (비디오 싱크) |
| **개인화** | 사진 업로드 → 본인 등장 영상 |

**현재 상태**: "아직 비용/시간 문제로 제품 출시 안됨" (Meta CPO)

### 2.2 "Mango" (2026년 상반기 예정)

- **목표**: 고화질 이미지 + 장편 비디오 생성
- **기능**: Text-to-Video, Video-to-Video, 세밀한 편집
- **인프라**: H100 GPU 60만 개 규모

**타로 적용 가능성**:
- 2026 하반기 이후 옵션으로 고려
- 장편 리딩 콘텐츠 자동 생성

### Sources
- [Meta Movie Gen](https://ai.meta.com/research/movie-gen/)
- [Meta Mango 2026 Plans](https://www.findarticles.com/meta-developing-next-gen-image-and-video-ai-model-for-2026/)

---

## 3. OpenAI Sora 2 (2026)

### 가격 체계

| 모델 | 720p | 1024p |
|-----|------|-------|
| **Sora 2** | $0.10/초 | - |
| **Sora 2 Pro** | $0.30/초 | $0.50/초 |

**10초 영상 기준**: $1 ~ $5

### 영상 길이

| 모델 | 최대 길이 |
|-----|----------|
| Sora 2 | 4-12초 |
| Sora 2 Pro | 10-25초 |

### 접근 방법

- **2026.01 이후**: Plus ($20/월) 또는 Pro ($200/월) 구독자만
- **API**: Tier 2 이상 ($10 최소 충전)

### 특징
- 오디오 싱크 생성
- 자연어/이미지 입력 모두 지원

### Sources
- [Sora 2 Complete Guide](https://wavespeed.ai/blog/posts/openai-sora-2-complete-guide-2026/)
- [Sora 2 API Pricing](https://www.aifreeapi.com/en/posts/sora-2-api-pricing-quotas)

---

## 4. Runway Gen-3 vs Kling 2.0

### 상세 비교

| 항목 | Runway Gen-3 | Kling 2.0 |
|-----|-------------|-----------|
| **강점** | 크리에이티브 컨트롤, Motion Brush | 포토리얼리즘, 물리 시뮬레이션 |
| **프레임** | 24fps | 30fps |
| **최대 길이** | 5-10초 (Gen-4: 16초) | **최대 3분** (Extend) |
| **가격** | $95/월 (무제한) | $92/월 (8,000 크레딧) |
| **용도** | 시네마틱, 뮤비, 광고 | 내러티브, 인물, 애니메이션 |

### 핵심 차이점

- **Runway**: Motion Brush로 프레임 내 특정 영역에 독립적인 모션 지정 가능 → 정밀 VFX
- **Kling**: 물리 이해 우수, 걷기/달리기/춤 등 복잡한 동작 자연스러움

### 비용 효율

> "Kling AI는 Runway보다 **70% 저렴**하면서 속도와 리얼리즘 우수"

### 타로 적용 추천

- **카드 공개 애니메이션**: Kling 2.0 (저렴, 빠름, 자연스러움)
- **아트 디렉션 중심 영상**: Runway Gen-3 (세밀한 제어)

### Sources
- [Kling vs Runway 2026](https://wavespeed.ai/blog/posts/kling-vs-runway-gen3-comparison-2026/)
- [AI Video Tools Comparison](https://aicreativehub.eu/ai-video-tools/)

---

## 5. 오픈소스 비디오 모델

### 상세 비교

| 모델 | 개발사 | 파라미터 | 특징 | VRAM 요구 | 라이선스 |
|-----|-------|---------|------|----------|---------|
| **HunyuanVideo 1.5** | Tencent | 13B | 시네마틱, 15초/720p, 아바타 | A100/H100 | - |
| **Mochi 1** | Genmo | 10B | 포토리얼, **LoRA 지원** | 40GB+ | Apache 2.0 |
| **CogVideoX** | Zhipu/Tsinghua | 5B | I2V, **16GB GPU 가능** | 16GB | Apache 2.0 |
| **LTX-Video** | Lightricks | - | 경량 | 8GB+ | - |

### 접근성 기준 추천

| 환경 | 추천 모델 |
|-----|----------|
| 고사양 (A100+) | HunyuanVideo 1.5 |
| 중간 (40GB) | Mochi 1 |
| **소비자 GPU (16GB)** | **CogVideoX** |

### 타로 적용 가능성

- **CogVideoX**: 로컬 실험용으로 적합 (16GB GPU로 가능)
- **Mochi**: LoRA 파인튜닝으로 클림트 스타일 학습 가능

### Sources
- [Open Source Video Models 2026](https://www.hyperstack.cloud/blog/case-study/best-open-source-video-generation-models)
- [HunyuanVideo GitHub](https://github.com/Tencent-Hunyuan/HunyuanVideo)

---

## 6. 디지몬/포켓몬 실사화 영상 기술

### 유튜브 크리에이터들이 사용하는 워크플로우

```
1. 애니메이션 이미지 준비
   ↓
2. AI로 실사화 (Stable Diffusion / DALL-E)
   ↓
3. Image-to-Video 변환 (Minimax / fal.ai)
   ↓
4. 스타일 전이 (DomoAI / GoEnhance)
   ↓
5. 18초 변환 클립 완성
```

### 주요 도구

| 도구 | 기능 | 특징 |
|-----|------|------|
| **DomoAI** | 영상 스타일 변환 | 애니메↔실사 변환, 레퍼런스 스타일 적용 |
| **GoEnhance AI** | 영상 향상 | 4K/60fps, 캐릭터 일관성, 애니메 변환 |
| **Deevid AI** | Video-to-Video | 레퍼런스 이미지 기반 스타일 적용 |
| **AI Content Labs** | 통합 워크플로우 | OpenAI + Minimax + fal.ai 조합 |

### 타로 적용 가능성

- **스타일 전이**: 기존 타로 카드 이미지 → 클림트 스타일 변환
- **애니메이션화**: 정적 카드 이미지 → 6초 애니메이션

### Sources
- [DomoAI](https://www.domoai.app/)
- [GoEnhance AI](https://www.goenhance.ai/)
- [AI Anime to Real Life](https://www.vidnoz.com/ai-solutions/anime-to-real-life.html)

---

## 7. 타로 프로젝트 적용 분석

### 7.1 이미지 생성 옵션 (최종)

| 순위 | 도구 | 용도 | 비용 |
|-----|------|-----|------|
| **1** | Flux 2 + LoRA | 78장 메인 생성 | ~$30-50 |
| 2 | Imagen 4 | 대안 테스트 | Vertex AI |
| 3 | SD 3.5 + LoRA | 실험/파인튜닝 | ~$20 |

### 7.2 영상 확장 옵션 (선택적)

**용도별 추천**:

| 용도 | 추천 도구 | 이유 | 비용 |
|-----|----------|-----|------|
| 카드 공개 애니메이션 | Kling 2.0 | 저렴, 빠름, 3분까지 | $92/월 |
| 로컬 실험 | CogVideoX | 16GB GPU 가능, 무료 | 무료 |
| 고품질 영상 | Veo 3 | 4K, 오디오 싱크 | Vertex AI |
| 스타일 전이 | DomoAI | 클림트 스타일 유지 | 가변 |

### 7.3 의사결정 포인트

**결정 필요**:
1. 이미지 생성 도구 최종 확정 (Flux 2 vs Imagen 4)
2. 영상 확장 여부 (Scope에 포함할지)
3. LoRA 학습용 레퍼런스 이미지 스타일 방향

**추가 조사 필요**:
1. Flux 2 vs Imagen 4 실제 품질 비교 (샘플 생성)
2. LoRA 학습 비용 정확한 산정
3. 영상 확장 시 예상 작업량

---

## 8. 다음 단계

### 8.1 이미지 생성 (Subtopic 04)
1. Flux 2 API 테스트 (fal.ai)
2. 3-5장 카드로 프롬프트 실험
3. 스타일 일관성 평가

### 8.2 영상 확장 (별도 검토)
1. Scope 결정 (이미지만 vs 이미지+영상)
2. 도구 선정 (Kling vs CogVideoX)
3. 파일럿 영상 제작

---

## References

### Google
- [Veo/Imagen Update Dec 2024](https://blog.google/technology/google-labs/video-image-generation-update-december-2024/)
- [Veo 3, Imagen 4 on Vertex AI](https://cloud.google.com/blog/products/ai-machine-learning/announcing-veo-3-imagen-4-and-lyria-2-on-vertex-ai)

### Meta
- [Movie Gen](https://ai.meta.com/research/movie-gen/)
- [Meta Mango 2026](https://www.findarticles.com/meta-developing-next-gen-image-and-video-ai-model-for-2026/)

### OpenAI
- [Sora 2 Guide](https://wavespeed.ai/blog/posts/openai-sora-2-complete-guide-2026/)
- [Sora 2 Pricing](https://www.aifreeapi.com/en/posts/sora-2-api-pricing-quotas)

### Video Generation
- [Kling vs Runway 2026](https://wavespeed.ai/blog/posts/kling-vs-runway-gen3-comparison-2026/)
- [Open Source Video Models](https://www.hyperstack.cloud/blog/case-study/best-open-source-video-generation-models)
- [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo)

### Style Transfer
- [DomoAI](https://www.domoai.app/)
- [GoEnhance AI](https://www.goenhance.ai/)

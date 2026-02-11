/**
 * Quality Metrics Types
 *
 * 타로 리딩 품질을 측정하기 위한 타입 정의
 * feat-008: Multi-dimensional Quality Metrics
 */

/**
 * 개별 메트릭 점수
 */
export interface MetricScore {
  /** 점수 (0-100) */
  score: number
  /** 신뢰도 (0-1) */
  confidence: number
  /** 점수 근거 */
  signals: Signal[]
}

/**
 * 점수 근거
 */
export interface Signal {
  /** 신호 유형 */
  type: string
  /** 신호 값 */
  value: string | number
  /** 점수 기여도 */
  contribution: number
  /** 설명 */
  description: string
}

/**
 * 메트릭 차원별 세부 분석
 */
export interface MetricBreakdown {
  /** 차원 이름 */
  dimension: MetricDimension
  /** 점수 (0-100) */
  score: number
  /** 가중치 */
  weight: number
  /** 기여도 (score * weight) */
  contribution: number
  /** 상세 내역 */
  details: string[]
}

/**
 * 5개 품질 메트릭 차원
 */
export type MetricDimension =
  | 'specificity'           // 구체성
  | 'personaConsistency'    // 페르소나 일관성
  | 'actionOrientation'     // 액션 지향성
  | 'empathy'               // 공감도
  | 'insight'               // 통찰력

/**
 * 전체 품질 메트릭
 */
export interface QualityMetrics {
  /** 구체성 점수 (15%) */
  specificity: MetricScore
  /** 페르소나 일관성 점수 (15%) */
  personaConsistency: MetricScore
  /** 액션 지향성 점수 (15%) */
  actionOrientation: MetricScore
  /** 공감도 점수 (30%) */
  empathy: MetricScore
  /** 통찰력 점수 (25%) */
  insight: MetricScore
  /** 가중 평균 총점 */
  totalScore: number
  /** 차원별 세부 분석 */
  breakdown: MetricBreakdown[]
  /** 개선 권장사항 */
  recommendations: string[]
}

/**
 * 메트릭 가중치
 */
export const METRIC_WEIGHTS: Record<MetricDimension, number> = {
  specificity: 0.15,
  personaConsistency: 0.15,
  actionOrientation: 0.15,
  empathy: 0.30,
  insight: 0.25,
}

/**
 * 리딩 해석 입력
 */
export interface InterpretationInput {
  /** 해석 텍스트 */
  text: string
  /** 페르소나 ID (선택) */
  personaId?: string
  /** 사용자 질문 (선택) */
  question?: string
}

/**
 * 개별 카드 해석 + 메트릭
 */
export interface CardInterpretationWithMetrics {
  /** 포지션 */
  position: string
  /** 카드 이름 */
  card: string
  /** 해석 텍스트 */
  interpretation: string
  /** 품질 메트릭 */
  metrics: QualityMetrics
}

/**
 * 전체 리딩 결과 + 메트릭
 */
export interface ReadingResultWithMetrics {
  /** 질문 */
  question: string
  /** 페르소나 */
  persona: string
  /** 개별 카드 해석 */
  cards: CardInterpretationWithMetrics[]
  /** 종합 해석 */
  synthesis: string
  /** 종합 해석 메트릭 */
  synthesisMetrics: QualityMetrics
  /** 전체 평균 메트릭 */
  overallMetrics: QualityMetrics
}

/**
 * Question Type Classifier Types
 *
 * feat-002: Question Type Classifier
 */

/**
 * 질문 유형 (Primary)
 */
export type QuestionType =
  | 'relationship' // 관계
  | 'career' // 진로
  | 'finance' // 재정
  | 'health' // 건강
  | 'growth' // 자아 성장

/**
 * 질문 하위 분류
 */
export type QuestionSubType =
  // 관계
  | 'romance' // 연애
  | 'family' // 가족
  | 'friendship' // 우정
  | 'workplace' // 직장 동료
  // 진로
  | 'job-change' // 이직
  | 'startup' // 창업
  | 'study' // 학업
  | 'promotion' // 승진
  // 재정
  | 'investment' // 투자
  | 'spending' // 지출
  | 'business' // 사업
  // 건강
  | 'physical' // 신체
  | 'mental' // 정신
  | 'habits' // 습관
  // 자아 성장
  | 'direction' // 방향
  | 'meaning' // 의미
  | 'identity' // 정체성

/**
 * 해석 가이드 힌트
 */
export interface ContextHint {
  /** 해석 초점 */
  focus: string
  /** 피해야 할 주제 */
  avoidTopics: string[]
  /** 제안하는 프레임 */
  suggestedFraming: string
}

/**
 * 질문 분류 결과
 */
export interface QuestionClassifierResult {
  /** 주 유형 */
  primaryType: QuestionType
  /** 하위 유형 (선택) */
  subType?: QuestionSubType
  /** 보조 유형 (복합 질문인 경우) */
  secondaryType?: QuestionType
  /** 확신도 (0-1) */
  confidence: number
  /** 감지된 키워드 */
  keywords: string[]
  /** 해석 가이드 */
  contextHints: ContextHint
  /** 분류 근거 */
  reasoning: string
}

/**
 * CLI Renderer
 *
 * 타로 리딩 결과를 CLI 환경에서 시각적으로 렌더링
 * feat-009: Result Format Enhancement
 */

/**
 * ANSI 색상 코드
 */
export const COLORS = {
  MYSTIC_GOLD: '\x1b[1;33m', // Bold Yellow (핵심 메시지)
  BRIGHT_YELLOW: '\x1b[93m', // Bright Yellow (키워드)
  ENERGY_GREEN: '\x1b[92m', // Bright Green (조언)
  INTUITION_BLUE: '\x1b[94m', // Bright Blue (성찰 질문)
  ALERT_ORANGE: '\x1b[91m', // Bright Red (경고)
  MYSTIC_PURPLE: '\x1b[35m', // Magenta (구분선)
  SILVER: '\x1b[37m', // White (아이콘)
  BOLD: '\x1b[1m', // Bold
  ITALIC: '\x1b[3m', // Italic
  RESET: '\x1b[0m', // Reset
} as const

/**
 * 렌더링 모드
 */
export type RenderMode = 'scan' | 'explore' | 'full'

/**
 * Visual 요소 타입
 */
export interface VisualElement {
  text: string
  color?: string
  ansiCode?: string
  icon?: string
  priority?: number
}

export interface VisualKeyword {
  text: string
  color: string
  ansiCode: string
  priority?: number
}

export interface VisualAdvice {
  items: string[]
  actionItems?: string[]
  color: string
  ansiCode: string
  icon: string
  priority?: number
}

export interface VisualReflection {
  question: string
  color: string
  ansiCode: string
  icon: string
  priority?: number
  style?: string
}

export interface VisualFlow {
  text: string
  color: string
  ansiCode: string
  icon: string
  priority?: number
  wordCount?: number
}

export interface SynthesisVisual {
  coreMessage: VisualElement & {
    emphasis: string
  }
  keywords: VisualKeyword[]
  flow?: VisualFlow
  advice: VisualAdvice
  reflection: VisualReflection
}

export interface CardVisual {
  core: VisualElement & {
    emphasis: string
  }
  keywords: VisualKeyword[]
  body: string
  advice: {
    text: string
    actionItems: string[]
    color: string
    ansiCode: string
  }
}

export interface IndividualCard {
  position: string
  card: string
  visual: CardVisual
  rawText: string
}

export interface ReadingResultFormatted {
  id: string
  timestamp: string
  config: {
    question: string
    spread: string
    persona: string
    provider: string
    model: string
  }
  cards: Array<{
    cardId: string
    position: string
    orientation: string
    name: string
  }>
  results: {
    synthesis: {
      visual: SynthesisVisual
      rawText: string
    }
    individual: IndividualCard[]
  }
  uxMetadata?: {
    defaultMode: RenderMode
    supportedModes: RenderMode[]
    estimatedReadingTime?: {
      scan: number
      explore: number
      full: number
    }
  }
}

/**
 * 렌더링 옵션
 */
export interface RenderOptions {
  mode?: RenderMode
  useColors?: boolean
  maxWidth?: number
}

/**
 * 색상 지원 감지
 */
export function supportsColor(): boolean {
  // Node.js 환경에서 터미널 색상 지원 감지
  if (typeof process === 'undefined') return false

  const { env } = process

  if (env.FORCE_COLOR !== undefined) {
    return env.FORCE_COLOR !== '0'
  }

  if (
    env.TERM === 'dumb' ||
    (!process.stdout.isTTY && env.TERM !== 'xterm-256color')
  ) {
    return false
  }

  return true
}

/**
 * 텍스트 줄바꿈 (80자 제한)
 */
export function wrapText(text: string, maxWidth = 80, indent = 2): string {
  const indentStr = ' '.repeat(indent)
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = indentStr

  for (const word of words) {
    const testLine = currentLine + (currentLine === indentStr ? '' : ' ') + word

    if (testLine.length > maxWidth) {
      if (currentLine !== indentStr) {
        lines.push(currentLine)
      }
      currentLine = indentStr + word
    } else {
      currentLine = testLine
    }
  }

  if (currentLine !== indentStr) {
    lines.push(currentLine)
  }

  return lines.join('\n')
}

/**
 * 구분선 렌더링
 */
function renderDivider(
  color: string,
  char = '═',
  length = 47,
  resetColor = COLORS.RESET
): string {
  return color + char.repeat(length) + resetColor
}

/**
 * 섹션 헤더 렌더링
 */
function renderSectionHeader(
  icon: string,
  title: string,
  color: string
): string {
  return color + icon + ' ' + title + COLORS.RESET
}

/**
 * 종합 해석 렌더링
 */
function renderSynthesis(
  synthesis: SynthesisVisual,
  mode: RenderMode,
  useColors: boolean
): string {
  const lines: string[] = []

  const c = useColors ? COLORS : ({} as typeof COLORS)
  const resetIfColor = useColors ? COLORS.RESET : ''

  // 헤더
  lines.push(renderDivider(c.MYSTIC_PURPLE || '', '═', 47, resetIfColor))
  lines.push(
    renderSectionHeader('🔮', '타로 리딩 결과', c.MYSTIC_GOLD || '')
  )
  lines.push(renderDivider(c.MYSTIC_PURPLE || '', '═', 47, resetIfColor))
  lines.push('')

  // 핵심 메시지 (모든 모드)
  lines.push(renderSectionHeader('🔥', '핵심 메시지', c.MYSTIC_GOLD || ''))
  const coreMsg = (c.BOLD || '') + '→ ' + synthesis.coreMessage.text + resetIfColor
  lines.push(wrapText(coreMsg, 80, 2))
  lines.push('')

  // 키워드 (모든 모드)
  lines.push(renderSectionHeader('🟡', '키워드', c.BRIGHT_YELLOW || ''))
  const keywordText = synthesis.keywords.map((k) => k.text).join('  • ')
  lines.push(
    (c.BRIGHT_YELLOW || '') + '  • ' + keywordText + resetIfColor
  )
  lines.push('')

  if (mode === 'scan') {
    lines.push(renderDivider(c.MYSTIC_PURPLE || '', '═', 47, resetIfColor))
    return lines.join('\n')
  }

  // 흐름 (explore, full)
  if (synthesis.flow && mode === 'full') {
    lines.push(renderSectionHeader('📖', '흐름', c.SILVER || ''))
    lines.push(wrapText(synthesis.flow.text, 80, 2))
    lines.push('')
  }

  // 조언 (explore, full)
  lines.push(renderSectionHeader('🟢', '조언', c.ENERGY_GREEN || ''))
  synthesis.advice.items.forEach((item) => {
    lines.push((c.ENERGY_GREEN || '') + '  ✓ ' + item + resetIfColor)
  })
  lines.push('')

  // 성찰 질문 (explore, full)
  lines.push(renderSectionHeader('🔵', '성찰 질문', c.INTUITION_BLUE || ''))
  const question =
    (c.ITALIC || '') + '  ❓ ' + synthesis.reflection.question + resetIfColor
  lines.push(wrapText(question, 80, 3))
  lines.push('')

  lines.push(renderDivider(c.MYSTIC_PURPLE || '', '═', 47, resetIfColor))

  return lines.join('\n')
}

/**
 * 개별 카드 렌더링
 */
function renderIndividualCards(
  cards: IndividualCard[],
  useColors: boolean
): string {
  const lines: string[] = []
  const c = useColors ? COLORS : ({} as typeof COLORS)
  const resetIfColor = useColors ? COLORS.RESET : ''

  cards.forEach((card, i) => {
    lines.push('')
    lines.push(renderDivider(c.SILVER || '', '─', 47, resetIfColor))
    lines.push(
      (c.BOLD || '') + `${card.position} - ${card.card}` + resetIfColor
    )
    lines.push(renderDivider(c.SILVER || '', '─', 47, resetIfColor))
    lines.push('')

    // 핵심
    lines.push(renderSectionHeader('🔥', '핵심', c.MYSTIC_GOLD || ''))
    lines.push((c.BOLD || '') + '  ' + card.visual.core.text + resetIfColor)
    lines.push('')

    // 키워드
    lines.push(renderSectionHeader('🟡', '키워드', c.BRIGHT_YELLOW || ''))
    const keywordText = card.visual.keywords.map((k) => k.text).join(', ')
    lines.push((c.BRIGHT_YELLOW || '') + '  ' + keywordText + resetIfColor)
    lines.push('')

    // 해석
    lines.push(renderSectionHeader('해석', '', c.SILVER || ''))
    lines.push(wrapText(card.visual.body, 80, 2))
    lines.push('')

    // 조언
    lines.push(renderSectionHeader('🟢', '조언', c.ENERGY_GREEN || ''))
    lines.push(wrapText(card.visual.advice.text, 80, 2))
    lines.push('')
  })

  lines.push(renderDivider(c.SILVER || '', '─', 47, resetIfColor))

  return lines.join('\n')
}

/**
 * 타로 리딩 결과 렌더링
 *
 * @param result - 시뮬레이션 결과 (formatted)
 * @param options - 렌더링 옵션
 * @returns CLI 출력 문자열
 */
export function renderReading(
  result: ReadingResultFormatted,
  options: RenderOptions = {}
): string {
  const {
    mode = result.uxMetadata?.defaultMode || 'explore',
    useColors = supportsColor(),
  } = options

  const lines: string[] = []

  // 종합 해석
  lines.push(renderSynthesis(result.results.synthesis.visual, mode, useColors))

  // 개별 카드 (full 모드만)
  if (mode === 'full') {
    lines.push(renderIndividualCards(result.results.individual, useColors))
  }

  return lines.join('\n')
}

/**
 * JSON 파일에서 로드 후 렌더링
 */
export function renderFromFile(
  filePath: string,
  options: RenderOptions = {}
): string {
  const fs = require('fs')
  const content = fs.readFileSync(filePath, 'utf-8')
  const result: ReadingResultFormatted = JSON.parse(content)

  return renderReading(result, options)
}

/**
 * 렌더링 결과를 콘솔에 출력
 */
export function printReading(
  result: ReadingResultFormatted,
  options: RenderOptions = {}
): void {
  console.log(renderReading(result, options))
}

/**
 * 파일에서 로드 후 콘솔에 출력
 */
export function printFromFile(
  filePath: string,
  options: RenderOptions = {}
): void {
  console.log(renderFromFile(filePath, options))
}

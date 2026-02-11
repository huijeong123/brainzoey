/**
 * CLI Renderer Test Script
 *
 * 3가지 렌더링 모드를 테스트
 */

import { readFileSync } from 'fs'
import { renderReading, COLORS, supportsColor } from './cli-renderer'
import type { RenderMode, ReadingResultFormatted } from './cli-renderer'

/**
 * 테스트 실행
 */
async function main() {
  const inputPath =
    '/Users/sonjunhyek/works/zenga/apps/web/.claude/simulations/2026-02-04/sim-001-formatted.json'

  console.log('🧪 CLI Renderer Test\n')
  console.log(`파일: ${inputPath}`)
  console.log(`색상 지원: ${supportsColor() ? '✅' : '❌'}\n`)

  // JSON 로드
  const content = readFileSync(inputPath, 'utf-8')
  const result: ReadingResultFormatted = JSON.parse(content)

  const modes: RenderMode[] = ['scan', 'explore', 'full']

  for (const mode of modes) {
    console.log('\n')
    console.log(COLORS.MYSTIC_PURPLE + '═'.repeat(60) + COLORS.RESET)
    console.log(
      COLORS.MYSTIC_GOLD +
        `📋 Mode: ${mode.toUpperCase()}` +
        COLORS.RESET
    )
    console.log(COLORS.MYSTIC_PURPLE + '═'.repeat(60) + COLORS.RESET)
    console.log()

    try {
      const output = renderReading(result, { mode })
      console.log(output)
    } catch (error) {
      console.error(`❌ 렌더링 실패 (${mode} 모드):`, error)
    }

    console.log('\n')
  }

  console.log(COLORS.ENERGY_GREEN + '✨ 테스트 완료!' + COLORS.RESET)
  console.log(
    '\n💡 사용법: npx tsx lib/test-cli-renderer.ts'
  )
}

main()

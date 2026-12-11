import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const css = readFileSync(
  new URL('../components/portfolio/PortfolioExperience.module.css', import.meta.url),
  'utf8',
)
const globals = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8')

function rule(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`))
  assert.ok(match, `missing CSS rule: ${selector}`)
  return match[1]
}

function px(block, property) {
  const match = block.match(new RegExp(`(?:^|;|\\s)${property}:\\s*(-?\\d+)px`))
  assert.ok(match, `${property} must be set in px`)
  return Number(match[1])
}

test('o token de 44px do DESIGN.md continua valendo 44px', () => {
  assert.match(globals, /--font-size-display-md:\s*44px;/)
})

// Antes: margem de cima + 24px de conteúdo. Depois: alvo de 44px centralizado no mesmo lugar.
const CONTENT_HEIGHT = 24
const GROWTH_PER_SIDE = (44 - CONTENT_HEIGHT) / 2

for (const [selector, originalTop] of [
  ['.recentGrid article > a', 24],
  ['.catalogCard > a', 20],
]) {
  test(`botão do card (${selector}) tem alvo de toque de 44px sem mover o texto`, () => {
    const block = rule(selector)
    assert.match(block, /min-height:\s*var\(--font-size-display-md\);/)
    assert.match(block, /display:\s*inline-flex;/)
    assert.match(block, /align-items:\s*center;/)
    assert.equal(px(block, 'margin-top'), originalTop - GROWTH_PER_SIDE)
    assert.equal(px(block, 'margin-bottom'), -GROWTH_PER_SIDE)
  })
}

import assert from 'node:assert/strict'
import test from 'node:test'
import { PORTFOLIO_CATALOG } from '../components/portfolio/portfolio-catalog.ts'

// O selo de status dos cards de "Produtos recentes" (fonte mono de 8px) cabe em uma linha
// até 30 caracteres no card mais estreito (320px e a grade de 1280px). Acima disso ele
// quebra em duas linhas e espreme o rótulo do card.
const MAX_BADGE_CHARS = 30

const recent = PORTFOLIO_CATALOG.filter((entry) => entry.recent)

function assertFits(entry) {
  assert.ok(entry.status.pt.length <= MAX_BADGE_CHARS, `PT badge has ${entry.status.pt.length} chars`)
  assert.ok(entry.status.en.length <= MAX_BADGE_CHARS, `EN badge has ${entry.status.en.length} chars`)
}

test('o selo do CotaPulse cabe em uma linha e mantém o acesso protegido', () => {
  const cotapulse = recent.find((entry) => entry.id === 'cotapulse')
  assert.ok(cotapulse, 'CotaPulse must stay in recent products')
  assertFits(cotapulse)
  assert.match(cotapulse.status.pt, /acesso protegido/)
  assert.match(cotapulse.status.en, /protected access/)
  assert.equal(cotapulse.visibility, 'protected')
})

test('o selo do CantuStudio cabe em uma linha e continua produto público publicado', () => {
  const cantustudio = recent.find((entry) => entry.id === 'cantustudio')
  assert.ok(cantustudio, 'CantuStudio must stay in recent products')
  assertFits(cantustudio)
  assert.match(cantustudio.status.pt, /multiplataforma/i)
  assert.match(cantustudio.status.pt, /publicado/i)
  assert.match(cantustudio.status.en, /multi-platform/i)
  assert.match(cantustudio.status.en, /published/i)
  assert.deepEqual(
    { kind: cantustudio.kind, evidence: cantustudio.evidence, visibility: cantustudio.visibility },
    { kind: 'product', evidence: 'public-url', visibility: 'public' },
  )
})

test('nenhum selo de produtos recentes passa de 30 caracteres', () => {
  const tooLong = recent
    .filter((entry) => entry.status.pt.length > MAX_BADGE_CHARS || entry.status.en.length > MAX_BADGE_CHARS)
    .map((entry) => `${entry.id} (${entry.status.pt.length}/${entry.status.en.length})`)
  assert.deepEqual(tooLong, [])
})

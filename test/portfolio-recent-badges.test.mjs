import assert from 'node:assert/strict'
import test from 'node:test'
import { PORTFOLIO_CATALOG } from '../components/portfolio/portfolio-catalog.ts'

// O selo de status dos cards de "Produtos recentes" (fonte mono de 8px) cabe em uma linha
// até 30 caracteres no card mais estreito (320px e a grade de 1280px). Acima disso ele
// quebra em duas linhas e espreme o rótulo do card.
const MAX_BADGE_CHARS = 30

// Selos que ainda passam do limite e quebram em 320px. Não acrescente itens a esta lista:
// encurte o status.
const KNOWN_LONG_BADGES = new Set(['cantustudio'])

const recent = PORTFOLIO_CATALOG.filter((entry) => entry.recent)

test('o selo do CotaPulse cabe em uma linha e mantém o acesso protegido', () => {
  const cotapulse = recent.find((entry) => entry.id === 'cotapulse')
  assert.ok(cotapulse, 'CotaPulse must stay in recent products')
  assert.ok(cotapulse.status.pt.length <= MAX_BADGE_CHARS, `PT badge has ${cotapulse.status.pt.length} chars`)
  assert.ok(cotapulse.status.en.length <= MAX_BADGE_CHARS, `EN badge has ${cotapulse.status.en.length} chars`)
  assert.match(cotapulse.status.pt, /acesso protegido/)
  assert.match(cotapulse.status.en, /protected access/)
  assert.equal(cotapulse.visibility, 'protected')
})

test('nenhum selo novo de produtos recentes passa de 30 caracteres', () => {
  const tooLong = recent
    .filter((entry) => !KNOWN_LONG_BADGES.has(entry.id))
    .filter((entry) => entry.status.pt.length > MAX_BADGE_CHARS || entry.status.en.length > MAX_BADGE_CHARS)
    .map((entry) => `${entry.id} (${entry.status.pt.length}/${entry.status.en.length})`)
  assert.deepEqual(tooLong, [])
})

test('a lista de selos longos conhecidos só tem itens que ainda passam do limite', () => {
  for (const id of KNOWN_LONG_BADGES) {
    const entry = recent.find((candidate) => candidate.id === id)
    assert.ok(entry, `${id} must still be a recent product`)
    assert.ok(
      entry.status.pt.length > MAX_BADGE_CHARS || entry.status.en.length > MAX_BADGE_CHARS,
      `${id} now fits: remove it from KNOWN_LONG_BADGES`,
    )
  }
})

import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { PORTFOLIO_CATALOG, resolvePortfolioHref } from '../components/portfolio/portfolio-catalog.ts'

const deixa = PORTFOLIO_CATALOG.find((entry) => entry.id === 'deixa')

test('Deixa aparece no portfólio como produto recente em destaque', () => {
  assert.ok(deixa, 'catalog must include the Deixa entry')
  assert.equal(deixa.name, 'Deixa')
  assert.equal(deixa.recent, true)
  assert.equal(deixa.featured, true)
  assert.equal(deixa.kind, 'product')
  assert.equal(deixa.evidence, 'public-url')
  assert.equal(deixa.visibility, 'public')
})

test('Deixa é o segundo card de produtos recentes, logo após o CantuStudio', () => {
  const recentIds = PORTFOLIO_CATALOG.filter((entry) => entry.recent).map((entry) => entry.id)
  assert.deepEqual(recentIds.slice(0, 2), ['cantustudio', 'deixa'])
})

test('o botão da Deixa baixa o DMG pela rota do próprio site nos dois idiomas', () => {
  assert.equal(deixa.href, '/downloads/deixa')
  assert.notEqual(deixa.external, true, 'download stays in the same tab, without the external-link icon')
  assert.equal(resolvePortfolioHref(deixa, 'pt'), '/downloads/deixa')
  assert.equal(resolvePortfolioHref(deixa, 'en'), '/downloads/deixa')
  assert.ok(existsSync('app/downloads/deixa/route.ts'), 'the download route must exist in the app')
  assert.deepEqual(deixa.cta, { pt: 'Baixar para Mac', en: 'Download for Mac' })
})

test('o card da Deixa declara os requisitos do Mac e não promete IA ligada por padrão', () => {
  assert.match(deixa.status.pt, /Apple Silicon/)
  assert.match(deixa.status.pt, /macOS 15\+/)
  assert.match(deixa.status.en, /Apple Silicon/)
  assert.match(deixa.status.en, /macOS 15\+/)
  // Acima de ~30 caracteres o selo de status do card de "Produtos recentes" quebra em duas linhas
  // e cobre o rótulo do card em 1280px.
  assert.ok(deixa.status.pt.length <= 30, `PT status too long for the recent-card badge: ${deixa.status.pt.length}`)
  assert.ok(deixa.status.en.length <= 30, `EN status too long for the recent-card badge: ${deixa.status.en.length}`)
  assert.match(deixa.summary.pt, /se você ligar a IA/)
  assert.match(deixa.summary.en, /when you turn AI on/)
  assert.equal(deixa.installCommand, 'brew install --cask paulopierrondi/tap/deixa')
  assert.equal(deixa.secondaryHref, 'https://github.com/paulopierrondi/deixa')
  assert.deepEqual(deixa.secondaryCta, { pt: 'Dar estrela no GitHub', en: 'Star on GitHub' })
})

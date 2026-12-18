import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import test from 'node:test'

import { COPY } from '../components/home-v2/copy.ts'
import { PAULO_PORTFOLIO_COPY } from '../app/paulo/paulo-portfolio-data.ts'
import { FOUR_PILLARS } from '../lib/positioning/four-pillars.ts'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

test('P0 confidentiality: no client PDF/DOCX assets exist under public/itau and subpaths redirect', async () => {
  for (const leaked of [
    'public/itau',
    'public/itau/itau-ai-governance-architecture-reference.pdf',
    'public/itau/itau-ai-governance-architecture-reference.docx',
  ]) {
    await assert.rejects(access(new URL(`../${leaked}`, import.meta.url)))
  }

  const nextConfig = await read('next.config.ts')
  assert.match(nextConfig, /source:\s*'\/itau\/:path\+',\s*destination:\s*'\/about'/)
})

test('P0 career hygiene: public indexed pages and GEO files contain zero relocation/visa or candidate-hunting flags', async () => {
  const publicFiles = await Promise.all([
    read('public/llms.txt'),
    read('public/llms-full.txt'),
    read('public/geo.md'),
    read('public/answers.json'),
    read('app/(pt)/answers/quem-e-paulo-pierrondi/page.tsx'),
    read('app/(en)/en/answers/who-is-paulo-pierrondi/page.tsx'),
    read('app/paulo/PauloPortfolioExperience.tsx'),
    read('app/paulo/paulo-portfolio-data.ts'),
    read('app/paulo/labs/FinancialConstraintSolverLab.tsx'),
    read('app/paulo/labs/JevProbabilisticRouterLab.tsx'),
    read('components/home-v2/copy.ts'),
  ])

  const forbidden = /open to U\.S\. relocation|aberto a realocação para os EUA|visa\/sponsorship|visa sponsorship|CANDIDATE THESIS|CANDIDATE & ARCHITECTURE DOSSIER|Why high-signal engineering teams hire|\bMTP\b/i
  for (const body of publicFiles) {
    assert.doesNotMatch(body, forbidden)
  }
})

test('4-pillar synthesis (Strategy · Delivery · Tech · Commercial) is unified across HomeV2, Dossier, About, Atuação, and GEO', async () => {
  assert.deepEqual(
    FOUR_PILLARS.pt.map((p) => p.id),
    ['strategy', 'delivery', 'tech', 'commercial'],
  )
  assert.deepEqual(
    FOUR_PILLARS.en.map((p) => p.id),
    ['strategy', 'delivery', 'tech', 'commercial'],
  )

  assert.equal(COPY.pt.skills.categories.length, 4)
  assert.equal(COPY.en.skills.categories.length, 4)
  assert.equal(PAULO_PORTFOLIO_COPY.pt.edgeSection.items.length, 4)
  assert.equal(PAULO_PORTFOLIO_COPY.en.edgeSection.items.length, 4)

  // PT HomeV2 must never send public visitors to token-locked /automacoes or /control_tower
  for (const item of COPY.pt.projects.items) {
    assert.doesNotMatch(item.ctaPrimary?.href ?? '', /^\/(?:automacoes|control_tower)/)
  }

  // Unified App Store count (20 showcased apps / 22 verified records)
  assert.equal(COPY.pt.about.stats[3].value, '20')
  assert.equal(COPY.en.about.stats[3].value, '20')

  const [llms, llmsFull, geo, answersRaw, whoEn] = await Promise.all([
    read('public/llms.txt'),
    read('public/llms-full.txt'),
    read('public/geo.md'),
    read('public/answers.json'),
    read('app/(en)/en/answers/who-is-paulo-pierrondi/page.tsx'),
  ])
  const answers = JSON.parse(answersRaw)

  assert.equal(answers.lastUpdated, '2026-12-18')
  assert.equal(answers.citationHub, 'https://www.pierrondi.dev/ai-search')
  assert.equal(answers.answerDocs.find((d) => d.id === 'ai-search')?.locale, 'en')
  assert.doesNotMatch(answersRaw, /https:\/\/www\.pierrondi\.dev\/citations\b/)
  assert.ok(answers.projectGraph.some((p) => p.name === 'Deixa'))
  assert.ok(answers.answerDocs.some((d) => d.url === 'https://www.pierrondi.dev/en/paulo'))

  for (const body of [llms, llmsFull, geo]) {
    assert.match(body, /2026-12-18/)
    assert.match(body, /paulo@pierrondi\.dev/)
    assert.match(body, /https:\/\/github\.com\/paulopierrondi\/deixa/)
    assert.match(body, /https:\/\/www\.pierrondi\.dev\/en\/paulo/)
    assert.doesNotMatch(body, /Key point 2|Key point 3|Key point 4/)
    assert.doesNotMatch(body, /there is no separate `\/apps` index page|o site não tem `\/en\/answers`/)
  }

  assert.match(whoEn, /href: '\/en\/paulo'/)
  assert.doesNotMatch(whoEn, /href: '\/paulo'/)
})

test('negative agency phrase "horas soltas" / "not loose hours" is purged site-wide', async () => {
  const checked = await Promise.all([
    read('content/authority/paulo-authority-ops.json'),
    read('app/atuacao/AtuacaoContent.tsx'),
    read('app/treinamentos/treinamentos-content.ts'),
    read('app/engajamento/engajamento-copy.ts'),
    read('app/(pt)/engajamento/page.tsx'),
    read('app/(en)/en/engajamento/page.tsx'),
    read('components/home-v2/sections/EngageSection.tsx'),
    read('public/llms.txt'),
    read('public/llms-full.txt'),
    read('public/geo.md'),
  ])

  for (const source of checked) {
    assert.doesNotMatch(source, /horas soltas|hora solta|loose hours/i)
  }
})

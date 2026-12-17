import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { COPY } from '../components/home-v2/copy.ts'
import { PORTFOLIO_CASES } from '../components/portfolio/portfolio-data.ts'
import { getCurrentLanguage, resolveLocalizedPath } from '../lib/i18n/site-language.ts'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

const [ptPauloPage, enPauloPage, experience, dataModule, nextConfig, sitemap, llmsTxt] = await Promise.all([
  read('app/(pt)/paulo/page.tsx'),
  read('app/(en)/en/paulo/page.tsx'),
  read('app/paulo/PauloPortfolioExperience.tsx'),
  read('app/paulo/paulo-portfolio-data.ts'),
  read('next.config.ts'),
  read('app/sitemap.ts'),
  read('public/llms.txt'),
])
const combinedPauloSource = `${experience}\n${dataModule}`

test('/en/paulo and /paulo publish reciprocal hreflang, canonical URLs, and sitemap entries', () => {
  assert.match(ptPauloPage, /canonical:\s*'\/paulo'/)
  assert.match(enPauloPage, /canonical:\s*'\/en\/paulo'/)

  for (const page of [ptPauloPage, enPauloPage]) {
    assert.match(page, /'pt-BR':\s*'\/paulo'/)
    assert.match(page, /'en-US':\s*'\/en\/paulo'/)
    assert.match(page, /'x-default':\s*'\/paulo'/)
  }

  assert.match(sitemap, /path:\s*'\/paulo'/)
  assert.match(sitemap, /path:\s*'\/en\/paulo'/)
  assert.match(llmsTxt, /https:\/\/www\.pierrondi\.dev\/en\/paulo/)

  assert.equal(getCurrentLanguage('/en/paulo'), 'en')
  assert.equal(getCurrentLanguage('/paulo'), 'pt')
  assert.equal(resolveLocalizedPath('/paulo', 'en'), '/en/paulo')
  assert.equal(resolveLocalizedPath('/en/paulo', 'pt'), '/paulo')
})

test('/card and /en/card permanently redirect straight to /en/paulo without 2-hop chains', () => {
  assert.match(nextConfig, /source:\s*'\/card',\s*destination:\s*'\/en\/paulo',\s*permanent:\s*true/)
  assert.match(nextConfig, /source:\s*'\/en\/card',\s*destination:\s*'\/en\/paulo',\s*permanent:\s*true/)
})

test('English executive brief highlights deterministic AI systems, local-first OSS, and FSI engineering without employer leaks', () => {
  assert.match(combinedPauloSource, /Deterministic systems around probabilistic AI\./)
  assert.match(combinedPauloSource, /Deixa — Local-First Real-Time AI & Meeting Runtime/)
  assert.match(combinedPauloSource, /Agent Hub \+ JEV — Multi-Agent OS & Probabilistic Router/)
  assert.match(combinedPauloSource, /Multi-Constraint FSI Pricing & Deal Modeling Engine/)
  assert.match(combinedPauloSource, /https:\/\/github\.com\/paulopierrondi\/deixa/)
  assert.match(combinedPauloSource, /\/downloads\/deixa/)

  // Guardrails: no confidential employer/client internals or public job-seeking flags.
  assert.doesNotMatch(combinedPauloSource, /Bradesco|Susquehanna|Dynamics|Power BI|Surf quote/i)
  assert.doesNotMatch(combinedPauloSource, /open to relocation|looking for a job|seeking employment/i)
})

test('English home and English portfolio never drop visitors onto PT-only or internal routes', () => {
  const forbiddenPtRoutes = ['/automacoes', '/control_tower', '/feitos/sada-servicenow', 'gerar-arranjo-satb']

  for (const item of COPY.en.projects.items) {
    const href = item.ctaPrimary.href
    for (const forbidden of forbiddenPtRoutes) {
      assert.equal(
        href.includes(forbidden),
        false,
        `COPY.en.projects[${item.id}] must not point to PT/internal route ${forbidden} (got ${href})`,
      )
    }
  }

  for (const item of PORTFOLIO_CASES.en) {
    for (const forbidden of forbiddenPtRoutes) {
      assert.equal(
        item.href.includes(forbidden),
        false,
        `PORTFOLIO_CASES.en[${item.id}] must not point to PT/internal route ${forbidden} (got ${item.href})`,
      )
    }
  }

  // English portfolio leads with production AI/engineering systems first.
  assert.deepEqual(
    PORTFOLIO_CASES.en.slice(0, 4).map((item) => item.id),
    ['agenticoscore', 'cantustudio', 'app-portfolio', 'studio-crm'],
  )
})

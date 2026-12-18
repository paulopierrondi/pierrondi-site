import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { COPY } from '../components/home-v2/copy.ts'
import { usesOwnAppChrome } from '../components/home-v2/immersive-routes.ts'
import { PORTFOLIO_CASES } from '../components/portfolio/portfolio-data.ts'
import { CONTACT } from '../lib/contact.ts'
import { getCurrentLanguage, resolveLocalizedPath, shouldHideLanguageSwitcher } from '../lib/i18n/site-language.ts'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

const [
  ptPauloPage,
  enPauloPage,
  sigPrivatePage,
  experience,
  partsModule,
  dataModule,
  portraitStageModule,
  fsiValueModule,
  homeProofModule,
  homeAboutStageModule,
  nextConfig,
  sitemap,
  llmsTxt,
] = await Promise.all([
  read('app/(pt)/paulo/page.tsx'),
  read('app/(en)/en/paulo/page.tsx'),
  read('app/(en)/sig/page.tsx'),
  read('app/paulo/PauloPortfolioExperience.tsx'),
  read('app/paulo/PauloPortfolioParts.tsx'),
  read('app/paulo/paulo-portfolio-data.ts'),
  read('components/portrait/CinematicPortraitStage.tsx'),
  read('components/fsi/FsiValueArchitectureSection.tsx'),
  read('components/home-v2/sections/ProofSection.tsx'),
  read('components/home-v2/sections/AboutFsiAuthorityStage.tsx'),
  read('next.config.ts'),
  read('app/sitemap.ts'),
  read('public/llms.txt'),
])
const combinedPublicPaulo = `${experience}\n${partsModule}\n${dataModule}\n${portraitStageModule}\n${fsiValueModule}`

test('custom domain email paulo@pierrondi.dev replaces public gmail identity', () => {
  assert.equal(CONTACT.email, 'paulo@pierrondi.dev')
  assert.doesNotMatch(combinedPublicPaulo, /pierrondi@gmail\.com/i)
})

test('/en/paulo and /paulo publish reciprocal hreflang, canonical URLs, and standalone executive chrome', () => {
  assert.match(ptPauloPage, /canonical:\s*'\/paulo'/)
  assert.match(enPauloPage, /canonical:\s*'\/en\/paulo'/)

  for (const page of [ptPauloPage, enPauloPage]) {
    assert.match(page, /'pt-BR':\s*'\/paulo'/)
    assert.match(page, /'en-US':\s*'\/en\/paulo'/)
    assert.match(page, /'x-default':\s*'\/paulo'/)
  }

  assert.match(sitemap, /path:\s*'\/paulo'/)
  assert.match(sitemap, /path:\s*'\/en\/paulo'/)
  assert.doesNotMatch(sitemap, /path:\s*'\/sig'/)
  assert.match(llmsTxt, /https:\/\/www\.pierrondi\.dev\/en\/paulo/)
  assert.doesNotMatch(llmsTxt, /\/sig\b/)

  assert.equal(usesOwnAppChrome('/en/paulo'), true)
  assert.equal(usesOwnAppChrome('/paulo'), true)
  assert.equal(usesOwnAppChrome('/sig'), true)
  assert.equal(shouldHideLanguageSwitcher('/sig'), true)
  assert.equal(getCurrentLanguage('/en/paulo'), 'en')
  assert.equal(getCurrentLanguage('/sig'), 'en')
  assert.equal(getCurrentLanguage('/paulo'), 'pt')
  assert.equal(resolveLocalizedPath('/paulo', 'en'), '/en/paulo')
  assert.equal(resolveLocalizedPath('/en/paulo', 'pt'), '/paulo')
})

test('/card and /en/card permanently redirect straight to /en/paulo, and /sig stays strictly noindex', () => {
  assert.match(nextConfig, /source:\s*'\/card',\s*destination:\s*'\/en\/paulo',\s*permanent:\s*true/)
  assert.match(nextConfig, /source:\s*'\/en\/card',\s*destination:\s*'\/en\/paulo',\s*permanent:\s*true/)
  assert.match(sigPrivatePage, /index:\s*false/)
  assert.match(sigPrivatePage, /follow:\s*false/)
  assert.match(sigPrivatePage, /BALA CYNWYD/)
})

test('executive dossier includes scroll logo reconstruction, magnetic buttons, live financial & JEV labs, and zero consulting detours', () => {
  assert.match(experience, /ScrollLogoReconstruction/)
  assert.match(experience, /SectionScrollTransition/)
  assert.match(experience, /FinancialConstraintSolverLab/)
  assert.match(experience, /JevProbabilisticRouterLab/)
  assert.match(experience, /SystemSpecDrawer/)
  assert.match(partsModule, /MagneticButton/)

  assert.match(combinedPublicPaulo, /Deterministic systems around probabilistic AI\./)
  assert.match(combinedPublicPaulo, /Deixa — Local-First Real-Time AI & Meeting Runtime/)
  assert.match(combinedPublicPaulo, /Agent Hub \+ JEV — Multi-Agent OS & Probabilistic Router/)
  assert.match(combinedPublicPaulo, /Multi-Constraint FSI Pricing & Deal Modeling Engine/)
  assert.match(combinedPublicPaulo, /https:\/\/github\.com\/paulopierrondi\/deixa/)
  assert.match(combinedPublicPaulo, /\/downloads\/deixa/)

  // Zero detours to consulting/SEO answer pages inside the executive card data.
  assert.doesNotMatch(dataModule, /\/en\/feitos|\/feitos|\/en\/answers|\/answers/)

  // Public dossier guardrails: no confidential employer/client internals or public job-seeking flags.
  assert.doesNotMatch(combinedPublicPaulo, /Bradesco|TD Bank|Susquehanna|Dynamics|Power BI|Surf quote/i)
  assert.doesNotMatch(combinedPublicPaulo, /open to relocation|looking for a job|seeking employment/i)
})

test('cinematic 4:5 portrait stage and Tier-1 FSI Value Architecture appear on both HomeV2 and Paulo dossier', () => {
  assert.match(portraitStageModule, /paulo-pierrondi-cinematic-fsi\.webp/)
  assert.match(portraitStageModule, /useHydratedReducedMotion/)
  assert.match(partsModule, /<CinematicPortraitStage/)
  assert.match(experience, /<FsiValueArchitectureSection/)
  assert.match(experience, /id="fsi-value"/)
  assert.match(fsiValueModule, /role="tablist"/)

  assert.match(homeProofModule, /paulo-pierrondi-cinematic-fsi\.webp/)
  assert.match(homeProofModule, /data-fsi-executive-spotlight/)
  assert.match(homeAboutStageModule, /<CinematicPortraitStage/)
  assert.match(homeAboutStageModule, /variant="home-fsi-stage"/)
  assert.equal(COPY.en.about.fsiValueStages.length, 4)
  assert.equal(COPY.pt.about.fsiValueStages.length, 4)
  assert.equal(COPY.en.proof.fsiSpotlight.pillars.length, 4)
  assert.equal(COPY.pt.proof.fsiSpotlight.pillars.length, 4)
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

  assert.deepEqual(
    PORTFOLIO_CASES.en.slice(0, 4).map((item) => item.id),
    ['agenticoscore', 'cantustudio', 'app-portfolio', 'studio-crm'],
  )
})

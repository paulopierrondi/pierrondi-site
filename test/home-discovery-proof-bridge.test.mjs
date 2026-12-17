import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const [
  publicNav,
  homeNav,
  home,
  copy,
  proofSection,
  hero,
  sitemap,
  nextConfig,
] = await Promise.all([
  readFile(new URL('components/public-navigation.ts', root), 'utf8'),
  readFile(new URL('components/home-v2/chrome/NavBar.tsx', root), 'utf8'),
  readFile(new URL('components/home-v2/HomeV2.tsx', root), 'utf8'),
  readFile(new URL('components/home-v2/copy.ts', root), 'utf8'),
  readFile(new URL('components/home-v2/sections/ProofSection.tsx', root), 'utf8'),
  readFile(new URL('components/home-v2/sections/HeroSection.tsx', root), 'utf8'),
  readFile(new URL('app/sitemap.ts', root), 'utf8'),
  readFile(new URL('next.config.ts', root), 'utf8'),
])

test('home executive navbar exposes Systems, Architecture, and Executive Card directly', () => {
  assert.match(publicNav, /key: 'portfolio', label: 'Sistemas', href: '\/portfolio', homeSection: 'projects'/)
  assert.match(publicNav, /key: 'portfolio', label: 'Systems', href: '\/en\/portfolio', homeSection: 'projects'/)
  assert.match(publicNav, /key: 'card', label: 'Dossiê', href: '\/paulo'/)
  assert.match(publicNav, /key: 'card', label: 'Executive Card', href: '\/en\/paulo'/)
  assert.match(homeNav, /PUBLIC_NAV_COPY/)
})

test('home proof bridge sits between hero and portfolio and reuses /feitos cases', () => {
  assert.match(home, /meta\.id === 'hero' \? <ProofSection lang=\{lang\} \/>/)
  assert.match(proofSection, /id="proof"/)
  assert.match(proofSection, /from '@\/app\/feitos\/feitos-proof-data'/)
  assert.match(proofSection, /deliveryCases\.slice\(0, 2\)/)
  assert.match(proofSection, /item\.result\[lang\]/)
  assert.match(copy, /cta: \{ label: 'Ver provas de execução', href: '\/feitos' \}/)
  assert.match(copy, /cta: \{ label: 'View execution proof', href: '\/en\/feitos' \}/)
  assert.match(copy, /EVIDENCE LEDGER \/ 2026/)
})

test('measurable-outcomes pill points at the home proof module', () => {
  assert.match(hero, /href="#proof"/)
  assert.match(hero, /Resultado mensurável/)
  assert.match(hero, /Measurable outcomes/)
})

test('hero primary CTA uses MagneticButton and leads directly to the executive engineering dossier', () => {
  assert.match(hero, /import MagneticButton from '@\/components\/ui\/MagneticButton'/)
  assert.match(copy, /ctaPrimary: \{ label: 'dossiê executivo', href: '\/paulo' \}/)
  assert.match(copy, /ctaSecondary: \{ label: 'sistemas em produção', href: '#projects' \}/)
  assert.match(copy, /ctaPrimary: \{ label: 'executive engineering card', href: '\/en\/paulo' \}/)
  assert.match(copy, /ctaSecondary: \{ label: 'systems in production', href: '#projects' \}/)
  assert.doesNotMatch(copy, /bring a manual workflow|trazer um fluxo manual|not loose hours|horas soltas/i)
})

test('this change does not publish /sprint or Product schema', () => {
  assert.doesNotMatch(sitemap, /path:\s*'\/sprint'/)
  assert.doesNotMatch(nextConfig, /source:\s*'\/sprint'/)
  assert.doesNotMatch(copy, /@type': 'Product'/)
  assert.doesNotMatch(proofSection, /@type': 'Product'/)
})

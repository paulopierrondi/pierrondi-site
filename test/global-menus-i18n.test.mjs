import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const siteNavSource = await readFile(
  new URL('../components/SiteNav.tsx', import.meta.url),
  'utf8',
)
const homeNavSource = await readFile(
  new URL('../components/home-v2/chrome/NavBar.tsx', import.meta.url),
  'utf8',
)
const publicNavSource = await readFile(
  new URL('../components/public-navigation.ts', import.meta.url),
  'utf8',
)
const siteFooterSource = await readFile(
  new URL('../components/SiteFooter.tsx', import.meta.url),
  'utf8',
)

test('global header menu exposes the 5 high-signal executive links in PT and EN', () => {
  const requiredSnippets = [
    "key: 'portfolio', label: 'Sistemas', href: '/portfolio', homeSection: 'projects'",
    "key: 'proof', label: 'Arquitetura', href: '/feitos'",
    "key: 'card', label: 'Dossiê', href: '/paulo'",
    "key: 'bio', label: 'Sobre', href: '/about', homeSection: 'about'",
    "key: 'contact', label: 'Contato', href: '/contato', homeSection: 'contact'",
    "key: 'portfolio', label: 'Systems', href: '/en/portfolio', homeSection: 'projects'",
    "key: 'proof', label: 'Architecture', href: '/en/feitos'",
    "key: 'card', label: 'Executive Card', href: '/en/paulo'",
    "key: 'bio', label: 'About', href: '/en/about', homeSection: 'about'",
    "key: 'contact', label: 'Contact', href: '/en/contato', homeSection: 'contact'",
    "aria: 'Main navigation'",
  ]

  for (const snippet of requiredSnippets) {
    assert.ok(publicNavSource.includes(snippet), `Expected canonical nav i18n snippet: ${snippet}`)
  }

  assert.match(siteNavSource, /PUBLIC_NAV_COPY/)
  assert.match(siteNavSource, /<PublicNavigation/)
  assert.match(homeNavSource, /PUBLIC_NAV_COPY/)
  assert.match(homeNavSource, /<PublicNavigation/)
  assert.match(homeNavSource, /activeHref/)
})

test('global footer menu uses route language, domain email, and keeps secondary routes discoverable', () => {
  const requiredSnippets = [
    'getCurrentLanguage(pathname)',
    "navHead: 'Navegação'",
    "navHead: 'Navigation'",
    "workHead: 'Atuação'",
    "workHead: 'Work'",
    "primaryCta: 'Email paulo@pierrondi.dev'",
    "secondaryCta: 'Executive Card (/card)'",
    "status: 'Open for good conversations'",
    "label: 'Privacy', href: '/privacy'",
    "label: 'Legal notice', href: '/terms'",
  ]

  for (const snippet of requiredSnippets) {
    assert.ok(siteFooterSource.includes(snippet), `Expected SiteFooter i18n snippet: ${snippet}`)
  }
})

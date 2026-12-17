import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const [home, hero, contact, siteSchema, sitemap] = await Promise.all([
  readFile(new URL('components/home-v2/HomeV2.tsx', root), 'utf8'),
  readFile(new URL('components/home-v2/sections/HeroSection.tsx', root), 'utf8'),
  readFile(new URL('components/home-v2/sections/ContactSection.tsx', root), 'utf8'),
  readFile(new URL('components/SiteJsonLd.tsx', root), 'utf8'),
  readFile(new URL('app/sitemap.ts', root), 'utf8'),
])

test('home opens with ScrollLogoReconstruction, keeps ProofSection, and removes EngageSection clutter', () => {
  assert.match(home, /import ScrollLogoReconstruction from '@\/components\/motion\/ScrollLogoReconstruction'/)
  assert.match(home, /<ScrollLogoReconstruction lang=\{lang\}/)
  assert.match(home, /meta\.id === 'hero' \? <ProofSection lang=\{lang\} \/>/)
  assert.doesNotMatch(home, /<EngageSection/)
  assert.match(contact, /data-home-answer-links/)
})

test('home does not invent a price, publish /sprint, or retitle the person', () => {
  assert.doesNotMatch(home, /R\$\s?\d|US\$\s?\d|\$\d|\/sprint|@type': 'Product'/)
  assert.doesNotMatch(sitemap, /path:\s*'\/sprint'/)
  assert.match(siteSchema, /jobTitle: 'Technical Account Executive'/)
  assert.doesNotMatch(siteSchema, /jobTitle: 'Fractional/)
  assert.match(hero, /from 'framer-motion'/)
  assert.match(hero, /FrontierEventHorizon/)
})

import assert from 'node:assert/strict'
import test from 'node:test'

import * as deixa from '../app/downloads/deixa/route.ts'
import * as iago from '../app/downloads/iago/route.ts'
import * as meetly from '../app/downloads/meetly/route.ts'
import { PORTFOLIO_CATALOG } from '../components/portfolio/portfolio-catalog.ts'

const DEIXA_RELEASE_URL =
  'https://github.com/paulopierrondi/deixa/releases/download/v0.3.0/Deixa-0.3.0-arm64.dmg'

const routes = { deixa, iago, meetly }

for (const [name, route] of Object.entries(routes)) {
  test(`/downloads/${name} GET redirects to the fixed, versioned Deixa release`, async () => {
    const response = route.GET()

    assert.equal(response.status, 307)
    assert.equal(response.headers.get('location'), DEIXA_RELEASE_URL)
    assert.equal(response.headers.get('cache-control'), 'private, no-store, max-age=0')
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer')
    assert.equal(await response.text(), '')
  })

  test(`/downloads/${name} HEAD keeps the same destination without a body`, async () => {
    const response = route.HEAD()

    assert.equal(response.status, 307)
    assert.equal(response.headers.get('location'), DEIXA_RELEASE_URL)
    assert.equal(await response.text(), '')
  })

  test(`/downloads/${name} is rendered per request`, () => {
    assert.equal(route.dynamic, 'force-dynamic')
  })
}

test('the release URL is a versioned HTTPS asset on the public release repository', () => {
  const url = new URL(DEIXA_RELEASE_URL)
  assert.equal(url.protocol, 'https:')
  assert.equal(url.hostname, 'github.com')
  assert.match(url.pathname, /^\/paulopierrondi\/deixa\/releases\/download\/v\d+\.\d+\.\d+\/Deixa-\d+\.\d+\.\d+-arm64\.dmg$/)
})

test('portfolio catalog exposes Homebrew Cask command and GitHub star link for Deixa', () => {
  const entry = PORTFOLIO_CATALOG.find((item) => item.id === 'deixa')
  assert.ok(entry)
  assert.equal(entry.href, '/downloads/deixa')
  assert.equal(entry.secondaryHref, 'https://github.com/paulopierrondi/deixa')
  assert.equal(entry.secondaryExternal, true)
  assert.equal(entry.installCommand, 'brew install --cask paulopierrondi/tap/deixa')
})

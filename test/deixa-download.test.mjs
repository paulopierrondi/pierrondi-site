import assert from 'node:assert/strict'
import test from 'node:test'

import * as deixa from '../app/downloads/deixa/route.ts'
import * as iago from '../app/downloads/iago/route.ts'
import * as meetly from '../app/downloads/meetly/route.ts'

const DEIXA_RELEASE_URL =
  'https://github.com/paulopierrondi/paulopierrondi.github.io/releases/download/deixa-v0.2.12/Deixa-0.2.12-arm64.dmg'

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
  assert.match(url.pathname, /^\/paulopierrondi\/paulopierrondi\.github\.io\/releases\/download\/deixa-v\d+\.\d+\.\d+\/Deixa-\d+\.\d+\.\d+-arm64\.dmg$/)
})

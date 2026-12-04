import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { feitos } from '../app/feitos/feitos-data.ts'
import { buildFeitoSchemas } from '../lib/seo/feito-schema.ts'

const pageSource = await readFile(
  new URL('../app/(pt)/feitos/[slug]/page.tsx', import.meta.url),
  'utf8',
)
const jsonLdSource = await readFile(
  new URL('../components/JsonLd.tsx', import.meta.url),
  'utf8',
)

const expectedModifiedDates = new Map([
  ['sada-servicenow', '2026-06-30T11:32:59-03:00'],
  ['agentes-governados', '2026-06-30T11:32:59-03:00'],
  ['llm-inferencia', '2026-06-30T11:32:59-03:00'],
  ['plataformas-automacao-ia', '2026-06-30T11:32:59-03:00'],
])

test('Feitos structured data exposes verified modification dates only', () => {
  for (const [slug, dateModified] of expectedModifiedDates) {
    const feito = feitos.find((item) => item.slug === slug)
    assert.ok(feito, `Missing Feito data for ${slug}`)
    assert.equal(feito.dateModified, dateModified)

    const { workSchema } = buildFeitoSchemas(feito, 'https://www.pierrondi.dev')
    const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(workSchema)}</script>`
    const serializedSchema = jsonLdScript.match(/>(.+)<\/script>/)?.[1]

    assert.ok(serializedSchema, `Missing JSON-LD markup for ${slug}`)
    const renderedSchema = JSON.parse(serializedSchema)
    assert.equal(renderedSchema.dateModified, dateModified)
    assert.equal('datePublished' in renderedSchema, false)
  }

  assert.match(pageSource, /JsonLd data=\{\[workSchema, breadcrumbSchema\]\}/)
  assert.match(pageSource, /buildFeitoSchemas\(feito, SITE_URL\)/)
  assert.match(jsonLdSource, /JSON\.stringify\(data\)/)
})

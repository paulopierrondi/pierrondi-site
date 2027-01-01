import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  RENDERED_TITLE_MAX,
  RENDERED_TITLE_MIN,
  TITLE_BRAND_SUFFIX,
} from '../lib/seo/document-title.ts'
import { META_DESCRIPTION_MAX, META_DESCRIPTION_MIN } from '../lib/seo/meta-description.ts'

const PAGE = 'app/(pt)/answers/fractional-vs-consultoria-vs-agencia/page.tsx'
const TITLE = 'Fractional, consultoria ou agência de IA?'
const DESCRIPTION =
  'Compare Fractional AI Automation Officer, consultoria, agência e contratação interna: quem opera após o go-live, como medir resultados e quais riscos.'
const SOCIAL_TITLE = 'Fractional, consultoria ou agência de IA? | pierrondi.dev'
const CANONICAL = '/answers/fractional-vs-consultoria-vs-agencia'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

test('PT fractional comparison metadata names the AI automation choice and stays in SERP budgets', async () => {
  const page = await read(PAGE)
  const rendered = `${TITLE}${TITLE_BRAND_SUFFIX}`

  assert.match(page, /^ {2}title: 'Fractional, consultoria ou agência de IA\?',$/m)
  assert.equal(page.includes(`title: '${TITLE}'`), true)
  assert.ok(
    rendered.length >= RENDERED_TITLE_MIN && rendered.length <= RENDERED_TITLE_MAX,
    `rendered title is ${rendered.length}: ${rendered}`,
  )
  assert.ok(
    DESCRIPTION.length >= META_DESCRIPTION_MIN && DESCRIPTION.length <= META_DESCRIPTION_MAX,
    `description is ${DESCRIPTION.length}`,
  )
  assert.match(
    page,
    /description:\s*\n\s*'Compare Fractional AI Automation Officer, consultoria, agência e contratação interna: quem opera após o go-live, como medir resultados e quais riscos\.'/,
  )
  assert.match(
    page,
    /openGraph:\s*\{[\s\S]*?title:\s*'Fractional, consultoria ou agência de IA\? \| pierrondi\.dev'[\s\S]*?description:\s*\n\s*'Compare Fractional AI Automation Officer, consultoria, agência e contratação interna: quem opera após o go-live, como medir resultados e quais riscos\.'/,
  )
  assert.match(
    page,
    /twitter:\s*\{[\s\S]*?title:\s*'Fractional, consultoria ou agência de IA\? \| pierrondi\.dev'[\s\S]*?description:\s*\n\s*'Compare Fractional AI Automation Officer, consultoria, agência e contratação interna: quem opera após o go-live, como medir resultados e quais riscos\.'/,
  )
  assert.equal(page.includes(`title: '${SOCIAL_TITLE}'`), true)
  assert.equal((page.match(new RegExp(DESCRIPTION.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) ?? []).length, 3)
  assert.match(page, /canonical: path/)
  assert.match(page, new RegExp(`const path = '${CANONICAL.replaceAll('/', '\\/')}'`))
  assert.doesNotMatch(page, /href: '\/sprint'/)
})

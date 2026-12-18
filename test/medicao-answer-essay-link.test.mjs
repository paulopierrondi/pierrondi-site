import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { getPostBySlug } from '../app/blog/posts.ts'
import sitemap from '../app/sitemap.ts'

const ANSWER_PATH = '/answers/como-medir-resultado-de-ia-operacional'
const ESSAY_PATH = '/blog/medir-valor-ia-operacional'
const ANSWER_TITLE = 'Como medir resultado de IA operacional?'

const answerSource = await readFile(
  new URL('../app/(pt)/answers/como-medir-resultado-de-ia-operacional/page.tsx', import.meta.url),
  'utf8',
)

test('measurement answer links back to the medir valor essay', () => {
  assert.match(answerSource, /href: '\/blog\/medir-valor-ia-operacional'/)
  assert.match(answerSource, /label: 'Como medir valor em IA operacional'/)
  assert.match(
    answerSource,
    /Valor aparece em resolução, tempo, qualidade, risco reduzido e capacidade de escala\./,
  )
  assert.match(answerSource, /href: '\/engajamento'/)
  assert.match(answerSource, /href: '\/answers\/o-que-e-fractional-ai-automation-officer'/)
  assert.match(answerSource, /href: '\/feitos'/)
  assert.match(answerSource, /href: '\/contato'/)
  assert.equal((answerSource.match(/href: '/g) ?? []).length, 5)

  const post = getPostBySlug('medir-valor-ia-operacional')
  assert.ok(post)
  assert.equal(post.slug, 'medir-valor-ia-operacional')

  const urls = sitemap().map((entry) => new URL(entry.url).pathname)
  assert.ok(urls.includes(ANSWER_PATH))
  assert.ok(urls.includes(ESSAY_PATH))
})

test('measurement answer keeps its title, question and self-canonical', () => {
  assert.match(answerSource, new RegExp(`title: '${ANSWER_TITLE.replace('?', '\\?')}'`))
  assert.match(answerSource, /question="Como medir resultado de IA operacional\?"/)
  assert.match(answerSource, new RegExp(`const path = '${ANSWER_PATH}'`))
  assert.match(answerSource, /canonical: path/)
  assert.doesNotMatch(answerSource, /href: '\/sprint'/)
})

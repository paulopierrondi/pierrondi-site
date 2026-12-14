import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

import { APPS } from '../app/apps/[slug]/_apps.ts'
import { posts } from '../app/blog/posts.ts'
import { feitos } from '../app/feitos/feitos-data.ts'
import { buildBlogHubSchema } from '../lib/seo/blog-hub.ts'
import {
  RENDERED_TITLE_MAX,
  RENDERED_TITLE_MIN,
  TITLE_BRAND_SUFFIX,
  appDocumentTitle,
} from '../lib/seo/document-title.ts'

const root = new URL('..', import.meta.url)
const read = (file) => readFile(new URL(file, root), 'utf8')

const BLOG_TITLE = 'IA enterprise, ServiceNow e AgentOps'
const BLOG_DESCRIPTION =
  'Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. Treinamento sob medida fica na página de treinamentos.'

const LISTED_POSTS = [
  ['automacao-com-n8n-brasil', 'Automação com n8n no Brasil: arquitetura, custos e segurança em 2026', '2026-07-18'],
  ['ia-enterprise-modelo-operacional', 'IA enterprise começa pelo modelo operacional', '2026-06-15'],
  ['governanca-agentes-human-gates', 'Human gates são arquitetura, não burocracia', '2026-06-14'],
  ['agentops-registry-handoffs-evidencia', 'AgentOps precisa de registry, handoff e evidência', '2026-06-13'],
  ['servicenow-como-plataforma-de-orquestracao', 'ServiceNow como camada de orquestração de IA', '2026-06-12'],
  ['execucao-governada-adoption-velocity', 'Adoption velocity é a métrica executiva de IA', '2026-06-11'],
  ['medir-valor-ia-operacional', 'Como medir valor em IA operacional', '2026-06-10'],
]

function rendered(title) {
  return `${title}${TITLE_BRAND_SUFFIX}`
}

function literalTitle(source) {
  const start = source.search(/export const metadata/)
  if (start < 0) return null
  const block = source.slice(start)
  const absolute = block.match(/\btitle:\s*\{\s*absolute:\s*'([^']+)'/)
  if (absolute) return { title: absolute[1], absolute: true }
  const match = block.match(/\btitle:\s*'([^']+)'/)
  return match ? { title: match[1], absolute: false } : null
}

async function walkPages(dir) {
  const base = typeof dir === 'string' ? dir : fileURLToPath(dir)
  const entries = await readdir(base, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const path = join(base, entry.name)
    if (entry.isDirectory()) files.push(...(await walkPages(path)))
    else if (entry.name === 'page.tsx') files.push(path)
  }
  return files
}

test('PT blog JSON-LD is a Blog whose ItemList matches the listed posts', () => {
  assert.equal(posts.length, 7)
  assert.deepEqual(
    posts.map((post) => [post.slug, post.title, post.date]),
    LISTED_POSTS,
  )

  const schema = buildBlogHubSchema({
    name: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    posts,
  })
  const serialized = JSON.stringify(schema)
  const parsed = JSON.parse(serialized)

  assert.equal(parsed['@type'], 'Blog')
  assert.equal(parsed['@context'], 'https://schema.org')
  assert.equal(parsed.url, 'https://www.pierrondi.dev/blog')
  assert.equal(parsed.name, BLOG_TITLE)
  assert.equal(parsed.description, BLOG_DESCRIPTION)
  assert.equal(parsed.inLanguage, 'pt-BR')
  assert.deepEqual(parsed.author, { '@id': 'https://www.pierrondi.dev/#person' })
  assert.deepEqual(parsed.publisher, { '@id': 'https://www.pierrondi.dev/#organization' })
  assert.deepEqual(parsed.isPartOf, { '@id': 'https://www.pierrondi.dev/#website' })
  assert.equal(parsed.mainEntity['@type'], 'ItemList')
  assert.equal(parsed.mainEntity.numberOfItems, posts.length)
  assert.equal(parsed.blogPost.length, posts.length)
  assert.deepEqual(
    parsed.mainEntity.itemListElement.map((entry) => ({
      position: entry.position,
      type: entry.item['@type'],
      url: entry.item.url,
      headline: entry.item.headline,
      datePublished: entry.item.datePublished,
    })),
    posts.map((post, index) => ({
      position: index + 1,
      type: 'BlogPosting',
      url: `https://www.pierrondi.dev/blog/${post.slug}`,
      headline: post.title,
      datePublished: post.date,
    })),
  )
  assert.equal(serialized.includes('/sprint'), false)
})

test('PT blog document title is unique inside the brand-suffix budget', async () => {
  const page = await read('app/(pt)/blog/page.tsx')
  const parsed = literalTitle(page)
  assert.equal(parsed?.title, BLOG_TITLE)
  assert.equal(parsed.absolute, false)

  const full = rendered(BLOG_TITLE)
  const length = [...full].length
  assert.ok(length >= RENDERED_TITLE_MIN && length <= RENDERED_TITLE_MAX, `${length}: ${full}`)
  assert.equal(page.includes(`title: '${BLOG_TITLE}'`), true)
  assert.equal((page.match(new RegExp(BLOG_DESCRIPTION.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) ?? []).length, 4)

  const seen = []
  const files = await walkPages(new URL('../app', import.meta.url))
  for (const file of files) {
    const source = await readFile(file, 'utf8')
    const title = literalTitle(source)
    if (!title) continue
    const id = file.slice(file.indexOf('/app/') + 1)
    const renderedTitle = title.absolute || id.endsWith('app/(pt)/page.tsx') ? title.title : rendered(title.title)
    if (renderedTitle === full) seen.push(id)
  }
  assert.deepEqual(seen, ['app/(pt)/blog/page.tsx'])

  for (const post of posts) {
    assert.notEqual(rendered(post.seoTitle ?? post.title), full)
  }
  for (const feito of feitos) {
    const title = feito.slug === 'agentes-governados' ? 'Agentes governados: dados e contexto' : feito.title
    assert.notEqual(rendered(title), full)
  }
  for (const app of Object.values(APPS)) {
    assert.notEqual(rendered(appDocumentTitle(app.name)), full)
  }
})

test('PT blog hub links the ServiceNow essay and the training page, and EN stays without this schema', async () => {
  const page = await read('app/(pt)/blog/page.tsx')
  const en = await read('app/(en)/en/blog/page.tsx')

  assert.match(page, /buildBlogHubSchema\(\{[\s\S]*posts,[\s\S]*\}\)/)
  assert.match(page, /canonical: '\/blog'/)
  assert.match(page, /'pt-BR': '\/blog'/)
  assert.match(page, /'en-US': '\/en\/blog'/)
  assert.match(page, /'x-default': '\/blog'/)
  assert.match(page, /href="\/blog\/servicenow-como-plataforma-de-orquestracao"/)
  assert.match(page, /ServiceNow como camada de orquestração de IA/)
  assert.match(page, /href="\/treinamentos">treinamentos</)
  assert.doesNotMatch(page, /\/sprint/)

  assert.doesNotMatch(en, /buildBlogHubSchema/)
  assert.match(en, /canonical: '\/en\/blog'/)
  assert.match(en, /'pt-BR': '\/blog'/)
})

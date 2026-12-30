import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { getPostBySlug } from '../app/blog/posts.ts'
import sitemap from '../app/sitemap.ts'
import { SITE_URL } from '../lib/site.ts'

const ANSWER_HREF = '/answers/o-que-e-agentops'
const ANSWER_TITLE = 'O que é AgentOps (operações agênticas)?'

const clusterPosts = [
  {
    slug: 'agentops-registry-handoffs-evidencia',
    href: '/blog/agentops-registry-handoffs-evidencia',
    title: 'AgentOps precisa de registry, handoff e evidência',
  },
  {
    slug: 'governanca-agentes-human-gates',
    href: '/blog/governanca-agentes-human-gates',
    title: 'Human gates são arquitetura, não burocracia',
  },
]

test('AgentOps answer lists both PT posts in internalLinks and keeps its title', async () => {
  const source = await readFile(
    new URL('../app/(pt)/answers/o-que-e-agentops/page.tsx', import.meta.url),
    'utf8',
  )
  const links = source.slice(source.indexOf('internalLinks={['), source.indexOf('datePublished'))

  assert.equal(source.slice(0, source.indexOf('internalLinks')).includes(ANSWER_TITLE), true)
  assert.match(source, /title: 'O que é AgentOps \(operações agênticas\)\?'/)
  assert.equal(
    (source.match(/title: 'O que é AgentOps \(operações agênticas\)\?'/g) ?? []).length,
    3,
  )

  for (const post of clusterPosts) {
    assert.match(links, new RegExp(`href: '${post.href.replaceAll('/', '\\/')}'`))
    assert.match(links, new RegExp(post.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  }
})

test('both PT AgentOps posts link the answer and stay in posts.ts and the sitemap', () => {
  const urls = new Set(sitemap().map((entry) => entry.url))

  assert.ok(urls.has(`${SITE_URL}${ANSWER_HREF}`))

  for (const post of clusterPosts) {
    const entry = getPostBySlug(post.slug)
    assert.ok(entry, `${post.slug} missing from posts.ts`)
    assert.equal(entry.title, post.title)
    assert.equal(
      (entry.content.match(/<a href="\/answers\/o-que-e-agentops">/g) ?? []).length,
      1,
      `${post.slug} must render one link to the AgentOps answer`,
    )
    assert.ok(urls.has(`${SITE_URL}/blog/${post.slug}`), `${post.slug} missing from sitemap output`)
  }
})

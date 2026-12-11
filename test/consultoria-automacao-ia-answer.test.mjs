import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')

const PATH = '/answers/consultoria-de-automacao-com-ia'
const TITLE = 'Consultoria de automação com IA para empresas'

const [page, sitemap, llms, llmsFull, geo, answersJson, aiSearch, engajamento, atuacao, brief] =
  await Promise.all([
    read('app/(pt)/answers/consultoria-de-automacao-com-ia/page.tsx'),
    read('app/sitemap.ts'),
    read('public/llms.txt'),
    read('public/llms-full.txt'),
    read('public/geo.md'),
    read('public/answers.json'),
    read('app/(en)/ai-search/page.tsx'),
    read('app/engajamento/engajamento-copy.ts'),
    read('app/atuacao/AtuacaoContent.tsx'),
    read('app/answers/_components/AnswerBrief.tsx'),
  ])

function words(text) {
  return text.split(/\s+/).filter(Boolean)
}

function prose(source) {
  const direct = source.match(/directAnswer="([^"]+)"/)?.[1]
  assert.ok(direct, 'direct answer missing')
  const sectionBlock = source.slice(source.indexOf('sections={['), source.indexOf('faq={['))
  const paragraphs = [...sectionBlock.matchAll(/'([^']+)'/g)]
    .map((match) => match[1])
    .filter((value) => !value.startsWith('heading') && sectionBlock.includes(`'${value}'`))
    .filter((value) => !sectionBlock.includes(`heading: '${value}'`))
  const faqBlock = source.slice(source.indexOf('faq={['), source.indexOf('internalLinks'))
  const faqBits = [...faqBlock.matchAll(/'([^']+)'/g)].map((match) => match[1])
  return { direct, paragraphs, faqBits }
}

test('consultoria brief leads with the query, canonical, and index/follow', () => {
  assert.match(page, /AnswerBrief/)
  assert.match(page, new RegExp(`const path = '${PATH}'`))
  assert.match(page, /canonical: path/)
  assert.match(page, /robots: \{ index: true, follow: true \}/)
  assert.doesNotMatch(page, /languages:/)
  const absolute = 'Consultoria de automação com IA para empresas | Pierrondi'
  assert.match(page, /absolute: 'Consultoria de automação com IA para empresas \| Pierrondi'/)
  assert.equal([...absolute].length, 57)
  assert.ok(absolute.startsWith(TITLE))
  assert.match(page, new RegExp(`question="${TITLE}"`))

  const description = page.match(/description:\n\s*'([^']+)'/)[1]
  assert.ok(description.length >= 120 && description.length <= 160, `description ${description.length}`)
  assert.match(description, /consultoria de automação com IA para empresas/i)
})

test('the first 80 words answer who, what, and how, and the page links to engajamento', () => {
  const { direct } = prose(page)
  const opening = words(direct)
  assert.ok(opening.length <= 80, `direct answer is ${opening.length} words`)
  assert.match(direct, /consultoria de automação com IA para empresas/i)
  assert.match(direct, /fatia operacional/)
  assert.match(direct, /escrito antes/)
  assert.match(direct, /mid-market/)
  assert.match(direct, /times de operação/)
  assert.match(direct, /critério de aceite/)
  assert.match(direct, /baseline, sistema, métrica e handoff/)
  assert.match(direct, /gates humanos/)
  assert.match(direct, /página de engajamento/)
  assert.match(page, /href: '\/engajamento'/)
  assert.match(page, /showDirectAnswerCard=\{false\}/)
  assert.match(brief, /showDirectAnswerCard \?/)
})

test('body stays in range and covers payoff, first slice, inheritance, and FAQ', () => {
  const { direct, paragraphs, faqBits } = prose(page)
  const count = words([direct, ...paragraphs, ...faqBits].join(' ')).length
  assert.ok(count >= 600 && count <= 1200, `visible prose is ${count} words`)
  assert.match(page, /Quando a automação com IA compensa/)
  assert.match(page, /Quando o trabalho deve esperar/)
  assert.match(page, /Como é a primeira fatia/)
  assert.match(page, /O que o time herda/)
  assert.match(page, /O que comparar ao contratar/)
  assert.match(page, /Escopo:/)
  assert.match(page, /Dono e handoff:/)
  assert.match(page, /Governança:/)
  assert.match(page, /consultor de automação com IA/)
  assert.match(page, /automação com IA para empresas/)
  assert.equal((page.match(/question: '/g) ?? []).length, 5)
  assert.match(brief, /'@type': 'FAQPage'/)
  assert.match(page, /registry/)
  assert.match(page, /runbook/)
  assert.match(page, /trilha de evidência/)
  assert.match(page, /dateModified="2026-12-07"/)
})

test('the brief is on the sitemap, answers hub, and llms files', () => {
  assert.match(sitemap, new RegExp(`path: '${PATH}'`))
  assert.match(llms, new RegExp(`https://www\\.pierrondi\\.dev${PATH}`))
  assert.match(llms, /compare escopo, aceite, dono\/handoff e governança/)
  assert.match(llmsFull, new RegExp(`https://www\\.pierrondi\\.dev${PATH}`))
  assert.match(llmsFull, /Comparar ao contratar: escopo, aceite, dono\/handoff e governança/)
  assert.match(geo, new RegExp(`https://www\\.pierrondi\\.dev${PATH}`))
  const docs = JSON.parse(answersJson).answerDocs
  assert.ok(docs.some((doc) => doc.id === 'consultoria-de-automacao-com-ia' && doc.url.endsWith(PATH)))
  assert.match(aiSearch, new RegExp(`url: '${PATH}'`))
  assert.match(aiSearch, new RegExp(`title: '${TITLE}'`))
})

test('engajamento, atuacao, preco fixo and the answers hub link in with the query', async () => {
  assert.match(engajamento, new RegExp(`consultancy: '${PATH}'`))
  assert.match(engajamento, /consultancy: 'Consultoria de automação com IA para empresas'/)
  assert.match(atuacao, new RegExp(`consultancyHref: '${PATH}'`))
  assert.match(atuacao, /consultancyLabel: 'Consultoria de automação com IA para empresas'/)
  const preco = await read('app/(pt)/answers/automacao-com-ia-preco-fixo/page.tsx')
  assert.match(preco, new RegExp(`\\[consultoria de automação com IA para empresas\\]\\(${PATH}\\)`))
  assert.match(preco, new RegExp(`href: '${PATH}'`))
  assert.match(preco, /label: 'Consultoria de automação com IA para empresas'/)
  assert.match(
    aiSearch,
    /<a href="\/answers\/consultoria-de-automacao-com-ia">consultoria de automação com IA para empresas<\/a>/,
  )
  const [ptAtuacao, enAtuacao] = await Promise.all([
    read('app/(pt)/atuacao/page.tsx'),
    read('app/(en)/en/atuacao/page.tsx'),
  ])
  assert.doesNotMatch(ptAtuacao, /consultoria-de-automacao-com-ia/)
  assert.doesNotMatch(enAtuacao, /consultoria-de-automacao-com-ia/)
  assert.match(ptAtuacao, /title: '/)
})

test('internal links resolve and /sprint stays unpublished', async () => {
  const hrefs = [...page.matchAll(/href: '(\/[^']+)'/g)].map((match) => match[1])
  for (const href of [
    '/engajamento',
    '/atuacao',
    '/contato',
    '/feitos',
    '/answers/automacao-com-ia-preco-fixo',
    '/answers/fractional-vs-consultoria-vs-agencia',
    '/feitos/plataformas-automacao-ia',
    '/blog/automacao-com-n8n-brasil',
    '/ai-search',
  ]) {
    assert.ok(hrefs.includes(href), `missing related link ${href}`)
  }
  const routes = {
    '/engajamento': 'app/(pt)/engajamento/page.tsx',
    '/atuacao': 'app/(pt)/atuacao/page.tsx',
    '/contato': 'app/(pt)/contato/page.tsx',
    '/feitos': 'app/(pt)/feitos/page.tsx',
    '/ai-search': 'app/(en)/ai-search/page.tsx',
    '/feitos/plataformas-automacao-ia': 'app/(pt)/feitos/[slug]/page.tsx',
    '/blog/automacao-com-n8n-brasil': 'app/(pt)/blog/[slug]/page.tsx',
  }
  for (const href of hrefs) {
    const file = routes[href] ?? `app/(pt)${href}/page.tsx`
    await access(new URL(`../${file}`, import.meta.url))
  }
  const [posts, feitosData] = await Promise.all([
    read('app/blog/posts.ts'),
    read('app/feitos/feitos-data.ts'),
  ])
  assert.match(posts, /slug: 'automacao-com-n8n-brasil'/)
  assert.match(feitosData, /slug: 'plataformas-automacao-ia'/)

  for (const missing of [
    'app/sprint/page.tsx',
    'app/(pt)/sprint/page.tsx',
    'app/(en)/en/sprint/page.tsx',
  ]) {
    await assert.rejects(access(new URL(`../${missing}`, import.meta.url)))
  }

  assert.doesNotMatch(sitemap, /path:\s*'\/sprint'/)
  assert.doesNotMatch(page, /\/sprint/)
  assert.doesNotMatch(page, /R\$\s?\d|US\$\s?\d|\$\d/)
  assert.doesNotMatch(page, /'@type': 'Product'|@type': 'Offer'/)
  assert.doesNotMatch(atuacao, /\/sprint/)
})

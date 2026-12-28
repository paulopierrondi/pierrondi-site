import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8')
const { TREINAMENTOS_COPY } = await import('../app/treinamentos/treinamentos-content.ts')
const { buildTrainingSchema } = await import('../app/treinamentos/training-schema.ts')

const languages = ['pt', 'en']

test('training copy keeps PT and EN structurally at parity', () => {
  const [pt, en] = languages.map((lang) => TREINAMENTOS_COPY[lang])

  assert.equal(pt.tracks.items.length, en.tracks.items.length)
  assert.equal(pt.formats.items.length, en.formats.items.length)
  assert.equal(pt.method.items.length, en.method.items.length)
  assert.equal(pt.header.chips.length, en.header.chips.length)
  assert.equal(pt.faq.items.length, en.faq.items.length)

  for (const [index, track] of pt.tracks.items.entries()) {
    const counterpart = en.tracks.items[index]
    assert.equal(track.id, counterpart.id)
    assert.equal(track.no, counterpart.no)
    assert.equal(track.modules.length, counterpart.modules.length)
  }

  for (const [index, format] of pt.formats.items.entries()) {
    assert.equal(format.id, en.formats.items[index].id)
  }
})

test('training covers the four announced domains', () => {
  const trackIds = TREINAMENTOS_COPY.pt.tracks.items.map((track) => track.id)
  assert.deepEqual(trackIds, ['ia-llm', 'vibe-coding', 'servicenow', 'agentops'])
})

test('training pages publish canonical, hreflang and a complete Open Graph image', async () => {
  const [ptPage, enPage] = await Promise.all([
    read('app/(pt)/treinamentos/page.tsx'),
    read('app/(en)/en/treinamentos/page.tsx'),
  ])

  assert.match(ptPage, /canonical:\s*'\/treinamentos'/)
  assert.match(enPage, /canonical:\s*'\/en\/treinamentos'/)

  for (const source of [ptPage, enPage]) {
    assert.match(source, /'pt-BR':\s*'\/treinamentos'/)
    assert.match(source, /'en-US':\s*'\/en\/treinamentos'/)
    assert.match(source, /'x-default':\s*'\/treinamentos'/)
    assert.match(source, /openGraph:\s*\{[\s\S]*?images:\s*\[\{\s*url:\s*'\/og'/)
    assert.match(source, /width:\s*1200/)
    assert.match(source, /height:\s*630/)
    assert.match(source, /alt:\s*'[^']+'/)
  }
})

test('training is reachable from the global footer and sitemap', async () => {
  const [footer, sitemap] = await Promise.all([
    read('components/SiteFooter.tsx'),
    read('app/sitemap.ts'),
  ])

  assert.ok(footer.includes("{ label: 'Treinamentos', href: '/treinamentos' }"))
  assert.ok(footer.includes("{ label: 'Training', href: '/en/treinamentos' }"))
  assert.match(sitemap, /path:\s*'\/treinamentos'/)
  assert.match(sitemap, /path:\s*'\/en\/treinamentos'/)
})

test('training is published on every machine-readable GEO surface', async () => {
  const [llms, llmsFull, geo, answersRaw, atuacao] = await Promise.all([
    read('public/llms.txt'),
    read('public/llms-full.txt'),
    read('public/geo.md'),
    read('public/answers.json'),
    read('app/atuacao/AtuacaoContent.tsx'),
  ])
  const answers = JSON.parse(answersRaw)

  for (const [name, body] of [['llms.txt', llms], ['llms-full.txt', llmsFull], ['geo.md', geo]]) {
    assert.match(body, /https:\/\/www\.pierrondi\.dev\/treinamentos/, `${name} must advertise the training page`)
  }

  const trainingDocs = answers.answerDocs.filter((doc) => doc.url.includes('/treinamentos'))
  assert.equal(trainingDocs.length, 2, 'answers.json must expose the PT and EN training briefs')
  assert.deepEqual(trainingDocs.map((doc) => doc.locale).sort(), ['en', 'pt-BR'])

  // A contextual in-content link from the closest topic page is a stronger
  // relevance signal than the nav/footer boilerplate that every page carries.
  assert.match(atuacao, /trainingHref: '\/treinamentos'/)
  assert.match(atuacao, /trainingHref: '\/en\/treinamentos'/)
})

test('training titles carry the query terms instead of a bare label', async () => {
  const [ptPage, enPage] = await Promise.all([
    read('app/(pt)/treinamentos/page.tsx'),
    read('app/(en)/en/treinamentos/page.tsx'),
  ])

  assert.match(ptPage, /title: 'Treinamento ServiceNow sob medida e CSDM'/)
  assert.match(enPage, /title: 'Training in AI, Vibe Coding and ServiceNow'/)

  // Rendered as `%s | pierrondi.dev`; keep the full title inside the SERP budget.
  for (const title of ['Treinamento ServiceNow sob medida e CSDM', 'Training in AI, Vibe Coding and ServiceNow']) {
    assert.ok(`${title} | pierrondi.dev`.length <= 62, `title too long: ${title}`)
  }

  for (const source of [ptPage, enPage]) {
    const description = source.match(/description:\s*\n?\s*'([^']+)'/)[1]
    assert.ok(description.length >= 120 && description.length <= 160, `description length off: ${description.length}`)
  }
})

test('PT training metadata targets ServiceNow sob medida and CSDM', async () => {
  const ptPage = await read('app/(pt)/treinamentos/page.tsx')
  const description =
    'Treinamento ServiceNow sob medida, hands-on: CSDM, CMDB e Service Graph para Now Assist e AI Agents, com exercícios no problema real do seu time.'

  assert.match(ptPage, /title: 'Treinamento ServiceNow sob medida e CSDM'/)
  assert.match(ptPage, /description:\s*\n?\s*'Treinamento ServiceNow sob medida, hands-on:/)
  assert.ok(ptPage.includes('sob medida'))
  assert.match(ptPage, /openGraph:\s*\{[\s\S]*?title:\s*'Treinamento ServiceNow sob medida e CSDM \| pierrondi\.dev'/)
  assert.match(
    ptPage,
    /twitter:\s*\{[\s\S]*?card:\s*'summary_large_image'[\s\S]*?title:\s*'Treinamento ServiceNow sob medida e CSDM \| pierrondi\.dev'[\s\S]*?description:\s*\n?\s*'Treinamento ServiceNow sob medida, hands-on: CSDM, CMDB e Service Graph para Now Assist e AI Agents, com exercícios no problema real do seu time\.'/,
  )
  assert.ok(ptPage.includes(description))
  assert.doesNotMatch(ptPage, /\/sprint/)
})

test('the language switcher maps both training routes explicitly', async () => {
  const siteLanguage = await read('lib/i18n/site-language.ts')
  const { resolveLocalizedPath } = await import('../lib/i18n/site-language.ts')

  assert.match(siteLanguage, /'\/treinamentos':\s*\{\s*pt:\s*'\/treinamentos',\s*en:\s*'\/en\/treinamentos'\s*\}/)
  assert.equal(resolveLocalizedPath('/treinamentos', 'en'), '/en/treinamentos')
  assert.equal(resolveLocalizedPath('/en/treinamentos', 'pt'), '/treinamentos')
})

test('course schema stays honest: no invented price and no dangling references', () => {
  for (const lang of languages) {
    const schema = buildTrainingSchema(lang)
    const serialized = JSON.stringify(schema)
    const courses = schema['@graph'].filter((node) => node['@type'] === 'Course')
    const faq = schema['@graph'].find((node) => node['@type'] === 'FAQPage')

    assert.equal(courses.length, TREINAMENTOS_COPY[lang].tracks.items.length)
    assert.equal(schema['@graph'].length, courses.length + 1)
    assert.doesNotMatch(serialized, /"offers"/)
    assert.doesNotMatch(serialized, /"price"/)
    assert.doesNotMatch(serialized, /#collection/)
    assert.equal(faq.mainEntity.length, TREINAMENTOS_COPY[lang].faq.items.length)

    for (const course of courses) {
      assert.equal(course['@type'], 'Course')
      assert.ok(course.name)
      assert.ok(course.teaches.length > 0)
      assert.match(course.provider['@id'], /#organization$/)
      assert.equal(course.instructor, undefined)
    }

    for (const [index, question] of faq.mainEntity.entries()) {
      const source = TREINAMENTOS_COPY[lang].faq.items[index]
      assert.equal(question.name, source.question)
      assert.equal(question.acceptedAnswer['@type'], 'Answer')
      assert.equal(question.acceptedAnswer.text, source.answer)
    }
  }
})

test('public training copy never leaks private commercial claims', () => {
  const forbidden = [
    /R\$\s?\d/,
    /US\$\s?\d/,
    /\$\d/,
    /£\d/,
    /\bMRR\b/,
    /SentinelSOAR|DataFlow Nexus|AccessHub|ClinicPro|AutoCRM|FinFlow/i,
    /Bradesco/i,
    /partner|parceir/i,
  ]

  const serialized = JSON.stringify(TREINAMENTOS_COPY)
  for (const pattern of forbidden) {
    assert.doesNotMatch(serialized, pattern, `Training copy must not contain ${pattern}`)
  }
})

test('training copy mirrors the home measurable-outcomes claim', () => {
  assert.match(TREINAMENTOS_COPY.pt.header.lead, /CSDM, CMDB e Service Graph/)
  assert.match(TREINAMENTOS_COPY.pt.header.lead, /sob medida/)
  assert.match(TREINAMENTOS_COPY.pt.header.lead, /automações mensuráveis com evidência auditável/)
  assert.match(TREINAMENTOS_COPY.en.header.lead, /CSDM, CMDB and Service Graph/)
  assert.match(TREINAMENTOS_COPY.en.header.lead, /team-specific/)
  assert.match(TREINAMENTOS_COPY.en.header.lead, /measurable outcomes and automations with auditable evidence/)
  assert.doesNotMatch(JSON.stringify(TREINAMENTOS_COPY), /horas soltas|not loose hours/i)
  assert.match(TREINAMENTOS_COPY.pt.final.p, /resultado mensurável/)
  assert.match(TREINAMENTOS_COPY.en.final.p, /measurable outcome/)
})

test('the ServiceNow FAQ is rendered from the same copy the schema cites', async () => {
  const content = await read('app/treinamentos/TreinamentosContent.tsx')
  assert.match(content, /id="treinamentos-faq"/)
  assert.match(content, /copy\.faq\.items\.map/)
  assert.doesNotMatch(JSON.stringify(TREINAMENTOS_COPY.pt.faq), /\/sprint/)
  assert.doesNotMatch(JSON.stringify(TREINAMENTOS_COPY.en.faq), /\/sprint/)
})

test('the ServiceNow track carries the independence disclaimer in both languages', () => {
  assert.match(TREINAMENTOS_COPY.pt.disclaimer, /não representa a ServiceNow/i)
  assert.match(TREINAMENTOS_COPY.pt.disclaimer, /substitui treinamento ou certificação oficial/i)
  assert.match(TREINAMENTOS_COPY.en.disclaimer, /does not represent ServiceNow/i)
  assert.match(TREINAMENTOS_COPY.en.disclaimer, /does not replace official vendor training/i)
})

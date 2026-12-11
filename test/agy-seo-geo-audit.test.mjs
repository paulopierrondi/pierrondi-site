import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const src = await readFile(new URL('../scripts/agy-seo-geo-audit.mjs', import.meta.url), 'utf8')
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const workflow = JSON.parse(
  await readFile(new URL('../ops/n8n/workflows/pierrondi-site-agy-seo-geo-daily.json', import.meta.url), 'utf8'),
)

test('AGY SEO audit stays on subscription and never enables API-key mode', () => {
  assert.match(src, /modelProvider === 'gemini'/)
  assert.match(src, /delete env\.GEMINI_API_KEY/)
  assert.match(src, /delete env\.GOOGLE_API_KEY/)
  assert.doesNotMatch(src, /modelProvider['"]?\s*:\s*['"]gemini['"]/)
  assert.match(src, /agy-cli/)
  assert.match(src, /--mode/)
  assert.match(src, /plan/)
  assert.match(src, /--disable-slash-commands/)
  assert.match(src, /STALE_VALIDATOR_IDS/)
  assert.match(src, /pierrondi-www--answers/)
  assert.match(src, /permission_denied/)
  assert.match(src, /unexpectedFails/)
  assert.match(src, /automation-notify\.py/)
  assert.doesNotMatch(src, /dangerously-skip-permissions/)
  assert.equal(pkg.scripts['seo:geo:agy'], 'node scripts/agy-seo-geo-audit.mjs')
})

test('n8n is the scheduler and stays subscription-only', () => {
  assert.equal(workflow.id, 'pierrondi-site-agy-seo-geo-daily')
  assert.equal(workflow.settings.timezone, 'America/Sao_Paulo')
  const cron = workflow.nodes[0].parameters.rule.interval[0].expression
  assert.equal(cron, '45 9 * * *')
  const command = workflow.nodes[1].parameters.command
  assert.match(command, /agy-seo-geo-audit\.mjs/)
  assert.match(command, /--surface n8n/)
  assert.match(command, /--risk report_only/)
  assert.doesNotMatch(command, /GEMINI_API_KEY/)
  assert.equal(workflow.meta.forbidsApiKey, true)
  assert.equal(workflow.meta.authMode, 'antigravity-google-subscription')
})

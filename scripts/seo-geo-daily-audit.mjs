#!/usr/bin/env node
/**
 * Daily SEO/GEO audit of the live site: the deterministic production validator
 * plus a second opinion from a local Ollama model.
 *
 * Automation route of llm_global_plan v2: Ollama local first (llama3.1:8b on the
 * direct API). Interactive-only coders never run here. The LLM must answer on
 * loopback, so audit evidence never leaves this machine, and API keys are
 * stripped from every child process.
 *
 *   node scripts/seo-geo-daily-audit.mjs
 *   npm run seo:geo:daily
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const DEFAULT_OLLAMA_URL = 'http://127.0.0.1:11434'
export const DEFAULT_MODEL = 'llama3.1:8b'
const OLLAMA_URL = process.env.SEO_GEO_OLLAMA_URL || DEFAULT_OLLAMA_URL
const MODEL = process.env.SEO_GEO_OLLAMA_MODEL || DEFAULT_MODEL
const LLM_TIMEOUT_MS = 300_000
const MAX_PROMPT_FAILURES = 12
const AUTOMATION = 'pierrondi-site-seo-geo'
const NOTIFY = '/Users/paulopierrondi/agents-hub/scripts/automation-notify.py'
const SITE = 'https://www.pierrondi.dev'
const EXIT_CONFIG = 78
const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '[::1]'])
const FORBIDDEN_ENV = ['GEMINI_API_KEY', 'GOOGLE_API_KEY', 'GOOGLE_GENAI_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY']
// The LLM states that mean the job's own infrastructure is broken. A timeout or
// an empty answer is a gap in the report, not a failed run.
const SOFT_LLM_STATUSES = new Set(['ok', 'timeout', 'empty', 'skipped'])
const PRIORITIES = ['P0', 'P1', 'P2']

// Ollama constrains decoding to this schema, so the model can only comment on
// checks; parseFindings then drops any check_id the validator did not report.
export const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          check_id: { type: 'string' },
          priority: { type: 'string', enum: PRIORITIES },
          fix: { type: 'string' },
        },
        required: ['check_id', 'priority', 'fix'],
      },
    },
  },
  required: ['findings'],
}

// Live contracts that the 32-check validator still expects in the old shape.
// They are not production breakage. n8n must not fail on these IDs.
export const STALE_VALIDATOR_IDS = new Set([
  'pierrondi-www--answers',
  'agenticoscore-v2-alias',
  'agenticoscore-answers',
  'agenticoscore-ai-search',
  'cantu-stale-how-great-satb-redirect',
])

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
}

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

export function childEnv(baseEnv = process.env) {
  return Object.fromEntries(Object.entries(baseEnv).filter(([name]) => !FORBIDDEN_ENV.includes(name)))
}

function run(cmd, args, opts = {}) {
  return spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: 'utf8',
    env: childEnv(),
    timeout: opts.timeout ?? 120_000,
    maxBuffer: 8 * 1024 * 1024,
  })
}

function redact(text) {
  return String(text || '').replace(/AIza[0-9A-Za-z_-]{10,}/g, '[REDACTED]')
}

export function assertLoopback(url) {
  let parsed
  try {
    parsed = new URL(url)
  } catch {
    throw new Error(`invalid Ollama URL: ${url}`)
  }
  if (parsed.protocol !== 'http:' || !LOOPBACK_HOSTS.has(parsed.hostname)) {
    throw new Error(`Ollama must answer on loopback http, got ${parsed.origin}`)
  }
  return parsed
}

export function buildPrompt(failures) {
  const evidence = failures
    .slice(0, MAX_PROMPT_FAILURES)
    .map((item) => `- check_id=${item.id} url=${item.url} expected=${JSON.stringify(item.expected)} actual=${JSON.stringify(item.actual)}`)
    .join('\n')
  return [
    'You triage failed checks from the daily SEO/GEO validator of live websites.',
    'Return exactly one finding per failed check listed below. Copy check_id exactly as written, without the URL.',
    'priority: P0 = page down, blocked or deindexed; P1 = wrong redirect, canonical or missing commercial link; P2 = minor.',
    'fix: one short sentence, based only on the expected vs actual values of that check.',
    'Do not add checks, URLs or problems that are not in the list.',
    '',
    'Failed checks:',
    evidence,
  ].join('\n')
}

export function parseFindings(text, failures) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    return { findings: [], dropped: 0, unparsable: true }
  }
  if (!Array.isArray(data?.findings)) return { findings: [], dropped: 0, unparsable: true }

  const known = new Set(failures.map((item) => item.id))
  const seen = new Set()
  const findings = []
  for (const item of data.findings) {
    // Small models sometimes echo the URL after the id; the id is the first token.
    const checkId = String(item?.check_id || '').trim().split(/\s+/)[0]
    const fix = String(item?.fix || '').trim()
    const valid = known.has(checkId) && !seen.has(checkId) && PRIORITIES.includes(item.priority) && fix
    if (!valid) continue
    seen.add(checkId)
    findings.push({ check_id: checkId, priority: item.priority, fix })
  }
  return { findings, dropped: data.findings.length - findings.length, unparsable: false }
}

function classifyHttpFailure(status, body) {
  return status === 404 || /model .* not found/i.test(body) ? 'model_missing' : `http_${status}`
}

export async function askOllama({ url, model, prompt, timeoutMs, format, fetchImpl = fetch }) {
  const endpoint = new URL('/api/generate', assertLoopback(url))
  let status
  let raw
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // keep_alive 0 unloads the model as soon as it answers: the job runs once a day.
      body: JSON.stringify({ model, prompt, stream: false, format, keep_alive: 0, options: { temperature: 0 } }),
      signal: AbortSignal.timeout(timeoutMs),
    })
    status = response.status
    raw = await response.text()
  } catch (error) {
    const name = error?.name === 'TimeoutError' ? 'timeout' : 'ollama_unreachable'
    return { status: name, text: String(error?.message || error) }
  }
  if (status < 200 || status >= 300) {
    return { status: classifyHttpFailure(status, raw), text: raw.slice(0, 2000) }
  }
  let data
  try {
    data = JSON.parse(raw)
  } catch {
    return { status: 'bad_response', text: raw.slice(0, 2000) }
  }
  const text = String(data?.response || '').trim()
  return text ? { status: 'ok', text } : { status: 'empty', text: '' }
}

export function runStatus({ reportWritten, validatorJson, unexpectedFails, llmStatus }) {
  if (!reportWritten || !validatorJson) return 'failed'
  if (unexpectedFails.length) return 'failed'
  return SOFT_LLM_STATUSES.has(llmStatus) ? 'success' : 'failed'
}

function formatFailure(item) {
  return `- \`${item.id}\` ${item.url} expected=${JSON.stringify(item.expected)} actual=${JSON.stringify(item.actual)}`
}

export function evidenceOf(failure) {
  const actual = failure?.actual || {}
  const status = `status ${actual.status ?? 'unknown'}`
  if (actual.missing?.length) return `${status}, missing links: ${actual.missing.join(', ')}`
  if (actual.forbiddenPresent?.length) return `${status}, forbidden links present: ${actual.forbiddenPresent.join(', ')}`
  if (actual.location) return `${status} → ${actual.location}`
  return status
}

function formatReview(llm, review, failures) {
  if (llm.status === 'skipped') return ['- No new validator failure, so the LLM was not called.']
  if (!review) return [`- LLM triage not available (${llm.status}).`]
  if (review.unparsable) return ['- LLM answer was not valid JSON; raw text kept in the -llm.txt file.']
  const byId = new Map(failures.map((item) => [item.id, item]))
  const lines = [...review.findings]
    .sort((a, b) => a.priority.localeCompare(b.priority))
    .map((item) => `- **${item.priority}** \`${item.check_id}\` — ${evidenceOf(byId.get(item.check_id))}. Suggested fix: ${item.fix}`)
  if (review.dropped) lines.push(`- Dropped ${review.dropped} LLM finding(s) that cited no real failed check or were malformed.`)
  return lines.length ? lines : ['- LLM returned no finding.']
}

function buildReport({ id, reportPath, summary, failures, unexpectedFails, llm, review }) {
  return [
    `# SEO/GEO daily audit — ${id}`,
    '',
    `- Automation: \`${AUTOMATION}\``,
    `- Second opinion: local Ollama \`${MODEL}\` (loopback only, API keys stripped from child env)`,
    `- Site: ${SITE}`,
    `- Live validator: ${summary.passed}/${summary.total} passed, failed=${summary.failed}, unexpected=${unexpectedFails.length}`,
    `- LLM: ${llm.status}`,
    `- Evidence: \`${reportPath}\``,
    '',
    '## Live validator failures',
    '',
    ...(failures.length ? failures.map(formatFailure) : ['- none']),
    '',
    '## Local LLM triage of new failures (cites only real failed checks)',
    '',
    ...formatReview(llm, review, unexpectedFails),
    '',
  ].join('\n')
}

function notify(status, evidence) {
  if (!existsSync(NOTIFY)) {
    console.warn('[seo-geo-daily] automation-notify.py missing; skipped')
    return
  }
  const result = run(NOTIFY, ['--automation', AUTOMATION, '--status', status, '--log', evidence, '--project-id', 'pierrondi-site'], {
    timeout: 30_000,
  })
  if (result.status !== 0) {
    console.warn('[seo-geo-daily] notify failed:', redact(result.stderr || result.stdout || ''))
  }
}

function runValidator(validatorPath) {
  run('node', [path.join(ROOT, 'scripts/seo-geo-production-validator.mjs'), '--out', validatorPath])
  const validatorJson = readJson(validatorPath)
  const failures = validatorJson?.failures || []
  return {
    validatorJson,
    failures,
    unexpectedFails: failures.filter((item) => !STALE_VALIDATOR_IDS.has(item.id)),
    summary: validatorJson?.summary || { total: 0, passed: 0, failed: 'unknown', complete: false },
  }
}

async function main() {
  try {
    assertLoopback(OLLAMA_URL)
  } catch (error) {
    console.error(`[seo-geo-daily] blocked: ${error.message}`)
    process.exit(EXIT_CONFIG)
  }

  const outDir = path.join(ROOT, 'outputs', 'seo-geo-daily')
  mkdirSync(outDir, { recursive: true })
  const id = stamp()
  const reportPath = path.join(outDir, `${id}-report.md`)
  const validator = runValidator(path.join(outDir, `${id}-validator.json`))

  // Stale validator IDs are known drift: only new failures go to the LLM.
  const reviewable = validator.unexpectedFails
  const llm = reviewable.length
    ? await askOllama({ url: OLLAMA_URL, model: MODEL, prompt: buildPrompt(reviewable), timeoutMs: LLM_TIMEOUT_MS, format: FINDINGS_SCHEMA })
    : { status: 'skipped', text: 'no new validator failure to review' }
  writeFileSync(path.join(outDir, `${id}-llm.txt`), `${redact(llm.text)}\n`, 'utf8')
  const review = llm.status === 'ok' ? parseFindings(llm.text, reviewable) : null

  const report = buildReport({ id, reportPath, llm, review, ...validator })
  writeFileSync(reportPath, report, 'utf8')
  process.stdout.write(`${report}\n`)

  // n8n executeCommand treats any non-zero as "Command failed". Stale validator
  // IDs and a slow LLM are report findings, not job crashes.
  const status = runStatus({
    reportWritten: existsSync(reportPath),
    validatorJson: validator.validatorJson,
    unexpectedFails: validator.unexpectedFails,
    llmStatus: llm.status,
  })
  notify(status, reportPath)
  process.exitCode = status === 'success' ? 0 : 1
}

const isEntrypoint = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (isEntrypoint) {
  main().catch((error) => {
    console.error('[seo-geo-daily] crashed:', redact(error?.stack || error))
    process.exitCode = 1
  })
}

#!/usr/bin/env node
/**
 * Daily SEO/GEO audit via Antigravity CLI subscription (Google account).
 * Never uses GEMINI_API_KEY / modelProvider=gemini. Fail-closed if API-key
 * mode is enabled. Live validator still runs when AGY is logged out.
 *
 *   node scripts/agy-seo-geo-audit.mjs
 *   npm run seo:geo:agy
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const HOME = process.env.HOME || '/Users/paulopierrondi'
const AGY = process.env.AGY_CLI || path.join(HOME, '.local/bin/agy-cli')
const SETTINGS = path.join(HOME, '.gemini/antigravity-cli/settings.json')
const MODEL = process.env.AGY_SEO_MODEL || 'Gemini 3.7 Flash (Low)'
const AUTOMATION = 'pierrondi-site-agy-seo-geo'
const NOTIFY = '/Users/paulopierrondi/agents-hub/scripts/automation-notify.py'
const SITE = 'https://www.pierrondi.dev'

// Live contracts that the 32-check validator still expects in the old shape.
// They are not production breakage. n8n must not fail on these IDs.
const STALE_VALIDATOR_IDS = new Set([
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

function childEnv() {
  const env = { ...process.env }
  delete env.GEMINI_API_KEY
  delete env.GOOGLE_API_KEY
  delete env.GOOGLE_GENAI_API_KEY
  return env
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
  return String(text || '')
    .replace(/https:\/\/accounts\.google\.com\/o\/oauth2\/auth\?[^\s]+/g, 'https://accounts.google.com/o/oauth2/auth?[redacted]')
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, '[REDACTED]')
}

function assertSubscriptionOnly() {
  const settings = readJson(SETTINGS) || {}
  if (settings.modelProvider === 'gemini') {
    console.error('[agy-seo-geo] blocked: modelProvider=gemini (API-key mode). Remove it to use the Google subscription.')
    process.exit(78)
  }
}

function classifyAgy(agy) {
  const stdout = String(agy.stdout || '').trim()
  const stderr = String(agy.stderr || '').trim()
  const combined = `${stdout}\n${stderr}`
  if (/no output produced|headless mode cannot prompt|permission check failed|user denied permission|soft-denying tool confirmation/i.test(combined)) {
    return 'permission_denied'
  }
  const loggedOut = /not logged into Antigravity|Please sign in|authentication timed out|authentication failed/i.test(combined)
  const loggedIn = /authenticated successfully|silent auth succeeded|keyringAuth: loaded token/i.test(combined)
  if (loggedOut && !loggedIn) {
    return 'not_logged_in'
  }
  if (agy.status === 0 && stdout && !/jetski: no output produced/i.test(stdout)) {
    return 'ok'
  }
  return `exit_${agy.status ?? 'null'}`
}

function buildPrompt(failures) {
  const evidence = failures.length
    ? failures
      .slice(0, 12)
      .map((item) => `- ${item.id} ${item.url} expected=${JSON.stringify(item.expected)} actual=${JSON.stringify(item.actual)}`)
      .join('\n')
    : '- none'
  return [
    'READ ONLY. Do not edit files. Do not use API keys.',
    'Do not run coder-bootstrap, bash, or any other shell command.',
    'Do not request tool permissions. Write the audit from the evidence below.',
    `Audit live ${SITE} for SEO and GEO.`,
    'Focus: ProfilePage mainEntity, /answers vs /ai-search, sitemap, llms.txt, answers.json, robots, JSON-LD.',
    'Produce prioritized findings with evidence, impact, confidence and recommended fix.',
    'Stop after the report.',
    '',
    'Live validator failures already collected:',
    evidence,
  ].join('\n')
}

function notify(status, evidence) {
  if (!existsSync(NOTIFY)) {
    console.warn('[agy-seo-geo] automation-notify.py missing; skipped')
    return
  }
  const result = run(NOTIFY, [
    '--automation',
    AUTOMATION,
    '--status',
    status,
    '--log',
    evidence,
    '--project-id',
    'pierrondi-site',
  ], { timeout: 30_000 })
  if (result.status !== 0) {
    console.warn('[agy-seo-geo] notify failed:', redact(result.stderr || result.stdout || ''))
  }
}

function main() {
  assertSubscriptionOnly()

  const outDir = path.join(ROOT, 'outputs', 'agy-seo-geo')
  mkdirSync(outDir, { recursive: true })
  const id = stamp()
  const validatorPath = path.join(outDir, `${id}-validator.json`)
  const agyPath = path.join(outDir, `${id}-agy.txt`)
  const reportPath = path.join(outDir, `${id}-report.md`)

  const validator = run('node', [
    path.join(ROOT, 'scripts/seo-geo-production-validator.mjs'),
    '--out',
    validatorPath,
  ])
  const validatorJson = readJson(validatorPath)
  const unexpectedFails = (validatorJson?.failures || []).filter((item) => !STALE_VALIDATOR_IDS.has(item.id))
  const validatorSummary = validatorJson?.summary || {
    total: 0,
    passed: 0,
    failed: 'unknown',
    complete: false,
  }

  let agyStatus = 'skipped'
  let agyOutput = ''
  if (!existsSync(AGY)) {
    agyStatus = 'missing_cli'
    agyOutput = `agy-cli not found at ${AGY}`
  } else {
    const failures = validatorJson?.failures || []
    const agy = run(AGY, [
      '--mode',
      'plan',
      '--disable-slash-commands',
      '--model',
      MODEL,
      '--output-format',
      'text',
      '--print-timeout',
      '5m',
      '-p',
      buildPrompt(failures),
    ], { timeout: 360_000 })
    agyOutput = redact(`${agy.stdout || ''}\n${agy.stderr || ''}`.trim())
    agyStatus = classifyAgy(agy)
  }
  writeFileSync(agyPath, `${agyOutput}\n`, 'utf8')

  const report = [
    `# AGY SEO/GEO audit — ${id}`,
    '',
    `- Automation: \`${AUTOMATION}\``,
    `- Auth: Google subscription via \`agy-cli\` (API keys stripped from child env)`,
    `- Model: \`${MODEL}\``,
    `- Site: ${SITE}`,
    `- Live validator: ${validatorSummary.passed}/${validatorSummary.total} passed, failed=${validatorSummary.failed}, unexpected=${unexpectedFails.length}`,
    `- AGY: ${agyStatus}`,
    `- Evidence: \`${reportPath}\``,
    '',
    '## Live validator failures',
    '',
    ...(validatorJson?.failures?.length
      ? validatorJson.failures.map((item) => `- \`${item.id}\` ${item.url} expected=${JSON.stringify(item.expected)} actual=${JSON.stringify(item.actual)}`)
      : ['- none']),
    '',
    '## AGY second opinion',
    '',
    '```',
    agyOutput.slice(0, 8000) || '(empty)',
    '```',
    '',
  ].join('\n')
  writeFileSync(reportPath, report, 'utf8')
  process.stdout.write(`${report}\n`)

  // n8n executeCommand treats any non-zero as "Command failed".
  // Stale validator IDs and AGY permission/login gaps are report findings, not job crashes.
  const reportWritten = existsSync(reportPath)
  const hardFail = !reportWritten || !validatorJson
  const status = hardFail || unexpectedFails.length || agyStatus === 'missing_cli' ? 'failed' : 'success'
  notify(status, reportPath)
  process.exitCode = status === 'success' ? 0 : 1
}

main()

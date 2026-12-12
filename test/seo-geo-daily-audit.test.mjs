import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import test from 'node:test'

import {
  DEFAULT_MODEL,
  DEFAULT_OLLAMA_URL,
  FINDINGS_SCHEMA,
  STALE_VALIDATOR_IDS,
  askOllama,
  assertLoopback,
  buildPrompt,
  childEnv,
  evidenceOf,
  parseFindings,
  runStatus,
} from '../scripts/seo-geo-daily-audit.mjs'

const repoFile = (path) => new URL(`../${path}`, import.meta.url)

const SCRIPT = 'scripts/seo-geo-daily-audit.mjs'
const AUTOMATION = 'pierrondi-site-seo-geo'
const src = await readFile(repoFile(SCRIPT), 'utf8')
const pkg = JSON.parse(await readFile(repoFile('package.json'), 'utf8'))
const contract = await readFile(repoFile('ops/n8n/contracts/pierrondi-site-seo-geo-daily.md'), 'utf8')
const plist = await readFile(repoFile('scripts/launchd/com.paulopierrondi.pierrondi-site-seo-geo.plist'), 'utf8')
const workflow = JSON.parse(await readFile(repoFile('ops/n8n/workflows/pierrondi-site-seo-geo-daily.json'), 'utf8'))

const NODE_TYPES = {
  schedule: 'n8n-nodes-base.scheduleTrigger',
  webhook: 'n8n-nodes-base.webhook',
  command: 'n8n-nodes-base.executeCommand',
}
const TRIGGER_TYPES = new Set([NODE_TYPES.schedule, NODE_TYPES.webhook])
// llm_global_plan v2: automations never use these surfaces, and no LLM call
// may leave the machine.
const FORBIDDEN_LLM = /agy-cli|antigravity|gemini-brain|grok|prime-agent|GEMINI_API_KEY|GOOGLE_API_KEY|modelProvider/i

// Look nodes up by type, never by position: adding a node must not silently
// point an assertion at the wrong one.
function onlyNode(type) {
  const found = workflow.nodes.filter((node) => node.type === type)
  assert.equal(found.length, 1, `expected exactly one ${type} node, found ${found.length}`)
  return found[0]
}

function targetsOf(nodeName) {
  const outputs = workflow.connections[nodeName]?.main ?? []
  return outputs.flat().map((edge) => edge.node)
}

function fakeFetch(reply) {
  const calls = []
  const impl = async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(init.body) })
    if (reply instanceof Error) throw reply
    return new Response(reply.body, { status: reply.status })
  }
  return { calls, impl }
}

const ASK = { url: DEFAULT_OLLAMA_URL, model: DEFAULT_MODEL, prompt: 'p', timeoutMs: 1000 }

test('second opinion runs on local Ollama, the automation route of the LLM plan', () => {
  assert.equal(DEFAULT_MODEL, 'llama3.1:8b')
  assert.equal(DEFAULT_OLLAMA_URL, 'http://127.0.0.1:11434')
  assert.doesNotMatch(src.replace(/FORBIDDEN_ENV = \[[^\]]*\]/, ''), FORBIDDEN_LLM)
  assert.doesNotMatch(src, /https:\/\/[^'"`\s]*(googleapis|openai|anthropic|deepseek|x\.ai)/)
  assert.ok(STALE_VALIDATOR_IDS.has('pierrondi-www--answers'))
  assert.equal(pkg.scripts['seo:geo:daily'], `node ${SCRIPT}`)
  assert.equal(pkg.scripts['seo:geo:agy'], undefined)
})

test('Ollama must be on loopback: audit evidence never leaves the machine', () => {
  for (const url of ['http://127.0.0.1:11434', 'http://localhost:11434', 'http://[::1]:11434']) {
    assert.doesNotThrow(() => assertLoopback(url), url)
  }
  for (const url of ['https://ollama.example.com', 'http://10.0.0.5:11434', 'http://0.0.0.0:11434', 'https://127.0.0.1:11434', 'nonsense']) {
    assert.throws(() => assertLoopback(url), /loopback|invalid/, url)
  }
})

test('child processes never inherit API keys', () => {
  const env = childEnv({ PATH: '/bin', GEMINI_API_KEY: 'x', GOOGLE_API_KEY: 'x', OPENAI_API_KEY: 'x', ANTHROPIC_API_KEY: 'x' })
  assert.deepEqual(env, { PATH: '/bin' })
})

test('askOllama posts a non-streaming generate call and returns the text', async () => {
  const fetch = fakeFetch({ status: 200, body: JSON.stringify({ response: '  P1 sitemap  ' }) })
  const result = await askOllama({ ...ASK, fetchImpl: fetch.impl })
  assert.deepEqual(result, { status: 'ok', text: 'P1 sitemap' })
  assert.equal(fetch.calls[0].url, 'http://127.0.0.1:11434/api/generate')
  assert.equal(fetch.calls[0].body.model, 'llama3.1:8b')
  assert.equal(fetch.calls[0].body.stream, false)
  assert.equal(fetch.calls[0].body.keep_alive, 0, 'unload the model right after the daily run')
  assert.equal(fetch.calls[0].body.format, undefined)
})

test('askOllama asks for schema-constrained JSON when given a format', async () => {
  const fetch = fakeFetch({ status: 200, body: JSON.stringify({ response: '{"findings":[]}' }) })
  await askOllama({ ...ASK, format: FINDINGS_SCHEMA, fetchImpl: fetch.impl })
  assert.deepEqual(fetch.calls[0].body.format, FINDINGS_SCHEMA)
  assert.deepEqual(FINDINGS_SCHEMA.properties.findings.items.properties.priority.enum, ['P0', 'P1', 'P2'])
})

test('askOllama names each failure instead of throwing', async () => {
  const cases = [
    [{ status: 404, body: '{"error":"model \'llama3.1:8b\' not found"}' }, 'model_missing'],
    [{ status: 500, body: 'boom' }, 'http_500'],
    [{ status: 200, body: '{"response":""}' }, 'empty'],
    [{ status: 200, body: 'not json' }, 'bad_response'],
    [new TypeError('fetch failed'), 'ollama_unreachable'],
    [Object.assign(new Error('timed out'), { name: 'TimeoutError' }), 'timeout'],
  ]
  for (const [reply, expected] of cases) {
    const result = await askOllama({ ...ASK, fetchImpl: fakeFetch(reply).impl })
    assert.equal(result.status, expected)
  }
})

test('askOllama refuses a remote URL before sending anything', async () => {
  const fetch = fakeFetch({ status: 200, body: '{"response":"x"}' })
  await assert.rejects(askOllama({ ...ASK, url: 'https://llm.example.com', fetchImpl: fetch.impl }), /loopback/)
  assert.equal(fetch.calls.length, 0)
})

test('prompt lists only the given checks, caps them at 12 and forbids invention', () => {
  const failures = Array.from({ length: 15 }, (_, i) => ({ id: `check-${i}`, url: `https://x/${i}`, expected: 200, actual: 404 }))
  const prompt = buildPrompt(failures)
  assert.match(prompt, /check_id=check-0 url=https:\/\/x\/0/)
  assert.match(prompt, /check_id=check-11 /)
  assert.doesNotMatch(prompt, /check-12/)
  assert.match(prompt, /copy check_id exactly/i)
  assert.match(prompt, /do not add/i)
})

test('triage keeps only findings that cite a real failed check', () => {
  const failures = [{ id: 'a' }, { id: 'b' }]
  const text = JSON.stringify({
    findings: [
      { check_id: 'a', priority: 'P1', fix: 'add it' },
      { check_id: 'invented', priority: 'P0', fix: 'make one' },
      { check_id: 'b', priority: 'P9', fix: 'y' },
      { check_id: 'a', priority: 'P2', fix: 'duplicate' },
      { check_id: 'b', priority: 'P2', fix: '' },
      { check_id: 'b https://x/b', priority: 'P0', fix: 'restore' },
    ],
  })
  const review = parseFindings(text, failures)
  assert.deepEqual(review.findings, [
    { check_id: 'a', priority: 'P1', fix: 'add it' },
    { check_id: 'b', priority: 'P0', fix: 'restore' },
  ])
  assert.equal(review.dropped, 4)
  assert.equal(review.unparsable, false)
  assert.deepEqual(parseFindings('not json', failures), { findings: [], dropped: 0, unparsable: true })
  assert.deepEqual(parseFindings('{"findings":"x"}', failures), { findings: [], dropped: 0, unparsable: true })
})

test('evidence in the report comes from the validator, never from the LLM', () => {
  assert.equal(evidenceOf({ actual: { status: 200, missing: ['/a', '/b'] } }), 'status 200, missing links: /a, /b')
  assert.equal(evidenceOf({ actual: { status: 308, location: '/geo/' } }), 'status 308 → /geo/')
  assert.equal(evidenceOf({ actual: { status: 200, forbiddenPresent: ['/x'] } }), 'status 200, forbidden links present: /x')
  assert.equal(evidenceOf({ actual: { status: 500 } }), 'status 500')
  assert.equal(evidenceOf({}), 'status unknown')
})

test('run fails only on missing evidence, new validator failures or broken LLM infra', () => {
  const ok = { reportWritten: true, validatorJson: {}, unexpectedFails: [], llmStatus: 'ok' }
  assert.equal(runStatus(ok), 'success')
  assert.equal(runStatus({ ...ok, llmStatus: 'timeout' }), 'success')
  assert.equal(runStatus({ ...ok, llmStatus: 'empty' }), 'success')
  assert.equal(runStatus({ ...ok, llmStatus: 'skipped' }), 'success')
  assert.equal(runStatus({ ...ok, reportWritten: false }), 'failed')
  assert.equal(runStatus({ ...ok, validatorJson: null }), 'failed')
  assert.equal(runStatus({ ...ok, unexpectedFails: [{ id: 'new' }] }), 'failed')
  assert.equal(runStatus({ ...ok, llmStatus: 'ollama_unreachable' }), 'failed')
  assert.equal(runStatus({ ...ok, llmStatus: 'model_missing' }), 'failed')
  assert.equal(runStatus({ ...ok, llmStatus: 'http_500' }), 'failed')
})

test('n8n is the scheduler and runs the local-only audit', () => {
  assert.equal(workflow.id, 'pierrondi-site-seo-geo-daily')
  assert.equal(workflow.settings.timezone, 'America/Sao_Paulo')

  const schedule = onlyNode(NODE_TYPES.schedule)
  assert.equal(schedule.parameters.rule.interval[0].expression, '45 9 * * *')

  const run = onlyNode(NODE_TYPES.command)
  const { command } = run.parameters
  assert.match(command, /seo-geo-daily-audit\.mjs/)
  assert.match(command, /agent-job-runner\.sh/)
  assert.match(command, new RegExp(`--automation ${AUTOMATION} `))
  assert.match(command, /--surface n8n/)
  assert.match(command, /--risk report_only/)
  // agent-job-runner blocks the run at the Linear live gate without an issue.
  assert.match(command, /AGENT_HUB_LINEAR_ISSUE=AGE-\d+ /)
  assert.equal(run.retryOnFail, false, 'a failed audit must not re-run on its own')

  // Scan every node, not only the command: a cloud LLM can hide in any parameter.
  assert.doesNotMatch(JSON.stringify(workflow.nodes), FORBIDDEN_LLM)
  assert.equal(workflow.meta.forbidsApiKey, true)
  assert.equal(workflow.meta.llm, `ollama:${DEFAULT_MODEL}`)
})

test('workflow only holds the expected nodes and every trigger feeds the audit', () => {
  const allowed = new Set(Object.values(NODE_TYPES))
  for (const node of workflow.nodes) {
    assert.ok(allowed.has(node.type), `unexpected node type ${node.type} (${node.name}); review it before allowing`)
  }

  const names = new Set(workflow.nodes.map((node) => node.name))
  assert.equal(names.size, workflow.nodes.length, 'node names must be unique')

  for (const [source, { main }] of Object.entries(workflow.connections)) {
    assert.ok(names.has(source), `connection from unknown node ${source}`)
    for (const edge of main.flat()) {
      assert.ok(names.has(edge.node), `connection from ${source} to unknown node ${edge.node}`)
    }
  }

  const run = onlyNode(NODE_TYPES.command)
  const triggers = workflow.nodes.filter((node) => TRIGGER_TYPES.has(node.type))
  assert.ok(triggers.length > 0, 'workflow needs at least one trigger')
  for (const trigger of triggers) {
    assert.deepEqual(targetsOf(trigger.name), [run.name], `${trigger.name} must feed only ${run.name}`)
  }
  assert.deepEqual(targetsOf(run.name), [], 'the audit node is the end of the flow')
})

test('manual webhook is POST-only and the workflow imports inactive', () => {
  const webhook = onlyNode(NODE_TYPES.webhook)
  assert.equal(webhook.parameters.httpMethod, 'POST')
  assert.equal(webhook.parameters.responseMode, 'onReceived', 'never return audit output to the caller')
  assert.equal(workflow.active, false)
  assert.equal(workflow.meta.importsAsInactiveByDefault, true)
})

test('contract doc matches the workflow', () => {
  const schedule = onlyNode(NODE_TYPES.schedule)
  const cron = schedule.parameters.rule.interval[0].expression
  assert.ok(contract.includes(`\`${workflow.id}\``), 'contract names the workflow id')
  assert.ok(contract.includes(`\`${cron}\``), `contract schedule must be ${cron}`)
  assert.ok(contract.includes(`\`${workflow.settings.timezone}\``), 'contract names the timezone')
  assert.ok(contract.includes(`\`${SCRIPT}\``), 'contract names the runner script')
  assert.ok(contract.includes(`\`${DEFAULT_MODEL}\``), 'contract names the Ollama model')
  assert.match(contract, /Risk: `report_only`/)
  assert.doesNotMatch(contract, /agy-cli|Antigravity CLI Google subscription/)
})

test('LaunchAgent fallback runs the same job and stays disabled while n8n schedules it', () => {
  assert.ok(plist.includes(`<string>/Users/paulopierrondi/Projects/pierrondi-site/${SCRIPT}</string>`))
  assert.ok(plist.includes(`<string>${AUTOMATION}</string>`))
  assert.match(plist, /<key>Disabled<\/key>\s*<true\/>/)
  assert.doesNotMatch(plist, FORBIDDEN_LLM)
})

test('brain-n8n wrapper is executable, as the contract calls it by path', async () => {
  const { mode } = await stat(repoFile('ops/n8n/brain-n8n'))
  assert.ok(mode & 0o111, 'ops/n8n/brain-n8n needs the executable bit (git mode 100755)')
})

import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import test from 'node:test'

const repoFile = (path) => new URL(`../${path}`, import.meta.url)

const src = await readFile(repoFile('scripts/agy-seo-geo-audit.mjs'), 'utf8')
const pkg = JSON.parse(await readFile(repoFile('package.json'), 'utf8'))
const contract = await readFile(repoFile('ops/n8n/contracts/pierrondi-site-agy-seo-geo-daily.md'), 'utf8')
const workflow = JSON.parse(
  await readFile(repoFile('ops/n8n/workflows/pierrondi-site-agy-seo-geo-daily.json'), 'utf8'),
)

const NODE_TYPES = {
  schedule: 'n8n-nodes-base.scheduleTrigger',
  webhook: 'n8n-nodes-base.webhook',
  command: 'n8n-nodes-base.executeCommand',
}
const TRIGGER_TYPES = new Set([NODE_TYPES.schedule, NODE_TYPES.webhook])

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

  const schedule = onlyNode(NODE_TYPES.schedule)
  assert.equal(schedule.parameters.rule.interval[0].expression, '45 9 * * *')

  const run = onlyNode(NODE_TYPES.command)
  const { command } = run.parameters
  assert.match(command, /agy-seo-geo-audit\.mjs/)
  assert.match(command, /agent-job-runner\.sh/)
  assert.match(command, /--surface n8n/)
  assert.match(command, /--risk report_only/)
  assert.equal(run.retryOnFail, false, 'a failed audit must not re-run on its own')

  // Scan every node, not only the command: a key can hide in any parameter.
  assert.doesNotMatch(JSON.stringify(workflow.nodes), /GEMINI_API_KEY|GOOGLE_API_KEY|modelProvider/)
  assert.equal(workflow.meta.forbidsApiKey, true)
  assert.equal(workflow.meta.authMode, 'antigravity-google-subscription')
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
  assert.match(contract, /Risk: `report_only`/)
})

test('brain-n8n wrapper is executable, as the contract calls it by path', async () => {
  const { mode } = await stat(repoFile('ops/n8n/brain-n8n'))
  assert.ok(mode & 0o111, 'ops/n8n/brain-n8n needs the executable bit (git mode 100755)')
})

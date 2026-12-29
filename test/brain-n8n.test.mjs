import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('../ops/n8n/brain-n8n.py', import.meta.url))
const wrapper = await readFile(new URL('../ops/n8n/brain-n8n', import.meta.url), 'utf8')
const src = await readFile(script, 'utf8')

test('brain-n8n stays loopback, CLI-first and secret-safe', () => {
  assert.match(src, /127\.0\.0\.1/)
  assert.match(src, /n8n-career-ops/)
  assert.match(src, /never prints secret/i)
  assert.match(src, /list:workflow/)
  assert.match(src, /execute/)
  assert.match(wrapper, /while \[\[ -L "\$SOURCE" \]\]/)
  assert.match(src, /executeCommand-fallback/)
  assert.match(src, /webhook/)
  assert.match(src, /\/api\/v1\/workflows/)
  assert.match(src, /user_api_keys/)
  assert.match(src, /X-N8N-API-KEY/)
  assert.doesNotMatch(src, /N8N_API_KEY\s*=\s*['\"]n8n_/)
  assert.match(wrapper, /brain-env-run/)
  assert.doesNotMatch(wrapper, /echo .*N8N_API_KEY/)
})

test('brain-n8n unit guards reject remote hosts and dirty ids', () => {
  const remote = spawnSync('/opt/homebrew/bin/python3', ['-c', `
import importlib.util
spec = importlib.util.spec_from_file_location('brain_n8n', ${JSON.stringify(script)})
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
assert 'n8n_live' not in mod.redact('N8N_API_KEY=n8n_live')
try:
    mod.assert_loopback('https://evil.example')
    raise SystemExit('remote accepted')
except SystemExit as exc:
    assert exc.code == 2
try:
    mod.assert_workflow_id('id; rm -rf /')
    raise SystemExit('dirty id accepted')
except SystemExit:
    pass
print('ok')
`], { encoding: 'utf8' })
  assert.equal(remote.status, 0, remote.stderr || remote.stdout)
  assert.match(remote.stdout, /ok/)
})

test('brain-n8n maps the repo workflow id to the id n8n assigned on create', () => {
  const probe = spawnSync('/opt/homebrew/bin/python3', ['-c', `
import importlib.util
spec = importlib.util.spec_from_file_location('brain_n8n', ${JSON.stringify(script)})
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
raw = {'id': 'site-daily', 'name': 'Site daily', 'nodes': [], 'connections': {}}
assert 'id' not in mod.workflow_put_body(raw), 'the n8n API rejects id on create'
hook = {'type': 'n8n-nodes-base.webhook', 'parameters': {'path': 'site-daily'}}
other = {'type': 'n8n-nodes-base.webhook', 'parameters': {'path': 'another'}}
workflows = [{'id': 'AbC123', 'nodes': [other]}, {'id': 'XyZ789', 'nodes': [hook]}]
assert mod.find_by_file_id(workflows, 'site-daily') == 'XyZ789'
assert mod.find_by_file_id([{'id': 'site-daily', 'nodes': []}], 'site-daily') == 'site-daily'
assert mod.find_by_file_id(workflows, 'missing') is None
print('ok')
`], { encoding: 'utf8' })
  assert.equal(probe.status, 0, probe.stderr || probe.stdout)
  assert.match(probe.stdout, /ok/)
})

import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import test from 'node:test'
import {
  buildForwardedPayload,
  shouldIgnoreLoop,
  verifySvixSignature,
} from '../lib/email/inbound-forwarder.ts'

test('verifySvixSignature accepts valid HMAC-SHA256 Svix signatures and rejects tampering', () => {
  const rawKey = crypto.randomBytes(24)
  const secret = `whsec_${rawKey.toString('base64')}`
  const id = 'msg_2abc123'
  const now = 1_760_000_000
  const timestamp = String(now)
  const rawBody = JSON.stringify({ type: 'email.received', data: { email_id: 'em_123' } })

  const expected = crypto
    .createHmac('sha256', rawKey)
    .update(`${id}.${timestamp}.${rawBody}`)
    .digest('base64')

  assert.equal(
    verifySvixSignature(rawBody, { id, timestamp, signature: `v1,${expected}` }, secret, now),
    true,
  )
  assert.equal(
    verifySvixSignature(rawBody, { id, timestamp, signature: 'v1,aW52YWxpZA==' }, secret, now),
    false,
  )
  assert.equal(
    verifySvixSignature(rawBody, { id, timestamp, signature: `v1,${expected}` }, secret, now + 600),
    false,
  )
})

test('buildForwardedPayload preserves original sender in reply_to and guards forwarding loops', () => {
  assert.equal(
    shouldIgnoreLoop('Paulo <inbox-forwarder@pierrondi.dev>', ['paulo@pierrondi.dev'], 'pierrondi@gmail.com'),
    true,
  )
  assert.equal(
    shouldIgnoreLoop('Allen <allen@sig.com>', ['paulo@pierrondi.dev'], 'pierrondi@gmail.com'),
    false,
  )

  const payload = buildForwardedPayload(
    {
      id: 'em_123',
      from: 'Allen Churchman <allen@example.com>',
      to: ['paulo@pierrondi.dev'],
      subject: 'Engineering conversation',
      text: 'Let us schedule 20 minutes.',
      html: '<p>Let us schedule 20 minutes.</p>',
    },
    'pierrondi@gmail.com',
  )

  assert.deepEqual(payload.to, ['pierrondi@gmail.com'])
  assert.equal(payload.reply_to, 'Allen Churchman <allen@example.com>')
  assert.equal(payload.subject, '[pierrondi.dev] Engineering conversation')
  assert.match(payload.html, /paulo@pierrondi\.dev/)
})

import crypto from 'node:crypto'

export interface SvixHeaders {
  id: string | null
  timestamp: string | null
  signature: string | null
}

export interface ResendReceivedEmail {
  id: string
  from: string
  to: string[]
  subject?: string | null
  html?: string | null
  text?: string | null
  created_at?: string | null
  reply_to?: string[] | null
}

const MAX_TIMESTAMP_DRIFT_SECONDS = 300
const LOOP_SENDER = 'inbox-forwarder@pierrondi.dev'

function decodeWebhookSecret(secret: string): Buffer | null {
  const trimmed = secret.trim()
  if (!trimmed) return null
  const base64Part = trimmed.startsWith('whsec_') ? trimmed.slice(6) : trimmed
  try {
    return Buffer.from(base64Part, 'base64')
  } catch {
    return null
  }
}

function isFreshTimestamp(timestampHeader: string, nowSeconds: number): boolean {
  const parsed = Number(timestampHeader)
  if (!Number.isFinite(parsed)) return false
  return Math.abs(nowSeconds - parsed) <= MAX_TIMESTAMP_DRIFT_SECONDS
}

function matchesAnySignature(signatureHeader: string, expectedBase64: string): boolean {
  const expectedBuf = Buffer.from(expectedBase64, 'utf8')
  const candidates = signatureHeader.split(/\s+/).filter(Boolean)

  for (const token of candidates) {
    const [version, value] = token.split(',', 2)
    if (version !== 'v1' || !value) continue
    const candidateBuf = Buffer.from(value, 'utf8')
    if (
      candidateBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(candidateBuf, expectedBuf)
    ) {
      return true
    }
  }
  return false
}

export function verifySvixSignature(
  rawBody: string,
  headers: SvixHeaders,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!headers.id || !headers.timestamp || !headers.signature) return false
  if (!isFreshTimestamp(headers.timestamp, nowSeconds)) return false

  const key = decodeWebhookSecret(secret)
  if (!key || key.length === 0) return false

  const signedPayload = `${headers.id}.${headers.timestamp}.${rawBody}`
  const expected = crypto.createHmac('sha256', key).update(signedPayload).digest('base64')
  return matchesAnySignature(headers.signature, expected)
}

export function shouldIgnoreLoop(fromAddress: string, toList: string[], forwardTarget: string): boolean {
  const normalizedFrom = fromAddress.toLowerCase()
  if (normalizedFrom.includes(LOOP_SENDER)) return true
  const target = forwardTarget.toLowerCase().trim()
  return toList.length === 1 && toList[0]?.toLowerCase().trim() === target
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function buildForwardedPayload(email: ResendReceivedEmail, forwardTo: string) {
  const recipients = (email.to || []).join(', ') || 'paulo@pierrondi.dev'
  const cleanSubject = email.subject?.trim() || '(no subject)'
  const replyTo = email.reply_to?.length ? email.reply_to[0] : email.from
  const headerText = [
    `Forwarded from pierrondi.dev`,
    `From: ${email.from}`,
    `To: ${recipients}`,
    `Received: ${email.created_at || new Date().toISOString()}`,
    `----------------------------------------`,
    '',
  ].join('\n')

  const bodyText = `${headerText}${email.text || '(HTML-only message)'}`
  const headerHtml = `<div style="font-family:monospace;font-size:12px;padding:12px 14px;margin-bottom:16px;background:#100d0a;color:#f7f1e8;border:1px solid #f0a66b44;border-radius:6px"><strong>pierrondi.dev inbound</strong><br/>From: ${escapeHtml(email.from)}<br/>To: ${escapeHtml(recipients)}</div>`
  const bodyHtml = `${headerHtml}${email.html || `<pre style="white-space:pre-wrap;font-family:sans-serif">${escapeHtml(email.text || '')}</pre>`}`

  return {
    from: `Paulo Pierrondi Inbox <${LOOP_SENDER}>`,
    to: [forwardTo],
    reply_to: replyTo,
    subject: `[pierrondi.dev] ${cleanSubject}`,
    text: bodyText,
    html: bodyHtml,
  }
}

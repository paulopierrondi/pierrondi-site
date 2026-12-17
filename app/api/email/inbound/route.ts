import { NextResponse } from 'next/server'
import {
  buildForwardedPayload,
  shouldIgnoreLoop,
  verifySvixSignature,
  type ResendReceivedEmail,
} from '@/lib/email/inbound-forwarder'

const DEFAULT_FORWARD_TO = 'pierrondi@gmail.com'
const RESEND_API_BASE = 'https://api.resend.com'

interface InboundWebhookEvent {
  type?: string
  data?: {
    email_id?: string
    from?: string
    to?: string[]
  }
}

async function fetchReceivedEmail(emailId: string, apiKey: string): Promise<ResendReceivedEmail> {
  const response = await fetch(`${RESEND_API_BASE}/emails/receiving/${encodeURIComponent(emailId)}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'User-Agent': 'pierrondi-site-inbound/1.0',
    },
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`Resend receiving fetch failed with HTTP ${response.status}`)
  }

  return (await response.json()) as ResendReceivedEmail
}

async function sendForwardedEmail(payload: ReturnType<typeof buildForwardedPayload>, apiKey: string) {
  const response = await fetch(`${RESEND_API_BASE}/emails`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'pierrondi-site-inbound/1.0',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Resend forward send failed with HTTP ${response.status}`)
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET?.trim()
  const forwardTo = process.env.INBOUND_EMAIL_FORWARD_TO?.trim() || DEFAULT_FORWARD_TO

  if (!apiKey || !webhookSecret) {
    return NextResponse.json({ error: 'Inbound email service not configured' }, { status: 503 })
  }

  const rawBody = await request.text()
  const verified = verifySvixSignature(
    rawBody,
    {
      id: request.headers.get('svix-id'),
      timestamp: request.headers.get('svix-timestamp'),
      signature: request.headers.get('svix-signature'),
    },
    webhookSecret,
  )

  if (!verified) {
    return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 401 })
  }

  let event: InboundWebhookEvent
  try {
    event = JSON.parse(rawBody) as InboundWebhookEvent
  } catch {
    return NextResponse.json({ error: 'Malformed JSON payload' }, { status: 400 })
  }

  if (event.type !== 'email.received' || !event.data?.email_id) {
    return NextResponse.json({ ok: true, ignored: true })
  }

  const received = await fetchReceivedEmail(event.data.email_id, apiKey)
  if (shouldIgnoreLoop(received.from || '', received.to || [], forwardTo)) {
    return NextResponse.json({ ok: true, ignored: 'loop-guard' })
  }

  const outbound = buildForwardedPayload(received, forwardTo)
  await sendForwardedEmail(outbound, apiKey)

  return NextResponse.json({ ok: true, forwarded: true })
}

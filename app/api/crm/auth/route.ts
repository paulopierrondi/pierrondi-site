import { NextRequest, NextResponse } from 'next/server'
import {
  isValidAdminToken,
  createSessionCookieValue,
  parseSessionCookie,
  getAdminEmail,
  CRM_SESSION_COOKIE,
} from '@/lib/crm/auth'
import { isGoogleOAuthConfigured } from '@/lib/crm/google-oauth'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const session = parseSessionCookie(req.cookies.get(CRM_SESSION_COOKIE)?.value)
  return NextResponse.json({
    authenticated: session !== null,
    googleConfigured: isGoogleOAuthConfigured(),
    adminEmail: getAdminEmail(),
    user: session,
  })
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const { token } = body as { token?: string }

  if (!isValidAdminToken(token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set(CRM_SESSION_COOKIE, createSessionCookieValue({ provider: 'token' }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.delete(CRM_SESSION_COOKIE)
  return res
}

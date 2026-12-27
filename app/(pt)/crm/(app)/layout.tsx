import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { verifySessionCookie, CRM_SESSION_COOKIE } from '@/lib/crm/auth'
import { readStore } from '@/lib/crm/store'
import CRMShell from '@/app/crm/(app)/CRMShell'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export const metadata: Metadata = {
  title: 'Studio CRM',
  robots: { index: false, follow: false },
}

export default async function CRMAppLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const session = cookieStore.get(CRM_SESSION_COOKIE)?.value
  if (!verifySessionCookie(session)) {
    redirect('/crm/login')
  }

  const store = readStore()
  const counts = {
    receivedCount: store.payments.filter((p) => p.status === 'received').length,
    pendingCount: store.payments.filter((p) => p.status === 'pending' || p.status === 'partial').length,
    overdueCount: store.payments.filter((p) => p.status === 'overdue').length,
    openActivitiesCount: store.activities.filter((a) => a.status !== 'done').length,
  }

  return <CRMShell counts={counts}>{children}</CRMShell>
}

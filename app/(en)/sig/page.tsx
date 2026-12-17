import type { Metadata } from 'next'
import PauloPortfolioExperience from '@/app/paulo/PauloPortfolioExperience'

export const metadata: Metadata = {
  title: 'Paulo Pierrondi — Financial AI Brief',
  description:
    'Private executive engineering dossier: deterministic envelopes around probabilistic AI, multi-constraint financial solvers, and shipped multi-agent systems.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
}

export default function SigPrivateBriefPage() {
  return (
    <PauloPortfolioExperience
      lang="en"
      privateBanner={{
        eyebrow: 'PRIVATE ENGINEERING BRIEF // SUSQUEHANNA (SIG) CONVERSATIONS',
        detail: 'ON-SITE HQ READY · BALA CYNWYD / GREATER PHILADELPHIA, PA · US RELOCATION',
      }}
    />
  )
}

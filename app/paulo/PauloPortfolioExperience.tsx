'use client'

import Link from 'next/link'
import { useCallback, useMemo, useState } from 'react'
import { CONTACT } from '@/lib/contact'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import FsiValueArchitectureSection from '@/components/fsi/FsiValueArchitectureSection'
import ScrollLogoReconstruction from '@/components/motion/ScrollLogoReconstruction'
import SectionScrollTransition from '@/components/motion/SectionScrollTransition'
import FinancialConstraintSolverLab from './labs/FinancialConstraintSolverLab'
import JevProbabilisticRouterLab from './labs/JevProbabilisticRouterLab'
import labStyles from './labs/EngineeringLabs.module.css'
import SystemSpecDrawer from './SystemSpecDrawer'
import {
  AsymmetricEdgeSection,
  ClosingChannelCard,
  ExecutiveHeroSection,
  ExecutiveTopBar,
  ShippedSystemsGrid,
  TopologiesSection,
  type CopyBlock,
  type PrivateBriefBanner,
} from './PauloPortfolioParts'
import {
  PAULO_PORTFOLIO_COPY,
  buildDiagrams,
  type DiagramSpec,
  type PauloLang,
  type ShippedSystemItem,
} from './paulo-portfolio-data'
import styles from './PauloPortfolioExperience.module.css'

export type { PauloLang }

const MOTION_PREFERENCE_KEY = 'paulo-portfolio-motion'
const CHAPTER_LABELS = {
  en: [
    'EXECUTIVE & SYSTEMS THESIS',
    'TIER-1 FSI VALUE ARCHITECTURE',
    'FOUR-PILLAR ASYMMETRY',
    'LIVE INTERACTIVE SOLVERS',
    'SHIPPED SYSTEMS & CODE',
    'SIGNAL TOPOLOGIES',
    'DIRECT CHANNEL',
  ],
  pt: [
    'TESE EXECUTIVA & DE SISTEMAS',
    'ARQUITETURA DE VALOR TIER-1 FSI',
    'MATRIZ DOS 4 PILARES',
    'SOLVERS INTERATIVOS',
    'SISTEMAS EM PRODUÇÃO',
    'TOPOLOGIAS EM SINAL VIVO',
    'CONEXÃO DIRETA',
  ],
} as const

function StandaloneFooter({ investor }: { investor: (typeof PAULO_PORTFOLIO_COPY)['en']['investor'] }) {
  return (
    <footer className={styles.standaloneFooter}>
      <div className={styles.footerInner}>
        <p className={styles.footerNote}>{investor.legalNote}</p>
        <div className={styles.footerLinks}>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <Link href={investor.privacyHref}>{investor.privacyLabel}</Link>
          <Link href={investor.termsHref}>{investor.termsLabel}</Link>
        </div>
      </div>
    </footer>
  )
}

function InteractiveLabsSection({ title, lead, lang }: { title: string; lead: string; lang: PauloLang }) {
  return (
    <div className={styles.sectionStack}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionLead}>{lead}</p>
      </div>
      <div className={labStyles.labGrid}>
        <FinancialConstraintSolverLab lang={lang} />
        <JevProbabilisticRouterLab lang={lang} />
      </div>
    </div>
  )
}

function DossierChapters({
  lang,
  copy,
  chapters,
  diagrams,
  shouldAnimate,
  mailtoHref,
  linkedinUrl,
  onInspectBlueprint,
  onOpenSpec,
}: {
  lang: PauloLang
  copy: CopyBlock
  chapters: readonly string[]
  diagrams: DiagramSpec[]
  shouldAnimate: boolean
  mailtoHref: string
  linkedinUrl: string
  onInspectBlueprint: (item: ShippedSystemItem, trigger: HTMLElement) => void
  onOpenSpec: (systemId: string, trigger: HTMLElement) => void
}) {
  return (
    <main className={styles.main}>
      <SectionScrollTransition id="thesis" index="01" label={chapters[0]}>
        <ExecutiveHeroSection
          hero={copy.hero}
          mailtoHref={mailtoHref}
          linkedinUrl={linkedinUrl}
          shouldAnimate={shouldAnimate}
        />
      </SectionScrollTransition>

      <SectionScrollTransition id="fsi-value" index="02" label={chapters[1]}>
        <FsiValueArchitectureSection copy={copy.fsiValueSection} />
      </SectionScrollTransition>

      <SectionScrollTransition id="edge" index="03" label={chapters[2]}>
        <AsymmetricEdgeSection
          title={copy.edgeSection.title}
          lead={copy.edgeSection.lead}
          items={copy.edgeSection.items}
          metrics={copy.metrics}
        />
      </SectionScrollTransition>

      <SectionScrollTransition id="labs" index="04" label={chapters[3]}>
        <InteractiveLabsSection title={copy.labsSection.title} lead={copy.labsSection.lead} lang={lang} />
      </SectionScrollTransition>

      <SectionScrollTransition id="systems" index="05" label={chapters[4]}>
        <ShippedSystemsGrid
          title={copy.systemsSection.title}
          lead={copy.systemsSection.lead}
          items={copy.systemsSection.items}
          onInspectBlueprint={onInspectBlueprint}
        />
      </SectionScrollTransition>

      <SectionScrollTransition id="motion" index="06" label={chapters[5]}>
        <TopologiesSection
          title={copy.architectureTitle}
          lead={copy.architectureLead}
          architectures={copy.architectures}
          diagrams={diagrams}
          shouldAnimate={shouldAnimate}
          onOpenSpec={onOpenSpec}
        />
      </SectionScrollTransition>

      <SectionScrollTransition id="contact" index="07" label={chapters[6]}>
        <ClosingChannelCard investor={copy.investor} mailtoHref={mailtoHref} linkedinUrl={linkedinUrl} />
      </SectionScrollTransition>
    </main>
  )
}

export interface PauloPortfolioExperienceProps {
  lang?: PauloLang
  privateBanner?: PrivateBriefBanner
}

export default function PauloPortfolioExperience({
  lang = 'pt',
  privateBanner,
}: PauloPortfolioExperienceProps) {
  const reducedMotion = useHydratedReducedMotion()
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(MOTION_PREFERENCE_KEY) === 'paused'
  })
  const [activeSpec, setActiveSpec] = useState<ShippedSystemItem | null>(null)
  const [specTrigger, setSpecTrigger] = useState<HTMLElement | null>(null)

  const toggleMotion = useCallback(() => {
    setMotionPaused((prev) => {
      const next = !prev
      window.localStorage.setItem(MOTION_PREFERENCE_KEY, next ? 'paused' : 'active')
      return next
    })
  }, [])

  const openSpecById = useCallback(
    (systemId: string, trigger: HTMLElement) => {
      const found = PAULO_PORTFOLIO_COPY[lang].systemsSection.items.find((item) => item.id === systemId)
      if (!found) return
      setSpecTrigger(trigger)
      setActiveSpec(found)
    },
    [lang],
  )

  const handleInspectBlueprint = useCallback((item: ShippedSystemItem, trigger: HTMLElement) => {
    setSpecTrigger(trigger)
    setActiveSpec(item)
  }, [])

  const copy = PAULO_PORTFOLIO_COPY[lang]
  const diagrams = useMemo(() => buildDiagrams(lang), [lang])
  const shouldAnimate = !reducedMotion && !motionPaused
  const subject =
    lang === 'en'
      ? 'Applied AI & Financial Systems Engineering — Paulo Pierrondi'
      : 'Engenharia de Sistemas de IA & Arquitetura FSI — Paulo Pierrondi'
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`
  const linkedinUrl = lang === 'en' ? CONTACT.linkedinGlobal : CONTACT.linkedin

  return (
    <div id="top" className={styles.page}>
      <ExecutiveTopBar
        copy={copy.topBar}
        shouldAnimate={shouldAnimate}
        onToggleMotion={toggleMotion}
        mailtoHref={mailtoHref}
        privateBanner={privateBanner}
      />
      <ScrollLogoReconstruction lang={lang} skipHref="#thesis" />
      <DossierChapters
        lang={lang}
        copy={copy}
        chapters={CHAPTER_LABELS[lang]}
        diagrams={diagrams}
        shouldAnimate={shouldAnimate}
        mailtoHref={mailtoHref}
        linkedinUrl={linkedinUrl}
        onInspectBlueprint={handleInspectBlueprint}
        onOpenSpec={openSpecById}
      />
      <StandaloneFooter investor={copy.investor} />
      <SystemSpecDrawer system={activeSpec} lang={lang} onClose={() => setActiveSpec(null)} triggerEl={specTrigger} />
    </div>
  )
}

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Code2, Download, Globe, Mail, Pause, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { CONTACT } from '@/lib/contact'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import ArchitectureDiagram from './ArchitectureDiagram'
import {
  PAULO_PORTFOLIO_COPY,
  buildDiagrams,
  type ArchitectureItem,
  type DiagramSpec,
  type PauloLang,
  type ShippedSystemItem,
} from './paulo-portfolio-data'
import styles from './PauloPortfolioExperience.module.css'

export type { PauloLang }

const PORTRAIT = {
  primary: '/assets/paulo-pierrondi-executive-neural.jpg',
  fallback: '/assets/paulo-pierrondi-executive-enhanced.jpg',
}

const MOTION_PREFERENCE_KEY = 'paulo-portfolio-motion'
const LINKEDIN_GLOBAL_URL = 'https://www.linkedin.com/in/paulopierrondi/'
const NEURAL_NODES = Array.from({ length: 16 }, (_, index) => index)
const NEURAL_SIGNALS = Array.from({ length: 7 }, (_, index) => index)

const NEURAL_VARIANTS = {
  hero: styles.neuralFieldHero,
  proof: styles.neuralFieldProof,
  systems: styles.neuralFieldWorkflow,
  operating: styles.neuralFieldOperating,
  architecture: styles.neuralFieldArchitecture,
  investor: styles.neuralFieldInvestor,
}

type CopyBlock = (typeof PAULO_PORTFOLIO_COPY)[PauloLang]

function reveal(shouldAnimate: boolean, delay = 0) {
  if (!shouldAnimate) {
    return { initial: false as const, animate: { y: 0, opacity: 1, filter: 'none' }, transition: { duration: 0 } }
  }
  return {
    initial: { y: 18, opacity: 0, filter: 'blur(8px)' },
    whileInView: { y: 0, opacity: 1, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.18, margin: '-40px' },
    transition: { duration: 0.68, delay, ease: [0.16, 1, 0.3, 1] as const },
  }
}

function heroStep(shouldAnimate: boolean, delay = 0) {
  if (!shouldAnimate) {
    return { initial: false as const, animate: { y: 0, opacity: 1, filter: 'none' }, transition: { duration: 0 } }
  }
  return {
    initial: { y: 14, opacity: 0, filter: 'blur(8px)' },
    animate: { y: 0, opacity: 1, filter: 'blur(0px)' },
    transition: { duration: 0.68, delay, ease: [0.16, 1, 0.3, 1] as const },
  }
}

function NeuralField({
  shouldAnimate,
  variant,
}: {
  shouldAnimate: boolean
  variant: keyof typeof NEURAL_VARIANTS
}) {
  return (
    <motion.div
      className={`${styles.neuralField} ${NEURAL_VARIANTS[variant]}`}
      aria-hidden="true"
      initial={shouldAnimate ? { opacity: 0, y: 28, scale: 0.98 } : false}
      whileInView={shouldAnimate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      animate={!shouldAnimate ? { opacity: 0.45, y: 0, scale: 1 } : undefined}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.neuralMesh}>
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className={styles.neuralNodes}>
        {NEURAL_NODES.map((node) => (
          <span key={node} />
        ))}
      </div>
      <div className={styles.neuralSignals}>
        {NEURAL_SIGNALS.map((signal) => (
          <span key={signal} />
        ))}
      </div>
    </motion.div>
  )
}

function ExecutiveLocalNav({
  nav,
  navRef,
  shouldAnimate,
  onToggleMotion,
}: {
  nav: CopyBlock['nav']
  navRef: RefObject<HTMLElement | null>
  shouldAnimate: boolean
  onToggleMotion: () => void
}) {
  const MotionIcon = shouldAnimate ? Pause : Play
  const motionLabel = shouldAnimate ? nav.motionOnLabel : nav.motionOffLabel
  const motionText = shouldAnimate ? nav.motionOn : nav.motionOff

  return (
    <nav ref={navRef} className={styles.localNav} aria-label={nav.aria}>
      <a href="#thesis">{nav.thesis}</a>
      <a href="#proof">{nav.proof}</a>
      <a href="#systems">{nav.systems}</a>
      <a href="#work">{nav.work}</a>
      <a href="#motion">{nav.motion}</a>
      <a href="#contact">{nav.contact}</a>
      <Link href={nav.languageHref} className={styles.localePill} aria-label={nav.languageLabel}>
        <Globe size={14} aria-hidden="true" />
        <span>{nav.language}</span>
      </Link>
      <button type="button" onClick={onToggleMotion} aria-pressed={!shouldAnimate} aria-label={motionLabel}>
        <MotionIcon size={15} aria-hidden="true" />
        <span className={styles.localNavText}>{motionText}</span>
      </button>
    </nav>
  )
}

function ExecutiveHero({
  hero,
  shouldAnimate,
  portraitSrc,
  onPortraitError,
}: {
  hero: CopyBlock['hero']
  shouldAnimate: boolean
  portraitSrc: string
  onPortraitError: () => void
}) {
  return (
    <section className={`${styles.hero} ${styles.neuralSection}`} id="thesis">
      <NeuralField shouldAnimate={shouldAnimate} variant="hero" />
      <div className={styles.motionField} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className={styles.heroCopy}>
        <motion.p className={styles.eyebrow} {...heroStep(shouldAnimate)}>
          {hero.eyebrow}
        </motion.p>
        <motion.h1 {...heroStep(shouldAnimate, 0.08)}>{hero.title}</motion.h1>
        <motion.p className={styles.lead} {...heroStep(shouldAnimate, 0.14)}>
          {hero.lead}
        </motion.p>

        <motion.dl className={styles.specGrid} {...heroStep(shouldAnimate, 0.2)}>
          {hero.specs.map(([term, detail]) => (
            <div key={term} className={styles.specCell}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div className={styles.heroActions} {...heroStep(shouldAnimate, 0.26)}>
          <a href="#contact" className={styles.primaryCta}>
            {hero.ctaPrimary}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href="#systems" className={styles.secondaryCta}>
            {hero.ctaSecondary}
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={styles.ghostCta}>
            <Code2 size={16} aria-hidden="true" />
            GitHub
          </a>
        </motion.div>

        <motion.p className={styles.profileContext} {...heroStep(shouldAnimate, 0.3)}>
          {hero.aboutLabel} <Link href={hero.aboutHref}>{hero.aboutLinkText}</Link>.
        </motion.p>
      </div>

      <motion.div className={styles.portraitSystem} {...heroStep(shouldAnimate, 0.34)}>
        <div className={styles.portraitFrame}>
          <Image
            src={portraitSrc}
            alt={hero.portrait}
            width={900}
            height={900}
            sizes="(max-width: 760px) min(78vw, 320px), 340px"
            className={styles.portraitImage}
            preload
            onError={onPortraitError}
          />
          <div className={styles.portraitScan} aria-hidden="true" />
        </div>
        <div className={styles.statusCard}>
          <span>{hero.statusLabel}</span>
          <strong>{hero.statusStrong}</strong>
        </div>
      </motion.div>
    </section>
  )
}

function SystemActionLink({ action }: { action: ShippedSystemItem['actions'][number] }) {
  if (action.external || action.download) {
    const Icon = action.download ? Download : ArrowUpRight
    return (
      <a
        href={action.href}
        target={action.external ? '_blank' : undefined}
        rel={action.external ? 'noreferrer' : undefined}
        className={styles.systemLink}
      >
        <Icon size={15} aria-hidden="true" />
        <span>{action.label}</span>
      </a>
    )
  }
  return (
    <Link href={action.href} className={styles.systemLink}>
      <ArrowUpRight size={15} aria-hidden="true" />
      <span>{action.label}</span>
    </Link>
  )
}

function ShippedSystemsSection({
  section,
  shouldAnimate,
}: {
  section: CopyBlock['systemsSection']
  shouldAnimate: boolean
}) {
  return (
    <section className={`${styles.systemsSection} ${styles.neuralSection}`} id="systems">
      <NeuralField shouldAnimate={shouldAnimate} variant="systems" />
      <motion.div className={styles.sectionHeader} {...reveal(shouldAnimate)}>
        <h2>{section.title}</h2>
        <p>{section.lead}</p>
      </motion.div>

      <div className={styles.systemsGrid}>
        {section.items.map((system, index) => (
          <motion.article key={system.id} className={styles.systemCard} {...reveal(shouldAnimate, index * 0.06)}>
            <div className={styles.systemTop}>
              <span className={styles.systemTag}>{system.tag}</span>
              <span className={styles.systemStatus}>{system.status}</span>
            </div>
            <h3>{system.title}</h3>
            <p className={styles.systemSummary}>{system.summary}</p>
            <p className={styles.systemMechanism}>{system.mechanism}</p>
            <ul className={styles.stackList} aria-label="Stack">
              {system.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className={styles.systemActions}>
              {system.actions.map((action) => (
                <SystemActionLink key={action.label} action={action} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function LiveArchitecturesSection({
  title,
  lead,
  items,
  diagrams,
  lang,
  shouldAnimate,
}: {
  title: string
  lead: string
  items: ArchitectureItem[]
  diagrams: DiagramSpec[]
  lang: PauloLang
  shouldAnimate: boolean
}) {
  return (
    <section className={`${styles.architectureSection} ${styles.neuralSection}`} id="motion">
      <NeuralField shouldAnimate={shouldAnimate} variant="architecture" />
      <motion.div className={styles.sectionHeader} {...reveal(shouldAnimate)}>
        <h2>{title}</h2>
        <p>{lead}</p>
      </motion.div>

      <div className={styles.architectureGrid}>
        {items.map((item, index) => {
          const diagram = diagrams[index]
          return (
            <motion.article key={item.title} className={styles.architectureCard} {...reveal(shouldAnimate, index * 0.08)}>
              <div className={`${styles.architectureViewport} ${styles.diagramViewport}`}>
                <ArchitectureDiagram
                  nodes={diagram.nodes}
                  edges={diagram.edges}
                  signals={diagram.signals}
                  variant={`diagram-${lang}-${index}`}
                  shouldAnimate={shouldAnimate}
                />
                <div className={styles.architectureFlow} aria-hidden="true" />
              </div>
              <div className={styles.architectureMeta}>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <strong className={styles.diagramOutcome}>{item.outcome}</strong>
                {item.external ? (
                  <a className={styles.architectureLink} href={item.href} target="_blank" rel="noreferrer">
                    {item.linkLabel}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <Link className={styles.architectureLink} href={item.href}>
                    {item.linkLabel}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function DirectConnectionSection({
  investor,
  mailtoHref,
  shouldAnimate,
}: {
  investor: CopyBlock['investor']
  mailtoHref: string
  shouldAnimate: boolean
}) {
  return (
    <section className={`${styles.investor} ${styles.neuralSection}`} id="contact">
      <NeuralField shouldAnimate={shouldAnimate} variant="investor" />
      <motion.div className={styles.investorPanel} {...reveal(shouldAnimate)}>
        <p className={styles.eyebrow}>{investor.eyebrow}</p>
        <h2>{investor.title}</h2>
        <p>{investor.body}</p>
        <div className={styles.bulletLine}>
          {investor.bullets.map((bullet) => (
            <span key={bullet}>{bullet}</span>
          ))}
        </div>
        <div className={styles.connectActions}>
          <a href={mailtoHref} className={styles.connectButton}>
            <Mail size={16} aria-hidden="true" />
            <span>{investor.emailLabel}</span>
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={styles.connectButton}>
            <Code2 size={16} aria-hidden="true" />
            <span>{investor.githubLabel}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href={LINKEDIN_GLOBAL_URL} target="_blank" rel="noreferrer" className={styles.connectButton}>
            <span>{investor.linkedinLabel}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <Link href={investor.portfolioHref} className={styles.connectButton}>
            <span>{investor.portfolioLabel}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

function useMotionToggle(prefersReducedMotion: boolean, navRef: RefObject<HTMLElement | null>) {
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMounted(true)
      const storedMotion = window.localStorage.getItem(MOTION_PREFERENCE_KEY)
      if (storedMotion === 'on') setMotionOverride(true)
      if (storedMotion === 'off') setMotionOverride(false)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const shouldAnimate = motionOverride ?? (mounted ? !prefersReducedMotion : false)

  const toggleMotion = () => {
    const nextMotion = !shouldAnimate
    setMotionOverride(nextMotion)
    window.localStorage.setItem(MOTION_PREFERENCE_KEY, nextMotion ? 'on' : 'off')
    window.requestAnimationFrame(() => {
      navRef.current?.scrollTo({ left: 0, behavior: nextMotion ? 'smooth' : 'auto' })
    })
  }

  return { shouldAnimate, toggleMotion }
}

export default function PauloPortfolioExperience({ lang = 'pt' }: { lang?: PauloLang }) {
  const [portraitSrc, setPortraitSrc] = useState(PORTRAIT.primary)
  const navRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useHydratedReducedMotion()
  const { shouldAnimate, toggleMotion } = useMotionToggle(prefersReducedMotion, navRef)
  const t = PAULO_PORTFOLIO_COPY[lang]
  const diagrams = useMemo(() => buildDiagrams(lang), [lang])
  const motionClass = shouldAnimate ? styles.motionEnabled : styles.paused
  const subject =
    lang === 'en' ? 'Technical Conversation — Applied AI Systems' : 'Conversa Técnica — Sistemas de IA Aplicada'
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`

  return (
    <div className={`${styles.page} ${motionClass}`}>
      <div className={styles.noise} aria-hidden="true" />
      <ExecutiveLocalNav nav={t.nav} navRef={navRef} shouldAnimate={shouldAnimate} onToggleMotion={toggleMotion} />
      <ExecutiveHero
        hero={t.hero}
        shouldAnimate={shouldAnimate}
        portraitSrc={portraitSrc}
        onPortraitError={() => setPortraitSrc(PORTRAIT.fallback)}
      />

      <section className={`${styles.proof} ${styles.neuralSection}`} id="proof">
        <NeuralField shouldAnimate={shouldAnimate} variant="proof" />
        <motion.div className={styles.sectionHeader} {...reveal(shouldAnimate)}>
          <h2>{t.proofTitle}</h2>
          <p>{t.proofLead}</p>
        </motion.div>
        <div className={styles.metricsGrid}>
          {t.metrics.map(([value, label], index) => (
            <motion.article key={label} {...reveal(shouldAnimate, index * 0.06)}>
              <strong>{value}</strong>
              <span>{label}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <ShippedSystemsSection section={t.systemsSection} shouldAnimate={shouldAnimate} />

      <section className={`${styles.operating} ${styles.neuralSection}`} id="work">
        <NeuralField shouldAnimate={shouldAnimate} variant="operating" />
        <motion.div className={styles.operatingIntro} {...reveal(shouldAnimate)}>
          <h2>{t.operating.title}</h2>
          <p>{t.operating.body}</p>
        </motion.div>
        <div className={styles.capabilityGrid}>
          {t.capabilities.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article key={item.title} className={styles.capabilityCard} {...reveal(shouldAnimate, index * 0.05)}>
                <Icon size={22} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </motion.article>
            )
          })}
        </div>
      </section>

      <LiveArchitecturesSection
        title={t.architectureTitle}
        lead={t.architectureLead}
        items={t.architectures}
        diagrams={diagrams}
        lang={lang}
        shouldAnimate={shouldAnimate}
      />

      <DirectConnectionSection investor={t.investor} mailtoHref={mailtoHref} shouldAnimate={shouldAnimate} />
    </div>
  )
}

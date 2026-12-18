'use client'

import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Check, Code2, Copy, Download, FileCode2, Globe, Mail, Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { CONTACT } from '@/lib/contact'
import CinematicPortraitStage from '@/components/portrait/CinematicPortraitStage'
import MagneticButton from '@/components/ui/MagneticButton'
import ArchitectureDiagram from './ArchitectureDiagram'
import type {
  ArchitectureItem,
  AsymmetricEdgeItem,
  DiagramSpec,
  PAULO_PORTFOLIO_COPY,
  PauloLang,
  ShippedSystemItem,
} from './paulo-portfolio-data'
import styles from './PauloPortfolioExperience.module.css'

export type CopyBlock = (typeof PAULO_PORTFOLIO_COPY)[PauloLang]

export interface PrivateBriefBanner {
  eyebrow: string
  detail: string
}

export function ExecutiveTopBar({
  copy,
  shouldAnimate,
  onToggleMotion,
  mailtoHref,
  privateBanner,
}: {
  copy: CopyBlock['topBar']
  shouldAnimate: boolean
  onToggleMotion: () => void
  mailtoHref: string
  privateBanner?: PrivateBriefBanner
}) {
  const [copied, setCopied] = useState(false)
  const MotionIcon = shouldAnimate ? Pause : Play

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = mailtoHref
    }
  }

  return (
    <header className={styles.execHeader} data-standalone-exec-chrome>
      {privateBanner ? (
        <div className={styles.privateRibbon} data-private-brief-ribbon>
          <span className={styles.privateDot} aria-hidden="true" />
          <strong>{privateBanner.eyebrow}</strong>
          <span className={styles.privateSep} aria-hidden="true">·</span>
          <span>{privateBanner.detail}</span>
        </div>
      ) : null}

      <div className={styles.execBar}>
        <a href="#top" className={styles.execBrand}>
          <span className={styles.brandChevron}>&lt;</span>
          <span>PIERRONDI.DEV</span>
          <span className={styles.brandChevron}>/&gt;</span>
          <span className={styles.execRoleTag}>{copy.role}</span>
        </a>

        <nav className={styles.execLinks} aria-label="Executive dossier sections">
          <a href="#thesis">{copy.edge}</a>
          <a href="#fsi-value">{copy.fsiValue}</a>
          <a href="#labs">{copy.labs}</a>
          <a href="#systems">{copy.systems}</a>
          <a href="#motion">{copy.motion}</a>
        </nav>

        <div className={styles.execActions}>
          <button
            type="button"
            onClick={handleCopy}
            className={styles.iconPill}
            aria-label={copy.copyBtn}
          >
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            <span className={styles.copyEmailText}>{copied ? copy.copiedBtn : CONTACT.email}</span>
          </button>

          <Link href={copy.languageHref} className={styles.iconPill} aria-label={copy.languageLabel}>
            <Globe size={13} aria-hidden="true" />
            <span>{copy.language}</span>
          </Link>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={!shouldAnimate}
            aria-label={shouldAnimate ? copy.motionOnLabel : copy.motionOffLabel}
            className={styles.iconPill}
          >
            <MotionIcon size={13} aria-hidden="true" />
          </button>

          <MagneticButton href={mailtoHref} variant="primary" className={styles.barPrimaryCta}>
            <Mail size={13} aria-hidden="true" />
            <span>{copy.contact}</span>
          </MagneticButton>
        </div>
      </div>
    </header>
  )
}

export function ExecutiveHeroSection({
  hero,
  mailtoHref,
  linkedinUrl,
  shouldAnimate,
}: {
  hero: CopyBlock['hero']
  mailtoHref: string
  linkedinUrl: string
  shouldAnimate: boolean
}) {
  return (
    <div className={styles.heroGrid}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 className={styles.heroTitle}>{hero.title}</h1>
        <p className={styles.heroSubtitle}>{hero.subtitle}</p>
        <p className={styles.heroLead}>{hero.lead}</p>

        <dl className={styles.specGrid}>
          {hero.specs.map(([term, desc]) => (
            <div key={term} className={styles.specCell}>
              <dt>{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.ctaRow}>
          <MagneticButton href={mailtoHref} variant="primary">
            <Mail size={15} aria-hidden="true" />
            <span>{hero.ctaPrimary}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </MagneticButton>

          <MagneticButton href="#labs" variant="secondary">
            <span>{hero.ctaSecondary}</span>
            <ArrowDown size={15} aria-hidden="true" />
          </MagneticButton>

          <MagneticButton href={CONTACT.github} external variant="ghost">
            <Code2 size={14} aria-hidden="true" />
            <span>GitHub</span>
          </MagneticButton>

          <MagneticButton href={linkedinUrl} external variant="ghost">
            <span>LinkedIn</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>

      <div className={styles.portraitCol}>
        <CinematicPortraitStage
          variant="dossier-hero"
          alt={hero.portrait}
          priority
          shouldAnimate={shouldAnimate}
          topTag={hero.portraitHud.topTag}
          focalTag={hero.portraitHud.focalTag}
          railLabel={hero.portraitHud.railLabel}
          statusLabel={hero.statusLabel}
          statusStrong={hero.statusStrong}
          metrics={hero.portraitHud.metrics}
          actionLabel={hero.portraitHud.actionLabel}
          actionHref={hero.portraitHud.actionHref}
        />
      </div>
    </div>
  )
}

export function AsymmetricEdgeSection({
  title,
  lead,
  items,
  metrics,
}: {
  title: string
  lead: string
  items: AsymmetricEdgeItem[]
  metrics: readonly (readonly [string, string])[]
}) {
  return (
    <div className={styles.sectionStack}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionLead}>{lead}</p>
      </div>

      <div className={styles.edgeGrid}>
        {items.map((item) => (
          <article key={item.index} className={styles.edgeCard}>
            <div className={styles.edgeTop}>
              <span className={styles.edgeIndex}>{item.index}</span>
              <span className={styles.edgeMetric}>{item.metric}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>

      <div className={styles.metricsGrid}>
        {metrics.map(([value, label]) => (
          <div key={value + label} className={styles.metricCard}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ShippedSystemsGrid({
  title,
  lead,
  items,
  onInspectBlueprint,
}: {
  title: string
  lead: string
  items: ShippedSystemItem[]
  onInspectBlueprint: (item: ShippedSystemItem, buttonEl: HTMLElement) => void
}) {
  return (
    <div className={styles.sectionStack}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionLead}>{lead}</p>
      </div>

      <div className={styles.systemsGrid}>
        {items.map((item) => (
          <article key={item.id} className={styles.systemCard}>
            <div className={styles.systemMeta}>
              <span className={styles.systemTag}>{item.tag}</span>
              <span className={styles.systemStatus}>{item.status}</span>
            </div>
            <h3>{item.title}</h3>
            <p className={styles.systemSummary}>{item.summary}</p>
            <p className={styles.systemMechanism}>{item.mechanism}</p>

            <ul className={styles.stackPills}>
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className={styles.systemActions}>
              <button
                type="button"
                className={styles.blueprintBtn}
                onClick={(event) => onInspectBlueprint(item, event.currentTarget)}
              >
                <FileCode2 size={14} aria-hidden="true" />
                <span>{item.blueprintLabel}</span>
              </button>

              {item.actions.map((action) => (
                <MagneticButton
                  key={action.href + action.label}
                  href={action.href}
                  external={action.external}
                  download={action.download}
                  variant="ghost"
                >
                  <span>{action.label}</span>
                  {action.download ? (
                    <Download size={13} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={13} aria-hidden="true" />
                  )}
                </MagneticButton>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export function TopologiesSection({
  title,
  lead,
  architectures,
  diagrams,
  shouldAnimate,
  onOpenSpec,
}: {
  title: string
  lead: string
  architectures: ArchitectureItem[]
  diagrams: DiagramSpec[]
  shouldAnimate: boolean
  onOpenSpec: (systemId: string, trigger: HTMLElement) => void
}) {
  return (
    <div className={styles.sectionStack}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionLead}>{lead}</p>
      </div>

      <div className={styles.archGrid}>
        {architectures.map((arch, idx) => (
          <article key={arch.tag} className={styles.archCard}>
            <div className={styles.diagramWrap}>
              <ArchitectureDiagram
                nodes={diagrams[idx].nodes}
                edges={diagrams[idx].edges}
                signals={diagrams[idx].signals}
                variant={`arch-${idx}`}
                shouldAnimate={shouldAnimate}
              />
            </div>
            <span className={styles.systemTag}>{arch.tag}</span>
            <h3>{arch.title}</h3>
            <p className={styles.systemSummary}>{arch.subtitle}</p>
            <p className={styles.archOutcome}>{arch.outcome}</p>

            {arch.systemId ? (
              <button
                type="button"
                className={styles.blueprintBtn}
                onClick={(event) => onOpenSpec(arch.systemId!, event.currentTarget)}
              >
                <FileCode2 size={14} aria-hidden="true" />
                <span>{arch.linkLabel}</span>
              </button>
            ) : arch.href ? (
              <MagneticButton href={arch.href} external={arch.external} variant="ghost">
                <span>{arch.linkLabel}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </MagneticButton>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  )
}

export function ClosingChannelCard({
  investor,
  mailtoHref,
  linkedinUrl,
}: {
  investor: CopyBlock['investor']
  mailtoHref: string
  linkedinUrl: string
}) {
  return (
    <div className={styles.closingCard}>
      <span className={styles.eyebrow}>{investor.eyebrow}</span>
      <h2 className={styles.closingTitle}>{investor.title}</h2>
      <p className={styles.sectionLead}>{investor.body}</p>

      <ul className={styles.stackPills}>
        {investor.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <div className={styles.ctaRow}>
        <MagneticButton href={mailtoHref} variant="primary">
          <Mail size={15} aria-hidden="true" />
          <span>{investor.emailLabel}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </MagneticButton>

        <MagneticButton href={CONTACT.github} external variant="secondary">
          <Code2 size={15} aria-hidden="true" />
          <span>{investor.githubLabel}</span>
        </MagneticButton>

        <MagneticButton href={linkedinUrl} external variant="secondary">
          <span>{investor.linkedinLabel}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </MagneticButton>

        <MagneticButton href={investor.portfolioHref} variant="ghost">
          <span>{investor.portfolioLabel}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </MagneticButton>
      </div>
    </div>
  )
}

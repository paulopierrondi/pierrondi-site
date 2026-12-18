'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { useState } from 'react'
import MagneticButton from '@/components/ui/MagneticButton'
import styles from './FsiValueArchitectureSection.module.css'

export interface FsiPipelineStage {
  id: string
  index: string
  phase: string
  shortTitle: string
  kpiBadge: string
  headline: string
  bottleneckLabel: string
  bottleneckBody: string
  deterministicLabel: string
  deterministicBody: string
  contractLabel: string
  contractCode: string
  kpis: readonly (readonly [string, string])[]
  outcomeNote: string
}

export interface FsiValueSectionCopy {
  chainPill: string
  title: string
  lead: string
  portraitAlt: string
  ledgerEyebrow: string
  ledgerRole: string
  solverCtaLabel: string
  stages: readonly FsiPipelineStage[]
}

export default function FsiValueArchitectureSection({
  copy,
}: {
  copy: FsiValueSectionCopy
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stage = copy.stages[activeIndex] ?? copy.stages[0]

  return (
    <div className={styles.root} data-fsi-value-architecture>
      <div className={styles.headerRow}>
        <div className={styles.headerCopy}>
          <span className={styles.chainPill}>
            <i className={styles.chainDot} aria-hidden="true" />
            {copy.chainPill}
          </span>
          <h2 className={styles.title}>{copy.title}</h2>
          <p className={styles.lead}>{copy.lead}</p>
        </div>
      </div>

      <div className={styles.stageTabs} role="tablist" aria-label={copy.title}>
        {copy.stages.map((item, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={item.id}
              id={`fsi-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`fsi-panel-${item.id}`}
              data-active={isActive ? 'true' : 'false'}
              className={styles.stageTab}
              onClick={() => setActiveIndex(idx)}
            >
              <span className={styles.tabTop}>
                <span className={styles.tabPhase}>
                  {item.index} {'//'} {item.phase}
                </span>
                <span className={styles.tabKpi}>{item.kpiBadge}</span>
              </span>
              <span className={styles.tabLabel}>{item.shortTitle}</span>
            </button>
          )
        })}
      </div>

      <div
        id={`fsi-panel-${stage.id}`}
        role="tabpanel"
        aria-labelledby={`fsi-tab-${stage.id}`}
        className={styles.consolePanel}
      >
        <div className={styles.mechanismCol}>
          <div className={styles.stageHeadlineRow}>
            <span className={styles.stageTagline}>
              {stage.index} {'//'} {stage.phase}
            </span>
            <h3 className={styles.stageHeading}>{stage.headline}</h3>
          </div>

          <div className={styles.compareGrid}>
            <div className={styles.compareCard} data-tone="bottleneck">
              <span className={styles.compareLabel}>{stage.bottleneckLabel}</span>
              <p className={styles.compareBody}>{stage.bottleneckBody}</p>
            </div>
            <div className={styles.compareCard} data-tone="deterministic">
              <span className={styles.compareLabel}>{stage.deterministicLabel}</span>
              <p className={styles.compareBody}>{stage.deterministicBody}</p>
            </div>
          </div>

          <div className={styles.contractBox}>
            <span className={styles.contractLabel}>{stage.contractLabel}</span>
            <pre className={styles.contractCode}>{stage.contractCode}</pre>
          </div>
        </div>

        <aside className={styles.ledgerCol}>
          <div className={styles.ledgerHeader}>
            <div className={styles.miniPortrait}>
              <Image
                src="/assets/paulo-pierrondi-cinematic-fsi.webp"
                alt={copy.portraitAlt}
                width={156}
                height={195}
                sizes="52px"
                className={styles.miniPortraitImg}
              />
            </div>
            <div className={styles.ledgerIdentity}>
              <span className={styles.ledgerEyebrow}>{copy.ledgerEyebrow}</span>
              <strong className={styles.ledgerRole}>{copy.ledgerRole}</strong>
            </div>
          </div>

          <dl className={styles.kpisList}>
            {stage.kpis.map(([label, value]) => (
              <div key={label} className={styles.kpiRow}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.ledgerFoot}>
            <p className={styles.outcomeNote}>{stage.outcomeNote}</p>
            <MagneticButton href="#labs" variant="secondary">
              <span>{copy.solverCtaLabel}</span>
              <ArrowDown size={14} aria-hidden="true" />
            </MagneticButton>
          </div>
        </aside>
      </div>
    </div>
  )
}

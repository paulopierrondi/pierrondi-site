'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { deliveryCases } from '@/app/feitos/feitos-proof-data'
import { COPY } from '../copy'
import type { ProofFsiSpotlight, SectionProps } from '../types'
import styles from './ProofSection.module.css'

const HOME_PROOF_CASES = deliveryCases.slice(0, 2)

function FsiExecutiveSpotlight({ spotlight }: { spotlight: ProofFsiSpotlight }) {
  return (
    <div className={styles.fsiSpotlight} data-fsi-executive-spotlight>
      <div className={styles.fsiIdentityCol}>
        <div className={styles.fsiPortraitCard}>
          <div className={styles.fsiPortraitThumb}>
            <Image
              src="/assets/paulo-pierrondi-cinematic-fsi.webp"
              alt={spotlight.portraitAlt}
              width={264}
              height={330}
              sizes="132px"
              className={styles.fsiPortraitImg}
            />
            <span className={styles.fsiPortraitRim} aria-hidden="true" />
          </div>
          <div className={styles.fsiIdentityText}>
            <span className={styles.fsiBadge}>
              <i className={styles.fsiPulse} aria-hidden="true" />
              {spotlight.badge}
            </span>
            <h3 className={styles.fsiTitle}>{spotlight.title}</h3>
            <span className={styles.fsiRoleTag}>{spotlight.roleTag}</span>
          </div>
        </div>

        <p className={styles.fsiThesis}>{spotlight.thesis}</p>

        <div className={styles.fsiActions}>
          <a href={spotlight.deepDiveHref} className={styles.fsiActionSecondary}>
            <span>{spotlight.deepDiveLabel}</span>
            <ArrowDownRight aria-hidden="true" />
          </a>
          <Link href={spotlight.dossierHref} className={styles.fsiActionPrimary}>
            <span>{spotlight.dossierLabel}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className={styles.fsiPillarsGrid}>
        {spotlight.pillars.map((pillar) => (
          <div key={pillar.stage} className={styles.fsiPillarCard}>
            <span className={styles.fsiPillarStage}>{pillar.stage}</span>
            <strong className={styles.fsiPillarMetric}>{pillar.metric}</strong>
            <p className={styles.fsiPillarDetail}>{pillar.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProofSection({ lang }: SectionProps) {
  const proof = COPY[lang].proof

  return (
    <aside id="proof" className={styles.root} aria-labelledby="home-proof-heading">
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.ledger}>{proof.ledgerLabel}</span>
            <span aria-hidden="true"> · </span>
            {proof.eyebrow}
          </p>
          <div className={styles.titleRow}>
            <h2 id="home-proof-heading">{proof.heading}</h2>
            <p className={styles.lead}>{proof.lead}</p>
          </div>
        </header>

        <FsiExecutiveSpotlight spotlight={proof.fsiSpotlight} />

        <div className={styles.grid}>
          {HOME_PROOF_CASES.map((item, index) => (
            <article key={item.sector.pt} className={styles.card}>
              <div className={styles.topline}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.sector[lang]}
              </div>
              <h3>{item.headline[lang]}</h3>
              <strong>{item.result[lang]}</strong>
              <p>{item.detail[lang]}</p>
              <ul aria-label={lang === 'pt' ? 'Tecnologias e métodos' : 'Technologies and methods'}>
                {item.methods.map((method) => (
                  <li key={method}>{method}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <Link className={styles.cta} href={proof.cta.href}>
          {proof.cta.label}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </aside>
  )
}

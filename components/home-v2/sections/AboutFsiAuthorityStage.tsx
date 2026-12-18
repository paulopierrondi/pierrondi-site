'use client'

import { motion, type Variants } from 'framer-motion'
import CinematicPortraitStage from '@/components/portrait/CinematicPortraitStage'
import type { AboutFsiValueStage, AboutPortraitHud } from '../types'
import styles from './AboutSection.module.css'

export function FsiValueMatrixBlock({
  heading,
  stages,
  itemVariants,
}: {
  heading: string
  stages: AboutFsiValueStage[]
  itemVariants: Variants
}) {
  return (
    <motion.div className={styles.fsiMatrixWrap} variants={itemVariants} data-home-fsi-matrix>
      <p className={styles.fsiMatrixHeading}>{heading}</p>
      <div className={styles.fsiStagesGrid}>
        {stages.map((stage) => (
          <article key={stage.index} className={styles.fsiStageCard}>
            <div className={styles.fsiStageTop}>
              <span className={styles.fsiStagePhase}>
                {stage.index} {'//'} {stage.phase}
              </span>
              <span className={styles.fsiStageMetric}>{stage.metric}</span>
            </div>
            <h3 className={styles.fsiStageTitle}>{stage.title}</h3>
            <p className={styles.fsiStageBody}>{stage.mechanism}</p>
          </article>
        ))}
      </div>
    </motion.div>
  )
}

export function AboutPortraitColumn({
  hud,
  itemVariants,
}: {
  hud: AboutPortraitHud
  itemVariants: Variants
}) {
  return (
    <motion.aside className={styles.rightColumn} variants={itemVariants}>
      <div className={styles.portraitStickyWrap}>
        <CinematicPortraitStage
          variant="home-fsi-stage"
          alt={hud.alt}
          topTag={hud.topTag}
          focalTag={hud.focalTag}
          railLabel={hud.railLabel}
          statusLabel={hud.statusLabel}
          statusStrong={hud.statusStrong}
          metrics={hud.metrics}
          actionLabel={hud.actionLabel}
          actionHref={hud.actionHref}
        />
      </div>
    </motion.aside>
  )
}

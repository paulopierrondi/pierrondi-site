'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { CONTACT } from '@/lib/contact'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import {
  CIRCUIT_BUS_PATHS,
  CIRCUIT_PADS,
  LOGO_SHARDS,
  LOGO_STAGE_COPY,
  type LogoShardSpec,
} from './logo-reconstruction-data'
import styles from './ScrollLogoReconstruction.module.css'

export interface ScrollLogoReconstructionProps {
  lang?: 'en' | 'pt'
  skipHref?: string
  withTopNavOffset?: boolean
}

const RECON_SPRING = { stiffness: 135, damping: 24, mass: 0.42 }

function ShardNode({
  shard,
  progress,
  staticMode,
}: {
  shard: LogoShardSpec
  progress: MotionValue<number>
  staticMode: boolean
}) {
  const x = useTransform(progress, [0, 1], [shard.dx, 0])
  const y = useTransform(progress, [0, 1], [shard.dy, 0])
  const rotate = useTransform(progress, [0, 1], [shard.rot, 0])
  const frameOpacity = useTransform(progress, [0, 0.72, 0.96], [0.78, 0.35, 0])
  const guideOpacity = useTransform(progress, [0, 0.65, 0.92], [0.42, 0.18, 0])

  const fill =
    shard.tone === 'copper'
      ? '#f0a66b'
      : shard.tone === 'domain'
        ? '#e5b88b'
        : '#f7f1e8'

  return (
    <g>
      {!staticMode ? (
        <motion.line
          x1={shard.x + shard.dx}
          y1={shard.y + shard.dy}
          x2={shard.x}
          y2={shard.y}
          stroke="rgba(240, 166, 107, 0.45)"
          strokeWidth="1"
          strokeDasharray="4 4"
          style={{ opacity: guideOpacity }}
        />
      ) : null}

      <motion.g
        style={
          staticMode
            ? undefined
            : {
                x,
                y,
                rotate,
                transformOrigin: `${shard.x}px ${shard.y}px`,
              }
        }
      >
        {!staticMode ? (
          <motion.g style={{ opacity: frameOpacity }}>
            <rect
              x={shard.x - shard.width / 2}
              y={shard.y - 44}
              width={shard.width}
              height={84}
              rx={6}
              fill="rgba(16, 13, 10, 0.76)"
              stroke="rgba(240, 166, 107, 0.38)"
              strokeWidth="1"
            />
            <text x={shard.x} y={shard.y - 52} className={styles.pinText}>
              {shard.pin}
            </text>
          </motion.g>
        ) : null}

        <text
          x={shard.x}
          y={shard.y}
          fill={fill}
          fontSize={shard.fontSize}
          className={styles.glyphText}
        >
          {shard.glyph}
        </text>
      </motion.g>
    </g>
  )
}

export default function ScrollLogoReconstruction({
  lang = 'en',
  skipHref = '#thesis',
  withTopNavOffset = false,
}: ScrollLogoReconstructionProps) {
  const copy = LOGO_STAGE_COPY[lang]
  const reducedMotion = useHydratedReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const lockRaw = useTransform(scrollYProgress, [0, 0.72], [0, 1])
  const lockProgress = useSpring(lockRaw, RECON_SPRING)
  const stageScale = useTransform(scrollYProgress, [0.84, 1], [1, 0.96])
  const stageOpacity = useTransform(scrollYProgress, [0.88, 1], [1, 0.88])
  const busLength = useTransform(lockProgress, [0, 1], [0.16, 1])
  const scanX = useTransform(lockProgress, [0.65, 1], [90, 980])
  const scanOpacity = useTransform(lockProgress, [0.62, 0.82, 0.99, 1], [0, 0.9, 0.45, 0])

  useMotionValueEvent(lockProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(100, Math.round(latest * 100)))
    setPct((prev) => (prev === clamped ? prev : clamped))
  })

  const displayPct = reducedMotion ? 100 : pct
  const isLocked = reducedMotion || displayPct >= 94
  const driftMm = reducedMotion ? '0.00mm' : `${((1 - displayPct / 100) * 18.4).toFixed(2)}mm`

  return (
    <div
      ref={trackRef}
      className={`${styles.track} ${reducedMotion ? styles.trackStatic : ''}`.trim()}
      data-scroll-logo-stage={isLocked ? 'locked' : 'assembling'}
    >
      <div
        className={styles.chamber}
        style={withTopNavOffset ? { paddingTop: 'calc(76px + env(safe-area-inset-top))' } : undefined}
      >
        <div className={styles.hudTop}>
          <span className={styles.hudCode}>{copy.moduleLabel}</span>
          <div className={styles.hudRight}>
            <span className={`${styles.statePill} ${isLocked ? styles.statePillLocked : ''}`}>
              <span className={styles.dot} aria-hidden="true" />
              {isLocked ? copy.locked : copy.calibrating}
            </span>
            <a href={skipHref} className={styles.skipLink}>
              {copy.skip}
            </a>
          </div>
        </div>

        <motion.div
          className={styles.stageCenter}
          style={reducedMotion ? undefined : { scale: stageScale, opacity: stageOpacity }}
        >
          <svg
            viewBox="0 0 1080 360"
            className={styles.svg}
            role="img"
            aria-label="<pierrondi.dev/> architectural system logo"
          >
            <defs>
              <linearGradient id="pierrondiScanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(240,166,107,0)" />
                <stop offset="50%" stopColor="rgba(240,166,107,0.85)" />
                <stop offset="100%" stopColor="rgba(240,166,107,0)" />
              </linearGradient>
            </defs>

            <rect
              x="76"
              y="108"
              width="928"
              height="156"
              rx="16"
              fill="rgba(16, 13, 10, 0.54)"
              stroke={isLocked ? 'rgba(240, 166, 107, 0.42)' : 'rgba(245, 207, 159, 0.13)'}
              strokeWidth="1.2"
            />

            {CIRCUIT_BUS_PATHS.map((d) => (
              <motion.path
                key={d}
                d={d}
                fill="none"
                stroke="rgba(240, 166, 107, 0.34)"
                strokeWidth="1.4"
                strokeLinecap="round"
                style={reducedMotion ? { pathLength: 1 } : { pathLength: busLength }}
              />
            ))}

            {CIRCUIT_PADS.map((pad) => (
              <circle
                key={`${pad.cx}-${pad.cy}`}
                cx={pad.cx}
                cy={pad.cy}
                r="3.4"
                fill="#100d0a"
                stroke="#f0a66b"
                strokeWidth="1.5"
              />
            ))}

            {LOGO_SHARDS.map((shard) => (
              <ShardNode
                key={shard.id}
                shard={shard}
                progress={lockProgress}
                staticMode={reducedMotion}
              />
            ))}

            {!reducedMotion ? (
              <motion.rect
                className={styles.scanBeam}
                y="98"
                width="3"
                height="176"
                fill="url(#pierrondiScanGrad)"
                style={{ x: scanX, opacity: scanOpacity }}
              />
            ) : null}
          </svg>

          <p className={styles.subThesis}>{copy.lockedSub}</p>
        </motion.div>

        <div className={styles.hudBottom}>
          <div className={styles.telemetryGroup}>
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryKey}>{copy.metricAssembly}</span>
              <span className={styles.telemetryVal}>{String(displayPct).padStart(3, '0')}%</span>
            </div>
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryKey}>{copy.metricDrift}</span>
              <span className={styles.telemetryVal}>{driftMm}</span>
            </div>
            <div className={styles.telemetryItem}>
              <span className={styles.telemetryKey}>{copy.metricChannel}</span>
              <span className={styles.telemetryVal}>{CONTACT.email}</span>
            </div>
          </div>
          <span className={styles.scrollCue}>{isLocked ? 'SYSTEM READY // EXPLORE BELOW ↓' : copy.scrollCue}</span>
        </div>
      </div>
    </div>
  )
}

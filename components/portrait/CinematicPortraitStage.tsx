'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useCallback, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import styles from './CinematicPortraitStage.module.css'

export type CinematicPortraitVariant = 'dossier-hero' | 'home-fsi-stage'

export interface PortraitTelemetryMetric {
  label: string
  value: string
}

export interface CinematicPortraitStageProps {
  variant?: CinematicPortraitVariant
  alt: string
  priority?: boolean
  shouldAnimate?: boolean
  topTag: string
  focalTag?: string
  railLabel?: string
  statusLabel: string
  statusStrong: string
  metrics: readonly PortraitTelemetryMetric[]
  actionLabel?: string
  actionHref?: string
}

const PORTRAIT_SOURCES = [
  '/assets/paulo-pierrondi-cinematic-fsi.webp',
  '/assets/paulo-pierrondi-cinematic-fsi.jpg',
  '/assets/paulo-pierrondi-executive-enhanced.jpg',
] as const

const STUDIO_SPRING = { stiffness: 135, damping: 24, mass: 0.55, restDelta: 0.001 }

function useOpticalRig(stageRef: RefObject<HTMLDivElement | null>, motionEnabled: boolean) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, STUDIO_SPRING)
  const smoothY = useSpring(pointerY, STUDIO_SPRING)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], motionEnabled ? [-3.4, 3.4] : [0, 0])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], motionEnabled ? [3.0, -3.0] : [0, 0])
  const graphX = useTransform(smoothX, [-0.5, 0.5], motionEnabled ? [9, -9] : [0, 0])
  const graphY = useTransform(smoothY, [-0.5, 0.5], motionEnabled ? [7, -7] : [0, 0])
  const hudX = useTransform(smoothX, [-0.5, 0.5], motionEnabled ? [-5, 5] : [0, 0])
  const hudY = useTransform(smoothY, [-0.5, 0.5], motionEnabled ? [-4, 4] : [0, 0])
  const streakX = useTransform(smoothX, [-0.5, 0.5], motionEnabled ? ['-10%', '10%'] : ['0%', '0%'])
  const portraitScale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    motionEnabled ? [1.045, 1.0, 1.02] : [1, 1, 1],
  )
  const streakOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.42, 0.85],
    motionEnabled ? [0.18, 0.64, 0.24] : [0.35, 0.35, 0.35],
  )

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!motionEnabled || event.pointerType === 'touch') return
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
      pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
    },
    [motionEnabled, pointerX, pointerY],
  )

  const onPointerLeave = useCallback(() => {
    pointerX.set(0)
    pointerY.set(0)
  }, [pointerX, pointerY])

  return {
    rotateX,
    rotateY,
    graphX,
    graphY,
    hudX,
    hudY,
    streakX,
    portraitScale,
    streakOpacity,
    onPointerMove,
    onPointerLeave,
  }
}

function PortraitOpticalChrome({
  railLabel,
  streakX,
  streakOpacity,
}: {
  railLabel: string
  streakX: MotionValue<string>
  streakOpacity: MotionValue<number>
}) {
  return (
    <>
      <div className={styles.chiaroscuroMask} aria-hidden="true" />
      <motion.div
        className={styles.anamorphicStreak}
        style={{ x: streakX, opacity: streakOpacity }}
        aria-hidden="true"
      />
      <div className={styles.topRimSweep} aria-hidden="true" />
      <div className={styles.filmGrain} aria-hidden="true" />
      <span className={`${styles.reticleCorner} ${styles.reticleTl}`} aria-hidden="true" />
      <span className={`${styles.reticleCorner} ${styles.reticleTr}`} aria-hidden="true" />
      <span className={`${styles.reticleCorner} ${styles.reticleBl}`} aria-hidden="true" />
      <span className={`${styles.reticleCorner} ${styles.reticleBr}`} aria-hidden="true" />
      <span className={styles.opticalRail} aria-hidden="true">
        {railLabel}
      </span>
    </>
  )
}

function PortraitTelemetryHud({
  topTag,
  focalTag,
  statusLabel,
  statusStrong,
  metrics,
  actionLabel,
  actionHref,
  hudX,
  hudY,
}: {
  topTag: string
  focalTag: string
  statusLabel: string
  statusStrong: string
  metrics: readonly PortraitTelemetryMetric[]
  actionLabel?: string
  actionHref?: string
  hudX: MotionValue<number>
  hudY: MotionValue<number>
}) {
  const isAnchor = actionHref?.startsWith('#')

  return (
    <motion.div className={styles.hudLayer} style={{ x: hudX, y: hudY }}>
      <div className={styles.hudTopRow}>
        <span className={styles.hudLiveChip}>
          <i className={styles.hudPulse} aria-hidden="true" />
          <span>{topTag}</span>
        </span>
        <span className={styles.hudFocalTag}>{focalTag}</span>
      </div>

      <div className={styles.hudBottomPlate}>
        <div className={styles.hudIdentity}>
          <span className={styles.hudEyebrow}>{statusLabel}</span>
          <strong className={styles.hudThesis}>{statusStrong}</strong>
        </div>

        <dl className={styles.hudMetricsRow}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.hudMetricCell}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        {actionLabel && actionHref ? (
          isAnchor ? (
            <a href={actionHref} className={styles.hudActionLink}>
              <span>{actionLabel}</span>
              <ArrowDownRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <Link href={actionHref} className={styles.hudActionLink}>
              <span>{actionLabel}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          )
        ) : null}
      </div>
    </motion.div>
  )
}

export default function CinematicPortraitStage({
  variant = 'dossier-hero',
  alt,
  priority = false,
  shouldAnimate = true,
  topTag,
  focalTag = 'p ≥ 0.95 // 35MM',
  railLabel = 'OPERATING MODEL · VELOCITY · EXPANSION',
  statusLabel,
  statusStrong,
  metrics,
  actionLabel,
  actionHref,
}: CinematicPortraitStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useHydratedReducedMotion()
  const motionEnabled = !reducedMotion && shouldAnimate
  const [srcIndex, setSrcIndex] = useState(0)
  const {
    rotateX,
    rotateY,
    graphX,
    graphY,
    hudX,
    hudY,
    streakX,
    portraitScale,
    streakOpacity,
    onPointerMove,
    onPointerLeave,
  } = useOpticalRig(stageRef, motionEnabled)

  const handleImageError = useCallback(() => {
    setSrcIndex((prev) => (prev < PORTRAIT_SOURCES.length - 1 ? prev + 1 : prev))
  }, [])

  return (
    <div
      ref={stageRef}
      className={styles.stageOuter}
      data-variant={variant}
      data-cinematic-portrait-stage={variant}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={styles.ambientHalo} aria-hidden="true" />

      <motion.div
        className={styles.card3d}
        style={{ rotateX, rotateY }}
      >
        <motion.div
          className={styles.graphPlane}
          style={{ x: graphX, y: graphY }}
          aria-hidden="true"
        />
        <div className={styles.rimPlane} aria-hidden="true" />

        <motion.div className={styles.portraitPlane} style={{ scale: portraitScale }}>
          <Image
            src={PORTRAIT_SOURCES[srcIndex]}
            alt={alt}
            width={960}
            height={1200}
            sizes={variant === 'dossier-hero' ? '(max-width: 1024px) 90vw, 448px' : '(max-width: 1024px) 90vw, 432px'}
            priority={priority}
            onError={handleImageError}
            className={styles.portraitImg}
          />
        </motion.div>

        <PortraitOpticalChrome
          railLabel={railLabel}
          streakX={streakX}
          streakOpacity={streakOpacity}
        />

        <PortraitTelemetryHud
          topTag={topTag}
          focalTag={focalTag}
          statusLabel={statusLabel}
          statusStrong={statusStrong}
          metrics={metrics}
          actionLabel={actionLabel}
          actionHref={actionHref}
          hudX={hudX}
          hudY={hudY}
        />
      </motion.div>
    </div>
  )
}

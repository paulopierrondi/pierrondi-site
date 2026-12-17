'use client'

import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import styles from './SectionScrollTransition.module.css'

export interface SectionScrollTransitionProps {
  id?: string
  index: string
  label: string
  telemetry?: string
  className?: string
  children: ReactNode
}

const RAIL_SPRING = { stiffness: 120, damping: 24, mass: 0.4 }

export default function SectionScrollTransition({
  id,
  index,
  label,
  telemetry = 'STATE // VERIFIED',
  className = '',
  children,
}: SectionScrollTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useHydratedReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 32%'],
  })

  const smooth = useSpring(scrollYProgress, RAIL_SPRING)
  const beamScaleX = useTransform(smooth, [0, 1], [0.08, 1])
  const bodyY = useTransform(smooth, [0, 1], [26, 0])
  const bodyScale = useTransform(smooth, [0, 1], [0.982, 1])
  const bodyOpacity = useTransform(smooth, [0, 0.75, 1], [0.32, 0.92, 1])

  return (
    <section id={id} ref={sectionRef} className={`${styles.chapter} ${className}`.trim()}>
      <div className={styles.rail} aria-hidden="true">
        <span className={styles.indexTag}>
          {`${index} // ${label}`}
        </span>
        <span className={styles.track}>
          <motion.span
            className={styles.beam}
            style={reducedMotion ? { scaleX: 1 } : { scaleX: beamScaleX }}
          />
        </span>
        <span className={styles.telemetry}>{telemetry}</span>
      </div>

      <motion.div
        className={styles.body}
        style={
          reducedMotion
            ? undefined
            : {
                y: bodyY,
                scale: bodyScale,
                opacity: bodyOpacity,
              }
        }
      >
        {children}
      </motion.div>
    </section>
  )
}

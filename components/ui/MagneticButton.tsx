'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import styles from './MagneticButton.module.css'

export type MagneticVariant = 'primary' | 'secondary' | 'ghost'

export interface MagneticButtonProps {
  children: ReactNode
  variant?: MagneticVariant
  href?: string
  external?: boolean
  download?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  ariaLabel?: string
  strength?: number
  dataAttr?: string
}

const OUTER_SPRING = { stiffness: 250, damping: 19, mass: 0.35 }
const INNER_SPRING = { stiffness: 290, damping: 21, mass: 0.28 }

export default function MagneticButton({
  children,
  variant = 'secondary',
  href,
  external,
  download,
  onClick,
  type = 'button',
  disabled,
  className = '',
  ariaLabel,
  strength = 0.28,
  dataAttr,
}: MagneticButtonProps) {
  const reducedMotion = useHydratedReducedMotion()
  const [coarsePointer, setCoarsePointer] = useState(false)
  const hostRef = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rawInnerX = useMotionValue(0)
  const rawInnerY = useMotionValue(0)

  const x = useSpring(rawX, OUTER_SPRING)
  const y = useSpring(rawY, OUTER_SPRING)
  const innerX = useSpring(rawInnerX, INNER_SPRING)
  const innerY = useSpring(rawInnerY, INNER_SPRING)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const sync = () => setCoarsePointer(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const canMagnetize = !reducedMotion && !coarsePointer && !disabled

  const handleMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const node = hostRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const relX = event.clientX - rect.left
      const relY = event.clientY - rect.top
      node.style.setProperty('--mx', `${relX.toFixed(1)}px`)
      node.style.setProperty('--my', `${relY.toFixed(1)}px`)

      if (!canMagnetize) return
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      rawX.set(dx * strength)
      rawY.set(dy * strength)
      rawInnerX.set(dx * strength * 0.55)
      rawInnerY.set(dy * strength * 0.55)
    },
    [canMagnetize, rawInnerX, rawInnerY, rawX, rawY, strength],
  )

  const handleLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
    rawInnerX.set(0)
    rawInnerY.set(0)
  }, [rawInnerX, rawInnerY, rawX, rawY])

  const classes = `${styles.magnetic} ${styles[variant]} ${className}`.trim()

  const content = (
    <>
      <span className={styles.spotlight} aria-hidden="true" />
      <motion.span className={styles.inner} style={canMagnetize ? { x: innerX, y: innerY } : undefined}>
        {children}
      </motion.span>
    </>
  )

  const isDirectAnchor =
    Boolean(href) &&
    (external || download || href!.startsWith('mailto:') || href!.startsWith('#') || href!.startsWith('http'))

  return (
    <motion.div
      ref={hostRef}
      style={canMagnetize ? { x, y, display: 'inline-flex' } : { display: 'inline-flex' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {href ? (
        isDirectAnchor ? (
          <a
            href={href}
            className={classes}
            aria-label={ariaLabel}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            download={download ? '' : undefined}
            onClick={onClick}
            data-magnetic={dataAttr}
          >
            {content}
          </a>
        ) : (
          <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick} data-magnetic={dataAttr}>
            {content}
          </Link>
        )
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
          data-magnetic={dataAttr}
        >
          {content}
        </button>
      )}
    </motion.div>
  )
}

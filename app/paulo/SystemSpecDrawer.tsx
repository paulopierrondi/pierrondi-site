'use client'

import { useEffect, useRef } from 'react'
import { ArrowUpRight, Download } from 'lucide-react'
import MagneticButton from '@/components/ui/MagneticButton'
import type { ShippedSystemItem } from './paulo-portfolio-data'
import styles from './SystemSpecDrawer.module.css'

export interface SystemSpecDrawerProps {
  system: ShippedSystemItem | null
  lang: 'en' | 'pt'
  onClose: () => void
  triggerEl: HTMLElement | null
}

export default function SystemSpecDrawer({
  system,
  lang,
  onClose,
  triggerEl,
}: SystemSpecDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!system) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerEl?.focus()
    }
  }, [onClose, system, triggerEl])

  if (!system) return null

  const isEn = lang === 'en'

  return (
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="system-blueprint-title"
        data-spec-drawer={system.id}
      >
        <header className={styles.header}>
          <div>
            <span className={styles.tag}>
              {system.tag} · {system.status}
            </span>
            <h3 id="system-blueprint-title" className={styles.title}>
              {system.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label={isEn ? 'Close technical blueprint' : 'Fechar especificação técnica'}
          >
            ESC
          </button>
        </header>

        <div className={styles.body}>
          <p className={styles.summary}>{system.summary}</p>
          <p className={styles.summary}>{system.mechanism}</p>

          <div>
            <p className={styles.sectionLabel}>
              {isEn ? 'DETERMINISTIC INVARIANTS & VERIFICATION' : 'INVARIANTES DETERMINÍSTICOS & VERIFICAÇÃO'}
            </p>
            <ul className={styles.invariants}>
              {system.blueprintInvariants.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className={styles.sectionLabel}>
              {isEn ? 'RUNTIME PIPELINE CONTRACT' : 'CONTRATO DO PIPELINE EM PRODUÇÃO'}
            </p>
            <pre className={styles.codeBlock}>{system.blueprintContract}</pre>
          </div>
        </div>

        <footer className={styles.footer}>
          {system.actions.map((action, idx) => (
            <MagneticButton
              key={action.href + action.label}
              href={action.href}
              external={action.external}
              download={action.download}
              variant={idx === 0 ? 'primary' : 'secondary'}
            >
              <span>{action.label}</span>
              {action.download ? <Download size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
            </MagneticButton>
          ))}
        </footer>
      </div>
    </div>
  )
}

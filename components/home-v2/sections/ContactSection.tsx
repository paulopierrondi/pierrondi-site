'use client'

import Link from 'next/link'
import { useState, useRef, useCallback } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import { COPY } from '../copy'
import type { Lang, SectionProps, SiteCopy } from '../types'
import { trackEvent } from '@/lib/analytics'
import { publicAnswerLinks } from '@/lib/seo/public-answer-links'
import styles from './ContactSection.module.css'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'
type ContactCopy = SiteCopy['contact']

function ContactDirectColumn({
  lang,
  copy,
  isInView,
  baseVariants,
}: {
  lang: Lang
  copy: ContactCopy
  isInView: boolean
  baseVariants: Variants
}) {
  const dossierHref = lang === 'pt' ? '/paulo' : '/en/paulo'
  return (
    <motion.div
      className={styles.column}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
    >
      <motion.div className={styles.terminalHeader} variants={baseVariants}>
        <span className={styles.prompt}>$</span>
        <span className={styles.command}>contact --init</span>
      </motion.div>

      <motion.h2 className={styles.title} variants={baseVariants}>
        <span className={styles.bracket}>[</span>
        {copy.heading}
        <span className={styles.bracket}>]</span>
      </motion.h2>

      <motion.p className={styles.intro} variants={baseVariants}>
        {copy.intro}
      </motion.p>

      <motion.a className={styles.whatsappCard} href={dossierHref} variants={baseVariants}>
        <span className={styles.whatsappHeader}>
          <span>{lang === 'pt' ? 'Dossiê executivo' : 'Executive engineering card'}</span>
          <span className={styles.whatsappStatus}>interactive</span>
        </span>
        <span className={styles.whatsappContent}>
          <span>
            <strong>{lang === 'pt' ? 'Arquitetura & Solvers ao Vivo' : 'Live Financial & Risk Solvers'}</strong>
            <small>{lang === 'pt' ? 'Runtimes determinísticos · Deixa OSS · JEV' : 'Deterministic runtimes · Deixa OSS · JEV'}</small>
          </span>
          <span className={styles.whatsappArrow} aria-hidden="true">→</span>
        </span>
        <span className={styles.whatsappAction}>{lang === 'pt' ? 'Abrir /paulo' : 'Open /card (/en/paulo)'}</span>
      </motion.a>

      <motion.div className={styles.emailCard} variants={baseVariants}>
        <div className={styles.emailCardHeader}>
          <span className={styles.emailCardLabel}>Email</span>
          <span className={styles.emailCardStatus}>online</span>
        </div>
        <a className={styles.emailLink} href={`mailto:${copy.email}`}>
          {copy.email}
        </a>
      </motion.div>

      <motion.div className={styles.socialLinks} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
        {copy.links.map((link) => (
          <motion.a
            key={link.href}
            className={styles.socialLink}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={baseVariants}
          >
            <span className={styles.socialPrompt}>$</span>
            <span>{link.label}</span>
            <span className={styles.socialArrow} aria-hidden="true">↗</span>
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  )
}

function ContactTerminalForm({
  copy,
  formStatus,
  onSubmit,
}: {
  copy: ContactCopy['form']
  formStatus: FormStatus
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
}) {
  const statusIcon = formStatus === 'success' ? '$' : '>'
  const busy = formStatus === 'submitting'

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <div className={styles.windowControls}>
          <span className={`${styles.control} ${styles.controlClose}`} aria-hidden="true" />
          <span className={`${styles.control} ${styles.controlMinimize}`} aria-hidden="true" />
          <span className={`${styles.control} ${styles.controlMaximize}`} aria-hidden="true" />
        </div>
        <span className={styles.formTitle}>send_message.sh</span>
      </div>

      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.fieldGroup}>
          <label htmlFor="nome" className={styles.label}>{copy.nameLabel}</label>
          <input id="nome" name="nome" type="text" className={styles.input} placeholder={copy.namePlaceholder} required disabled={busy} />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>{copy.emailLabel}</label>
          <input id="email" name="email" type="email" className={styles.input} placeholder={copy.emailPlaceholder} required disabled={busy} />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="mensagem" className={styles.label}>{copy.messageLabel}</label>
          <textarea id="mensagem" name="mensagem" rows={5} className={styles.textarea} placeholder={copy.messagePlaceholder} required disabled={busy} />
        </div>

        <input type="text" name="_gotcha" className={styles.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" />

        <button type="submit" className={styles.submitButton} disabled={busy}>
          {busy ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              <span>...</span>
            </>
          ) : (
            <>
              <span>$</span>
              <span>{copy.submitLabel}</span>
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>

        {formStatus === 'success' ? (
          <div className={`${styles.message} ${styles.successMessage}`} role="status" aria-live="polite">
            <span aria-hidden="true">{statusIcon}</span>
            <span>{copy.successMessage}</span>
          </div>
        ) : null}

        {formStatus === 'error' ? (
          <div className={`${styles.message} ${styles.errorMessage}`} role="alert" aria-live="assertive">
            <span aria-hidden="true">{statusIcon}</span>
            <span>{copy.errorMessage}</span>
          </div>
        ) : null}
      </form>
    </div>
  )
}

export default function ContactSection({ lang }: SectionProps) {
  const copy = COPY[lang].contact
  const containerRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useHydratedReducedMotion()
  const isInView = useInView(containerRef, { margin: '-12% 0px', once: true })
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')

  const baseVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.1 : 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const formVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.1 : 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  }

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (formStatus === 'submitting') return
      const form = event.currentTarget
      const formData = new FormData(form)
      const payload = {
        nome: String(formData.get('nome') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        mensagem: String(formData.get('mensagem') ?? '').trim(),
        _gotcha: String(formData.get('_gotcha') ?? '').trim(),
      }
      setFormStatus('submitting')
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        setFormStatus('success')
        trackEvent('Contact_Form_Submitted', { form: 'home_v2', language: lang })
        form.reset()
      } catch {
        setFormStatus('error')
        trackEvent('Contact_Form_Error', { form: 'home_v2', language: lang })
      }
    },
    [formStatus, lang],
  )

  return (
    <section ref={containerRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <ContactDirectColumn lang={lang} copy={copy} isInView={isInView} baseVariants={baseVariants} />
          <motion.div className={styles.column} initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={formVariants}>
            <ContactTerminalForm copy={copy.form} formStatus={formStatus} onSubmit={handleSubmit} />
          </motion.div>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerLine}>{copy.footer.line}</span>
          <nav className={styles.footerNav} aria-label={lang === 'pt' ? 'Navegação do rodapé' : 'Footer navigation'}>
            {copy.footer.nav.map((item) => (
              <a key={item.href} className={styles.footerNavLink} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <nav
          className={styles.footerInner}
          style={{ marginTop: 12, opacity: 0.72, fontSize: 11 }}
          aria-label={lang === 'pt' ? 'Respostas públicas' : 'Technical briefs'}
          data-home-answer-links
        >
          {publicAnswerLinks[lang].map((link) => (
            <Link key={link.href} className={styles.footerNavLink} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className={styles.footerNavLink} href={lang === 'pt' ? '/engajamento' : '/en/engajamento'}>
            {lang === 'pt' ? 'engajamento' : 'engagement'}
          </Link>
        </nav>
      </footer>
    </section>
  )
}

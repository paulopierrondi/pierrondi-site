'use client'

import { useMemo, useState } from 'react'
import styles from './EngineeringLabs.module.css'

interface JevScenario {
  id: string
  label: string
  task: string
  defaultConfidence: number
  blastRadius: 'read_only' | 'bounded_model' | 'workspace_write' | 'prod_mutation'
  cacheHitPct: number
  targetRoute: string
}

const SCENARIOS: JevScenario[] = [
  {
    id: 'signal-extract',
    label: 'Filing & Risk Signal Extract',
    task: 'Extract structured covenant & counterparty risk vectors from 140p filing',
    defaultConfidence: 0.93,
    blastRadius: 'read_only',
    cacheHitPct: 84,
    targetRoute: 'local_ollama_qwen_structured -> pydantic_validator',
  },
  {
    id: 'deal-reprice',
    label: 'Multi-Year Repricing Run',
    task: 'Reconcile 3-year contract extension against MTP floor & historical ledger',
    defaultConfidence: 0.88,
    blastRadius: 'bounded_model',
    cacheHitPct: 79,
    targetRoute: 'deterministic_solver -> frontier_audit_summary',
  },
  {
    id: 'schema-patch',
    label: 'Graph Schema Patch',
    task: 'Apply automated conformance fix across 1,240 FSDM financial graph nodes',
    defaultConfidence: 0.72,
    blastRadius: 'workspace_write',
    cacheHitPct: 76,
    targetRoute: 'advisory_hold -> snapshot_24h_gate',
  },
  {
    id: 'tail-drift',
    label: 'Ambiguous Prod Mutation',
    task: 'Unbounded production config write under partial context',
    defaultConfidence: 0.44,
    blastRadius: 'prod_mutation',
    cacheHitPct: 68,
    targetRoute: 'fail_closed -> deterministic_refusal',
  },
]

export default function JevProbabilisticRouterLab({ lang = 'en' }: { lang?: 'en' | 'pt' }) {
  const isEn = lang === 'en'
  const [scenarioId, setScenarioId] = useState('signal-extract')
  const [confidence, setConfidence] = useState(0.93)
  const [shaTampered, setShaTampered] = useState(false)

  const current = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]

  const selectScenario = (item: JevScenario) => {
    setScenarioId(item.id)
    setConfidence(item.defaultConfidence)
    setShaTampered(false)
  }

  const decision = useMemo(() => {
    if (shaTampered) {
      return {
        gate: 'FAIL_CLOSED // SHA256_MISMATCH',
        band: 'CRYPTO_BLOCK',
        tone: 'block' as const,
        route: 'halt_execution -> require_host_verified_manifest',
      }
    }
    if (current.blastRadius === 'prod_mutation' && confidence < 0.95) {
      return {
        gate: 'HUMAN_GATE_REQUIRED',
        band: 'HIGH_BLAST_RADIUS_HOLD',
        tone: 'block' as const,
        route: 'stage_proposal_only -> await_explicit_operator_signoff',
      }
    }
    if (confidence >= 0.85) {
      return {
        gate: 'EXECUTE_BOUNDED',
        band: 'BAND_A (>= 0.85)',
        tone: 'pass' as const,
        route: current.targetRoute,
      }
    }
    if (confidence >= 0.6) {
      return {
        gate: 'ADVISORY_HOLD',
        band: 'BAND_B (0.60 - 0.84)',
        tone: 'hold' as const,
        route: 'hold_mutation -> escalate_typed_diff_for_review',
      }
    }
    return {
      gate: 'DETERMINISTIC_FALLBACK',
      band: 'BAND_C (< 0.60)',
      tone: 'block' as const,
      route: 'bypass_llm -> run_rule_engine_only',
    }
  }, [confidence, current.blastRadius, current.targetRoute, shaTampered])

  const badgeClass =
    decision.tone === 'pass'
      ? styles.badgePass
      : decision.tone === 'hold'
        ? styles.badgeHold
        : styles.badgeBlock

  return (
    <article className={styles.labCard} data-lab="jev-probabilistic-router">
      <div className={styles.labTop}>
        <span className={styles.kicker}>
          {isEn ? 'LIVE LAB 02 // JEV PROBABILISTIC ROUTER & RISK GATES' : 'LAB VIVO 02 // ROUTER PROBABILÍSTICO JEV & GATES DE RISCO'}
        </span>
        <span className={`${styles.badge} ${badgeClass}`}>{decision.gate}</span>
      </div>

      <h3 className={styles.labTitle}>
        {isEn
          ? 'Expected-value routing & fail-closed boundaries around LLMs'
          : 'Roteamento por valor esperado e fronteiras fail-closed ao redor de LLMs'}
      </h3>
      <p className={styles.labSub}>
        {isEn
          ? 'Test how my control plane gates 60+ agents: confidence bands, blast-radius classification, prefix-cache compression, and SHA-256 context attestation.'
          : 'Teste como meu control plane governa 60+ agentes: bandas de confiança, raio de impacto, prefix cache e atestação SHA-256.'}
      </p>

      <div className={styles.presetRow} role="group" aria-label="JEV routing scenarios">
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectScenario(item)}
            className={`${styles.presetBtn} ${scenarioId === item.id ? styles.presetBtnActive : ''}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.toggleRow}>
        <label className={styles.controlField} style={{ flex: '1 1 240px' }}>
          <span className={styles.controlLabel}>
            <span>{isEn ? 'Posterior Confidence (p)' : 'Confiança Posterior (p)'}</span>
            <strong>{confidence.toFixed(2)}</strong>
          </span>
          <input
            type="range"
            min={0.25}
            max={0.99}
            step={0.01}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
            className={styles.slider}
            aria-label="Posterior model confidence"
          />
        </label>

        <button
          type="button"
          onClick={() => setShaTampered((prev) => !prev)}
          aria-pressed={shaTampered}
          className={`${styles.tamperBtn} ${shaTampered ? styles.tamperBtnActive : ''}`}
        >
          {shaTampered
            ? isEn
              ? 'SHA-256 Drift: SIMULATED (Blocked)'
              : 'Drift SHA-256: SIMULADO (Bloqueado)'
            : isEn
              ? 'Simulate SHA-256 Context Tamper'
              : 'Simular Violação SHA-256'}
        </button>
      </div>

      <div className={styles.metricsStrip}>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Decision Band' : 'Banda'}</span>
          <span className={styles.metricVal}>{decision.band}</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Blast Radius' : 'Raio de Impacto'}</span>
          <span className={styles.metricVal}>{current.blastRadius}</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Prefix Cache Hit' : 'Hit Prefix Cache'}</span>
          <span className={styles.metricVal}>{current.cacheHitPct}%</span>
        </div>
      </div>

      <pre className={styles.codeOutput}>
        {JSON.stringify(
          {
            task: current.task,
            manifest_sha256: shaTampered ? 'TAMPER_DETECTED_0xDEAD' : 'a425c27fc164...cb86 (host_verified)',
            confidence_p: Number(confidence.toFixed(2)),
            verdict: decision.gate,
            execution_pipe: decision.route,
          },
          null,
          2,
        )}
      </pre>
    </article>
  )
}

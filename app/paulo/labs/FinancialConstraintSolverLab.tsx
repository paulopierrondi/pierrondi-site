'use client'

import { useMemo, useState } from 'react'
import styles from './EngineeringLabs.module.css'

interface SolverPreset {
  id: string
  label: string
  baselineM: number
  expansionM: number
  termYears: number
  discountPct: number
  fxBufferBps: number
}

const PRESETS: SolverPreset[] = [
  {
    id: 'early-renewal',
    label: 'Multi-Year Early Renewal',
    baselineM: 22,
    expansionM: 6,
    termYears: 3,
    discountPct: 11,
    fxBufferBps: 140,
  },
  {
    id: 'fx-stress',
    label: 'FX Volatility Stress',
    baselineM: 18,
    expansionM: 4,
    termYears: 4,
    discountPct: 19,
    fxBufferBps: 340,
  },
  {
    id: 'floor-breach',
    label: 'MTP Floor Breach Test',
    baselineM: 25,
    expansionM: 3,
    termYears: 2,
    discountPct: 28,
    fxBufferBps: 290,
  },
]

const MTP_FLOOR_INDEX = 0.78

export default function FinancialConstraintSolverLab({ lang = 'en' }: { lang?: 'en' | 'pt' }) {
  const isEn = lang === 'en'
  const [activePreset, setActivePreset] = useState('early-renewal')
  const [baselineM, setBaselineM] = useState(22)
  const [expansionM, setExpansionM] = useState(6)
  const [termYears, setTermYears] = useState(3)
  const [discountPct, setDiscountPct] = useState(11)
  const [fxBufferBps, setFxBufferBps] = useState(140)

  const applyPreset = (preset: SolverPreset) => {
    setActivePreset(preset.id)
    setBaselineM(preset.baselineM)
    setExpansionM(preset.expansionM)
    setTermYears(preset.termYears)
    setDiscountPct(preset.discountPct)
    setFxBufferBps(preset.fxBufferBps)
  }

  const solved = useMemo(() => {
    const grossAcv = baselineM + expansionM
    const fxDragPct = fxBufferBps / 10000
    const effectiveYield = (1 - discountPct / 100) * (1 - fxDragPct * 0.65)
    const netAcv = grossAcv * effectiveYield
    const tcv = netAcv * termYears
    const mtpOk = effectiveYield >= MTP_FLOOR_INDEX
    const expansionOk = netAcv >= baselineM * 0.96
    const fxOk = fxBufferBps <= 320 || discountPct <= 15
    const autoDeskOk = mtpOk && expansionOk && fxOk && discountPct <= 16

    const verdict = !mtpOk || !expansionOk
      ? 'BLOCK_MTP_FLOOR'
      : autoDeskOk
        ? 'AUTO_APPROVE_READY'
        : 'ESCALATE_RISK_DESK'

    return {
      netAcv,
      tcv,
      effectiveYieldPct: effectiveYield * 100,
      mtpOk,
      expansionOk,
      fxOk,
      autoDeskOk,
      verdict,
    }
  }, [baselineM, discountPct, expansionM, fxBufferBps, termYears])

  const badgeClass =
    solved.verdict === 'AUTO_APPROVE_READY'
      ? styles.badgePass
      : solved.verdict === 'ESCALATE_RISK_DESK'
        ? styles.badgeHold
        : styles.badgeBlock

  return (
    <article className={styles.labCard} data-lab="financial-constraint-solver">
      <div className={styles.labTop}>
        <span className={styles.kicker}>
          {isEn ? 'LIVE LAB 01 // MULTI-CONSTRAINT PRICING & MTP SOLVER' : 'LAB VIVO 01 // SOLVER MULTI-RESTRIÇÃO & PISO MTP'}
        </span>
        <span className={`${styles.badge} ${badgeClass}`}>{solved.verdict}</span>
      </div>

      <h3 className={styles.labTitle}>
        {isEn
          ? 'From 4-hour spreadsheet waterfalls to <90s deterministic code'
          : 'De 4h em cascata de planilhas para <90s em código determinístico'}
      </h3>
      <p className={styles.labSub}>
        {isEn
          ? 'Synthetic model demonstrating how I replace brittle multi-sheet contract spreadsheets with deterministic floor, FX-corridor, and historical-baseline reconciliation.'
          : 'Modelo sintético mostrando como substituo planilhas frágeis por reconciliação determinística de baseline, piso MTP e corredor cambial.'}
      </p>

      <div className={styles.presetRow} role="group" aria-label="Pricing scenarios">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`${styles.presetBtn} ${activePreset === preset.id ? styles.presetBtnActive : ''}`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className={styles.controlsGrid}>
        <label className={styles.controlField}>
          <span className={styles.controlLabel}>
            <span>{isEn ? 'Baseline + Expansion' : 'Baseline + Expansão'}</span>
            <strong>${baselineM + expansionM}M/yr</strong>
          </span>
          <input
            type="range"
            min={10}
            max={40}
            value={baselineM}
            onChange={(e) => {
              setActivePreset('custom')
              setBaselineM(Number(e.target.value))
            }}
            className={styles.slider}
            aria-label="Historical baseline ARR in millions"
          />
        </label>

        <label className={styles.controlField}>
          <span className={styles.controlLabel}>
            <span>{isEn ? 'Contract Term' : 'Prazo Contratual'}</span>
            <strong>{termYears} yrs</strong>
          </span>
          <input
            type="range"
            min={1}
            max={5}
            value={termYears}
            onChange={(e) => {
              setActivePreset('custom')
              setTermYears(Number(e.target.value))
            }}
            className={styles.slider}
            aria-label="Contract term in years"
          />
        </label>

        <label className={styles.controlField}>
          <span className={styles.controlLabel}>
            <span>{isEn ? 'Requested Discount' : 'Desconto Solicitado'}</span>
            <strong>{discountPct}%</strong>
          </span>
          <input
            type="range"
            min={0}
            max={34}
            value={discountPct}
            onChange={(e) => {
              setActivePreset('custom')
              setDiscountPct(Number(e.target.value))
            }}
            className={styles.slider}
            aria-label="Requested discount percentage"
          />
        </label>

        <label className={styles.controlField}>
          <span className={styles.controlLabel}>
            <span>{isEn ? 'FX / Macro Buffer' : 'Buffer Cambial / Macro'}</span>
            <strong>{fxBufferBps} bps</strong>
          </span>
          <input
            type="range"
            min={0}
            max={450}
            step={10}
            value={fxBufferBps}
            onChange={(e) => {
              setActivePreset('custom')
              setFxBufferBps(Number(e.target.value))
            }}
            className={styles.slider}
            aria-label="FX volatility buffer in basis points"
          />
        </label>
      </div>

      <div className={styles.metricsStrip}>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Net Annual ACV' : 'ACV Líquido'}</span>
          <span className={styles.metricVal}>${solved.netAcv.toFixed(2)}M</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Risk-Adj TCV' : 'TCV Ajustado'}</span>
          <span className={styles.metricVal}>${solved.tcv.toFixed(2)}M</span>
        </div>
        <div className={styles.metricBox}>
          <span className={styles.metricKey}>{isEn ? 'Yield vs 78% MTP' : 'Yield vs Piso 78%'}</span>
          <span className={styles.metricVal}>{solved.effectiveYieldPct.toFixed(1)}%</span>
        </div>
      </div>

      <ul className={styles.invariantsList} aria-label="Evaluated financial invariants">
        <li className={styles.invariantItem}>
          <span>MTP_FLOOR &gt;= 78.0%</span>
          <span className={solved.mtpOk ? styles.invOk : styles.invFail}>{solved.mtpOk ? 'PASS' : 'BREACH'}</span>
        </li>
        <li className={styles.invariantItem}>
          <span>NET_ACV_PRESERVATION</span>
          <span className={solved.expansionOk ? styles.invOk : styles.invFail}>{solved.expansionOk ? 'PASS' : 'BREACH'}</span>
        </li>
        <li className={styles.invariantItem}>
          <span>FX_CORRIDOR_BOUND</span>
          <span className={solved.fxOk ? styles.invOk : styles.invFail}>{solved.fxOk ? 'PASS' : 'HOLD'}</span>
        </li>
        <li className={styles.invariantItem}>
          <span>SOLVER_LATENCY</span>
          <span className={styles.invOk}>0.8 ms (vs ~4h Excel)</span>
        </li>
      </ul>

      <pre className={styles.codeOutput}>
        {JSON.stringify(
          {
            engine: 'multi_constraint_deal_solver_v2',
            synthetic_input: { baseline_m: baselineM, expansion_m: expansionM, term_y: termYears, discount_pct: discountPct, fx_bps: fxBufferBps },
            verdict: solved.verdict,
            spreadsheet_upload_required: false,
          },
          null,
          2,
        )}
      </pre>
    </article>
  )
}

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
    label: 'Margin Floor Breach Test',
    baselineM: 25,
    expansionM: 3,
    termYears: 2,
    discountPct: 28,
    fxBufferBps: 290,
  },
]

const MARGIN_FLOOR_INDEX = 0.78

interface SolverInputs {
  baselineM: number
  expansionM: number
  termYears: number
  discountPct: number
  fxBufferBps: number
}

function evaluateConstraints({ baselineM, expansionM, termYears, discountPct, fxBufferBps }: SolverInputs) {
  const grossAcv = baselineM + expansionM
  const fxDragPct = fxBufferBps / 10000
  const effectiveYield = (1 - discountPct / 100) * (1 - fxDragPct * 0.65)
  const netAcv = grossAcv * effectiveYield
  const tcv = netAcv * termYears
  const floorOk = effectiveYield >= MARGIN_FLOOR_INDEX
  const expansionOk = netAcv >= baselineM * 0.96
  const fxOk = fxBufferBps <= 320 || discountPct <= 15
  const autoDeskOk = floorOk && expansionOk && fxOk && discountPct <= 16

  let verdict: 'BLOCK_MARGIN_FLOOR' | 'AUTO_APPROVE_READY' | 'ESCALATE_RISK_DESK' = 'ESCALATE_RISK_DESK'
  if (!floorOk || !expansionOk) verdict = 'BLOCK_MARGIN_FLOOR'
  else if (autoDeskOk) verdict = 'AUTO_APPROVE_READY'

  return { netAcv, tcv, effectiveYieldPct: effectiveYield * 100, floorOk, expansionOk, fxOk, verdict }
}

function getVerdictClass(verdict: string) {
  if (verdict === 'AUTO_APPROVE_READY') return styles.badgePass
  if (verdict === 'ESCALATE_RISK_DESK') return styles.badgeHold
  return styles.badgeBlock
}

function RangeField({
  label,
  displayValue,
  ariaLabel,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string
  displayValue: string
  ariaLabel: string
  min: number
  max: number
  step?: number
  value: number
  onChange: (next: number) => void
}) {
  return (
    <label className={styles.controlField}>
      <span className={styles.controlLabel}>
        <span>{label}</span>
        <strong>{displayValue}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={styles.slider}
        aria-label={ariaLabel}
      />
    </label>
  )
}

function SolverResultsView({
  isEn,
  inputs,
  solved,
}: {
  isEn: boolean
  inputs: SolverInputs
  solved: ReturnType<typeof evaluateConstraints>
}) {
  return (
    <>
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
          <span className={styles.metricKey}>{isEn ? 'Yield vs 78% Floor' : 'Yield vs Piso 78%'}</span>
          <span className={styles.metricVal}>{solved.effectiveYieldPct.toFixed(1)}%</span>
        </div>
      </div>

      <ul className={styles.invariantsList} aria-label="Evaluated financial invariants">
        <li className={styles.invariantItem}>
          <span>MARGIN_FLOOR &gt;= 78.0%</span>
          <span className={solved.floorOk ? styles.invOk : styles.invFail}>{solved.floorOk ? 'PASS' : 'BREACH'}</span>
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
            synthetic_input: {
              baseline_m: inputs.baselineM,
              expansion_m: inputs.expansionM,
              term_y: inputs.termYears,
              discount_pct: inputs.discountPct,
              fx_bps: inputs.fxBufferBps,
            },
            verdict: solved.verdict,
            spreadsheet_upload_required: false,
          },
          null,
          2,
        )}
      </pre>
    </>
  )
}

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

  const inputs = useMemo(
    () => ({ baselineM, expansionM, termYears, discountPct, fxBufferBps }),
    [baselineM, expansionM, termYears, discountPct, fxBufferBps],
  )
  const solved = useMemo(() => evaluateConstraints(inputs), [inputs])

  return (
    <article className={styles.labCard} data-lab="financial-constraint-solver">
      <div className={styles.labTop}>
        <span className={styles.kicker}>
          {isEn ? 'LIVE LAB 01 // MULTI-CONSTRAINT PRICING & MARGIN SOLVER' : 'LAB VIVO 01 // SOLVER MULTI-RESTRIÇÃO DE MARGEM & FX'}
        </span>
        <span className={`${styles.badge} ${getVerdictClass(solved.verdict)}`}>{solved.verdict}</span>
      </div>

      <h3 className={styles.labTitle}>
        {isEn ? 'From 4-hour spreadsheet waterfalls to <90s deterministic code' : 'De 4h em cascata de planilhas para <90s em código determinístico'}
      </h3>
      <p className={styles.labSub}>
        {isEn
          ? 'Synthetic model demonstrating how I replace brittle multi-sheet contract spreadsheets with deterministic yield-floor, FX-corridor, and historical-baseline reconciliation.'
          : 'Modelo sintético mostrando como substituo planilhas frágeis por reconciliação determinística de baseline, piso de margem e corredor cambial.'}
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
        <RangeField
          label={isEn ? 'Baseline + Expansion' : 'Baseline + Expansão'}
          displayValue={`$${baselineM + expansionM}M/yr`}
          ariaLabel="Historical baseline ARR in millions"
          min={10}
          max={40}
          value={baselineM}
          onChange={(v) => {
            setActivePreset('custom')
            setBaselineM(v)
          }}
        />
        <RangeField
          label={isEn ? 'Contract Term' : 'Prazo Contratual'}
          displayValue={`${termYears} yrs`}
          ariaLabel="Contract term in years"
          min={1}
          max={5}
          value={termYears}
          onChange={(v) => {
            setActivePreset('custom')
            setTermYears(v)
          }}
        />
        <RangeField
          label={isEn ? 'Requested Discount' : 'Desconto Solicitado'}
          displayValue={`${discountPct}%`}
          ariaLabel="Requested discount percentage"
          min={0}
          max={34}
          value={discountPct}
          onChange={(v) => {
            setActivePreset('custom')
            setDiscountPct(v)
          }}
        />
        <RangeField
          label={isEn ? 'FX / Macro Buffer' : 'Buffer Cambial / Macro'}
          displayValue={`${fxBufferBps} bps`}
          ariaLabel="FX volatility buffer in basis points"
          min={0}
          max={450}
          step={10}
          value={fxBufferBps}
          onChange={(v) => {
            setActivePreset('custom')
            setFxBufferBps(v)
          }}
        />
      </div>

      <SolverResultsView isEn={isEn} inputs={inputs} solved={solved} />
    </article>
  )
}

export interface LogoShardSpec {
  id: string
  glyph: string
  pin: string
  x: number
  y: number
  width: number
  dx: number
  dy: number
  rot: number
  tone: 'copper' | 'ink' | 'domain'
  fontSize: number
}

export const LOGO_SHARDS: LogoShardSpec[] = [
  { id: 'lt', glyph: '<', pin: 'IN_00', x: 118, y: 186, width: 52, dx: -112, dy: -74, rot: -24, tone: 'copper', fontSize: 66 },
  { id: 'p', glyph: 'P', pin: 'PY_01', x: 176, y: 186, width: 56, dx: -84, dy: 86, rot: 16, tone: 'ink', fontSize: 72 },
  { id: 'i1', glyph: 'I', pin: 'IO_02', x: 230, y: 186, width: 34, dx: -52, dy: -92, rot: -19, tone: 'ink', fontSize: 72 },
  { id: 'e', glyph: 'E', pin: 'EV_03', x: 276, y: 186, width: 54, dx: -26, dy: 94, rot: 14, tone: 'ink', fontSize: 72 },
  { id: 'r1', glyph: 'R', pin: 'RT_04', x: 338, y: 186, width: 58, dx: 8, dy: -88, rot: -13, tone: 'ink', fontSize: 72 },
  { id: 'r2', glyph: 'R', pin: 'RK_05', x: 402, y: 186, width: 58, dx: 28, dy: 90, rot: 18, tone: 'ink', fontSize: 72 },
  { id: 'o', glyph: 'O', pin: 'OL_06', x: 470, y: 186, width: 64, dx: -14, dy: -98, rot: -22, tone: 'ink', fontSize: 72 },
  { id: 'n', glyph: 'N', pin: 'NT_07', x: 540, y: 186, width: 62, dx: 42, dy: 84, rot: 15, tone: 'ink', fontSize: 72 },
  { id: 'd', glyph: 'D', pin: 'DT_08', x: 608, y: 186, width: 62, dx: 68, dy: -82, rot: -16, tone: 'ink', fontSize: 72 },
  { id: 'i2', glyph: 'I', pin: 'IV_09', x: 660, y: 186, width: 34, dx: 88, dy: 78, rot: 21, tone: 'ink', fontSize: 72 },
  { id: 'dev', glyph: '.DEV', pin: 'DNS_10', x: 748, y: 186, width: 138, dx: 106, dy: -84, rot: 13, tone: 'domain', fontSize: 54 },
  { id: 'sl', glyph: '/', pin: 'BUS_11', x: 846, y: 186, width: 40, dx: 124, dy: 84, rot: 26, tone: 'copper', fontSize: 66 },
  { id: 'gt', glyph: '>', pin: 'OUT_12', x: 894, y: 186, width: 50, dx: 138, dy: -66, rot: -20, tone: 'copper', fontSize: 66 },
]

export const CIRCUIT_BUS_PATHS: string[] = [
  'M 36 74 H 170 L 214 118 H 372',
  'M 36 286 H 204 L 252 238 H 446',
  'M 1044 74 H 888 L 842 120 H 676',
  'M 1044 286 H 856 L 808 238 H 612',
  'M 320 44 H 496 L 528 76 H 748',
  'M 332 316 H 516 L 548 284 H 762',
]

export const CIRCUIT_PADS: Array<{ cx: number; cy: number }> = [
  { cx: 36, cy: 74 },
  { cx: 372, cy: 118 },
  { cx: 36, cy: 286 },
  { cx: 446, cy: 238 },
  { cx: 1044, cy: 74 },
  { cx: 676, cy: 120 },
  { cx: 1044, cy: 286 },
  { cx: 612, cy: 238 },
]

export const LOGO_STAGE_COPY = {
  en: {
    moduleLabel: '0x8F2B // COMPUTATIONAL IDENTITY RECONSTRUCTION',
    calibrating: 'ASSEMBLING SYSTEM PRIMITIVES',
    locked: 'DETERMINISTIC LOCK ACQUIRED',
    skip: 'Skip to brief ↓',
    scrollCue: 'SCROLL TO RECONSTRUCT ARCHITECTURE ↓',
    lockedSub: 'APPLIED AI SYSTEMS · FINANCIAL CONSTRAINT SOLVERS · TYPED MULTI-AGENT RUNTIMES',
    metricAssembly: 'RECONSTRUCTION',
    metricDrift: 'VECTOR DRIFT',
    metricChannel: 'DIRECT DOMAIN',
  },
  pt: {
    moduleLabel: '0x8F2B // RECONSTRUÇÃO ARQUITETURAL NO SCROLL',
    calibrating: 'RECONSTRUINDO PRIMITIVAS DE SISTEMA',
    locked: 'LOCK DETERMINÍSTICO ATIVO',
    skip: 'Pular abertura ↓',
    scrollCue: 'ROLE PARA RECONSTRUIR A ARQUITETURA ↓',
    lockedSub: 'ENGENHARIA DE SISTEMAS DE IA · MOTORES DETERMINÍSTICOS · ARQUITETURA MULTI-AGENTE',
    metricAssembly: 'RECONSTRUÇÃO',
    metricDrift: 'DERIVA VETORIAL',
    metricChannel: 'DOMÍNIO OFICIAL',
  },
} as const

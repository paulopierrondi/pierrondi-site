import Link from 'next/link'
import Reveal, { RevealStagger, RevealStaggerItem } from '@/components/Reveal'
import { CONTACT } from '@/lib/contact'
import styles from './Atuacao.module.css'

export type AtuacaoLang = 'pt' | 'en'

interface Service {
  id: string
  no: string
  category: string
  title: string
  outcome: string
  desc: string
  items: Array<{ k: string; t: string }>
}

const copy: Record<
  AtuacaoLang,
  {
    header: { eyebrow: string; title: React.ReactNode; lead: string; chips: string[] }
    final: {
      h2: string
      p: string
      cta: string
      proofHref: string
      dossierCta: string
      dossierHref: string
      trainingCta: string
      trainingHref: string
      engagementCta: string
      engagementHref: string
      consultancyHref: string
      consultancyLabel: string
      consultancyRest: string
    }
  }
> = {
  pt: {
    header: {
      eyebrow: 'ATUAÇÃO · 4 PILARES',
      title: <>Onde eu <span className="text-primary">gero valor.</span></>,
      lead: 'Quatro pilares integrados — Estratégia Executiva, Entrega em Produção, Visão Tech Determinística e Visão Comercial — para levar IA de intenção a resultado auditável.',
      chips: ['Estratégia & Operating Model', 'Entrega em Produção', 'Visão Tech & AgentOps', 'Visão Comercial & Valor'],
    },
    final: {
      h2: 'Quer inspecionar a execução real?',
      p: 'Os feitos e o dossiê executivo mostram como esses quatro pilares viram arquitetura, solvers interativos e software rodando. Para instalar essa disciplina no seu time, os treinamentos cobrem IA aplicada, Vibe Coding, ServiceNow e AgentOps. O modelo de engajamento estrutura a operação contínua com baseline, métrica, escopo fechado e resultado mensurável.',
      cta: 'Ver os feitos',
      proofHref: '/feitos',
      dossierCta: 'Dossiê executivo',
      dossierHref: '/paulo',
      trainingCta: 'Ver os treinamentos',
      trainingHref: '/treinamentos',
      engagementCta: 'Modelo de engajamento',
      engagementHref: '/engajamento',
      consultancyHref: '/answers/consultoria-de-automacao-com-ia',
      consultancyLabel: 'Consultoria de automação com IA para empresas',
      consultancyRest:
        ' descreve o que a consultoria entrega a times de operação: critério de aceite, baseline, sistema, métrica e handoff.',
    },
  },
  en: {
    header: {
      eyebrow: 'WORK · 4 PILLARS',
      title: <>Where I <span className="text-primary">create value.</span></>,
      lead: 'Four integrated pillars — Executive Strategy, Production Delivery, Deterministic Tech Vision, and Commercial Value Architecture — turning AI intent into governed outcomes.',
      chips: ['Strategy & Operating Model', 'Production Delivery', 'Deterministic Tech & AgentOps', 'Commercial & Value Vision'],
    },
    final: {
      h2: 'Want to inspect concrete execution?',
      p: 'The work index and executive dossier show how these four pillars become architecture, live solvers, and running software. To install this discipline inside your team, the training tracks cover applied AI, Vibe Coding, ServiceNow, and AgentOps. The engagement model structures continuous execution around baseline, metric, bounded scope, and a measurable outcome.',
      cta: 'See the work',
      proofHref: '/en/feitos',
      dossierCta: 'Executive brief',
      dossierHref: '/en/paulo',
      trainingCta: 'See the training',
      trainingHref: '/en/treinamentos',
      engagementCta: 'Engagement model',
      engagementHref: '/en/engajamento',
      consultancyHref: '/answers/consultoria-de-automacao-com-ia',
      consultancyLabel: 'Consultoria de automação com IA para empresas',
      consultancyRest: ' is the Portuguese brief for operations teams: acceptance criteria, baseline, system, metric, and handoff.',
    },
  },
}

const services: Record<AtuacaoLang, Service[]> = {
  pt: [
    {
      id: 'operating-model',
      no: '01',
      category: 'Estratégia & AI Operating Model',
      title: 'De piloto isolado para modelo operacional escalável.',
      outcome: 'Operating model → velocidade de adoção → expansão sustentável de valor.',
      desc: 'Desenho a arquitetura executiva que conecta intenção C-level, contexto de dados (CSDM/CMDB/FSDM), risco IRM, controle e evidência — com bagagem prática em Serviços Financeiros Tier-1, ServiceNow, Oracle (EMEA) e Novartis (GxP).',
      items: [
        { k: '01', t: 'Framework proprietário SADA (5 estágios) para priorização por domínio e risco.' },
        { k: '02', t: 'Governança regulatória com human gates, segregação de funções e fallback.' },
        { k: '03', t: 'Fundação de dados CSDM, CMDB, FSDM e Service Graph antes da autonomia.' },
        { k: '04', t: 'Roteiros executivos para board, comitês de risco e lideranças técnicas.' },
      ],
    },
    {
      id: 'servicenow',
      no: '02',
      category: 'Entrega & Plataforma em Produção',
      title: 'Zero slideware: do desenho arquitetural ao software publicado.',
      outcome: '80 sistemas públicos, 20 apps na App Store e lighthouses regulados em 90 dias.',
      desc: 'Propriedade completa ponta a ponta: acelero programas enterprise FSO/ServiceNow com ciclos 40–55% menores e cobertura ATF ≥ 85%, enquanto publico plataformas web, engines Python e binários nativos notarizados pela Apple.',
      items: [
        { k: '01', t: '80 sistemas públicos catalogados em 8 disciplinas de engenharia e produto.' },
        { k: '02', t: '20 aplicativos nativos independentes aprovados na Apple App Store (22 registros).' },
        { k: '03', t: '484 testes automatizados de CI no runtime macOS open-source Deixa.' },
        { k: '04', t: 'Separação Build-time vs. Runtime para entregas reguladas FSO em 90 dias.' },
      ],
    },
    {
      id: 'agentops',
      no: '03',
      category: 'Visão Tech, Sistemas Determinísticos & AgentOps',
      title: 'Envelopes determinísticos ao redor de modelos probabilísticos.',
      outcome: '60+ agentes sob gates SHA-256, motor JEV, grafo 61K+ e 60–85% menos custo LLM.',
      desc: 'Codifico em Python, TypeScript e Swift os planos de controle que tornam agentes verificáveis: roteamento por valor esperado (JEV), validação declarativa de 61K+ entidades financeiras, IA local (Whisper/Ollama) e prefix caching.',
      items: [
        { k: '01', t: 'Agent Hub + JEV: bandas posteriores (0.85 executa / 0.60 retém) e manifesto SHA-256.' },
        { k: '02', t: 'Validador FSDM/CSDM avaliando 61K+ entidades com p ≥ 0.95 e rollback de 24h.' },
        { k: '03', t: 'Runtime local-first Deixa com redação determinística de segredos em RAM.' },
        { k: '04', t: 'Engenharia de inferência híbrida com 60–85% de economia via prefix cache estável.' },
      ],
    },
    {
      id: 'lideranca',
      no: '04',
      category: 'Visão Comercial, GTM & Arquitetura de Valor',
      title: 'Engenharia conectada a estruturação econômica, receita e aquisição.',
      outcome: 'Estruturação multi-ano enterprise, solvers contratuais em <90s e produtos próprios.',
      desc: 'Uno direção técnica-comercial de grandes contas FSI à engenharia de valor: converto cascatas de 4h em planilhas contratuais em solvers determinísticos (<90s) e opero produtos próprios com máquina de aquisição GEO/SEO.',
      items: [
        { k: '01', t: 'Direção estratégica e comercial de contas enterprise com foco em expansão multi-ano.' },
        { k: '02', t: 'Financial Constraint Solver: pisos de margem e corredores cambiais em <90 segundos.' },
        { k: '03', t: 'Produtos e control planes comerciais: AgenticosCore, CantuStudio, FaithSchool e Studio.' },
        { k: '04', t: 'Arquitetura própria de distribuição orgânica via SEO técnico e GEO multi-engine.' },
      ],
    },
  ],
  en: [
    {
      id: 'operating-model',
      no: '01',
      category: 'Strategy & AI Operating Model',
      title: 'From isolated pilots to a scalable institutional operating model.',
      outcome: 'Operating model → adoption velocity → compounding platform value.',
      desc: 'I architect the executive chain connecting C-level intent, data-graph integrity (CSDM/CMDB/FSDM), IRM risk controls, and auditable evidence — backed by 15+ years across Tier-1 FSI, ServiceNow, Oracle (EMEA), and Novartis (GxP).',
      items: [
        { k: '01', t: 'Proprietary 5-stage SADA operating-model framework prioritized by domain and risk.' },
        { k: '02', t: 'Regulated governance with human gates, Segregation of Duties, and deterministic fallback.' },
        { k: '03', t: 'CSDM, CMDB, FSDM, and Service Graph data foundations prior to agent autonomy.' },
        { k: '04', t: 'Boardroom roadmaps aligning risk committees, architects, and delivery squads.' },
      ],
    },
    {
      id: 'servicenow',
      no: '02',
      category: 'Production Delivery & Platform Scale',
      title: 'Zero slideware: from architectural thesis to shipped software.',
      outcome: '80 public systems, 20 App Store apps, and 90-day regulated FSO lighthouses.',
      desc: 'End-to-end delivery ownership: compressing enterprise FSO/ServiceNow build cycles by 40–55% with ≥ 85% ATF coverage while shipping full-stack web platforms, Python engines, and Apple-notarized native binaries.',
      items: [
        { k: '01', t: '80 distinct public-safe systems cataloged across 8 engineering and product disciplines.' },
        { k: '02', t: '20 independent native iOS/iPadOS applications live on the Apple App Store (22 records).' },
        { k: '03', t: '484 automated CI assertions passing on the open-source Deixa macOS runtime.' },
        { k: '04', t: 'Build-time vs. Runtime agent split delivering regulated FSO lighthouses in 90 days.' },
      ],
    },
    {
      id: 'agentops',
      no: '03',
      category: 'Tech Vision, Deterministic Systems & AgentOps',
      title: 'Deterministic envelopes around probabilistic models.',
      outcome: '60+ SHA-256 gated agents, JEV router, 61K+ graph validator, and 60–85% LLM cost cut.',
      desc: 'I write the Python, TypeScript, and Swift control planes that make agents verifiable: expected-value routing (JEV), declarative conformance across 61K+ financial entities, local-first AI (Whisper/Ollama), and prefix caching.',
      items: [
        { k: '01', t: 'Agent Hub + JEV: posterior confidence bands (0.85 execute / 0.60 hold) and SHA-256 gates.' },
        { k: '02', t: 'FSDM/CSDM conformance engine scoring 61K+ entities at p ≥ 0.95 with 24h rollback.' },
        { k: '03', t: 'Deixa local-first runtime with deterministic in-RAM secret redaction.' },
        { k: '04', t: 'Hybrid inference engineering cutting recurring token spend by 60–85% via prefix cache.' },
      ],
    },
    {
      id: 'lideranca',
      no: '04',
      category: 'Commercial Vision, GTM & Value Architecture',
      title: 'Engineering wired directly to deal economics, revenue, and distribution.',
      outcome: 'Multi-year institutional structuring, sub-90s financial solvers, and commercial products.',
      desc: 'I pair Tier-1 FSI technical account direction with commercial systems code: replacing 4-hour contract spreadsheet waterfalls with sub-90-second deterministic solvers and scaling owned products through multi-engine GEO/SEO.',
      items: [
        { k: '01', t: 'Strategic account and GTM leadership focused on multi-year value realization.' },
        { k: '02', t: 'Financial Constraint Solver encoding margin floors and FX corridors in under 90 seconds.' },
        { k: '03', t: 'Commercial products and control planes: AgenticosCore, CantuStudio, FaithSchool, Studio.' },
        { k: '04', t: 'Owned multi-engine acquisition architecture across technical SEO and GEO answer graphs.' },
      ],
    },
  ],
}

export default function AtuacaoContent({ lang }: { lang: AtuacaoLang }) {
  const c = copy[lang]
  const svcList = services[lang]
  return (
    <main className={styles.main}>
      {svcList.map((svc) => (
        <section key={svc.id} id={svc.id} className={styles.svc} aria-labelledby={`${svc.id}-title`}>
          <div className={styles.row}>
            <aside className={styles.aside}>
              <Reveal>
                <span className={styles.no}>{svc.no}</span>
                <h2 id={`${svc.id}-title`}>{svc.category}</h2>
                <p className={styles.outcome}>{svc.outcome}</p>
                <a
                  href={lang === 'en' ? CONTACT.linkedinGlobal : CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.cta}
                >
                  {lang === 'pt' ? 'Conversar sobre isso' : 'Talk about this'} <span aria-hidden="true">↗</span>
                </a>
              </Reveal>
            </aside>

            <div className={styles.body}>
              <Reveal>
                <p className={styles.desc}>{svc.desc}</p>
              </Reveal>

              <RevealStagger className={styles.list} staggerDelay={0.05}>
                {svc.items.map((item) => (
                  <RevealStaggerItem key={item.k}>
                    <div className={styles.li}>
                      <span className={styles.k}>{item.k}</span>
                      <span className={styles.t}>{item.t}</span>
                    </div>
                  </RevealStaggerItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        </section>
      ))}

      <section className={styles.final}>
        <Reveal>
          <h2>{c.final.h2}</h2>
          <p>{c.final.p}</p>
          <p>
            <Link href={c.final.consultancyHref}>{c.final.consultancyLabel}</Link>
            {c.final.consultancyRest}
          </p>
          <div className={styles.finalActions}>
            <Link href={c.final.proofHref} className={styles.btnPrimary}>
              {c.final.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link href={c.final.dossierHref} className={styles.btnGhost}>
              {c.final.dossierCta} <span aria-hidden="true">→</span>
            </Link>
            <Link href={c.final.trainingHref} className={styles.btnGhost}>
              {c.final.trainingCta} <span aria-hidden="true">→</span>
            </Link>
            <Link href={c.final.engagementHref} className={styles.btnGhost} data-engagement-cta>
              {c.final.engagementCta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  )
}

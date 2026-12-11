# Project Brain Context — compact pointer snapshot

Generated: `2026-12-09T08:59:31-03:00`
Tool: `railway-run`
Repository: `/Users/paulopierrondi/Projects/pierrondi-site`
Registry id: `pierrondi-site`

This file is a redacted cache, not a source of truth. Use `brain-rag search
"pierrondi-site current decisions risks next actions" --limit 8` for retrieval,
then open cited Vault notes. Linear live remains canonical for product state.

## Required workflow

1. Read `AGENTS.md` and this compact snapshot.
2. Run the host-verified bootstrap and exact context ACK before operational work.
3. Prefer live Vault/Linear/Git sources over this generated excerpt.
4. Never store secret values; use `brain-env-run` or a secret manager.
5. Update the project note, handoff, journal and Linear when reality changes.

## Live source pointers

- `/Users/paulopierrondi/Documents/Obsidian Vault/Home.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Profile/Paulo Pierrondi Profile.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/02_Projects/Projects Index.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/03_AI-Chats/AI Chats Index.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/AI Agent Vault Policy.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Prompt Caching Workflow Policy.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Agent Coder Integration OS.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Multi-LLM Auto-Improvement Routing Policy.md`
- `/Users/paulopierrondi/agents-hub/configs/CODER_RUNTIME_ENFORCEMENT.md`

Project note: `/Users/paulopierrondi/Documents/Obsidian Vault/02_Projects/pierrondi-site.md`
AI history: `/Users/paulopierrondi/Documents/Obsidian Vault/03_AI-Chats/Projects/pierrondi-site - AI History.md`

## Project note excerpt

---
type: project
repo_name: "pierrondi-site"
repo_path: "/Users/paulopierrondi/Projects/pierrondi-site"
repo_kind: "repo"
branch: "claude/gsc-headline-date-only"
dirty_files: 44
remote: "https://github.com/paulopierrondi/pierrondi-site.git"
generated_at: "2026-12-07 09:07:47"
tags:
  - project
  - git
---
# pierrondi-site

## Estado rapido

- Path: `/Users/paulopierrondi/Projects/pierrondi-site`
- Tipo: `node`
- Repo kind: `repo`
- Branch: `claude/gsc-headline-date-only`
- Arquivos alterados agora: `44`
- Ultimo commit: `41d5e95 2026-07-22 chore(contracts): propagate background-coder context + Karpathy guidelines`
- Remote: `https://github.com/paulopierrondi/pierrondi-site.git`
- Marcadores encontrados: `package.json, README.md, CLAUDE.md, AGENTS.md, GEMINI.md`

## Links do vault

- Indice de projetos: [[02_Projects/Projects Index]]
- Mapa de projetos: [[07_MOCs/Projects MOC]]
- Historico AI deste projeto: [[03_AI-Chats/Projects/pierrondi-site - AI History]]
- Mapa de agentes: [[07_MOCs/AI Agents MOC]]
- Politica dos agentes: [[99_System/AI Agent Vault Policy]]
- Linear/Git tracking: [[04_Areas/Coding/Linear/Linear Git Development Tracking OS]]
- Linear project map: [[04_Areas/Coding/Linear/Linear Project Map]]

## Contexto importado do README

# pierrondi-site

Landing page pública de [pierrondi.dev](https://pierrondi.dev) — agência de IA aplicada, automação e produto digital.

Stack enxuto: **Next.js 16 + React 19 + Tailwind v4 + Formspree**. Zero banco, zero auth, CI em segundos.

> Marketing OS interno vive em [pierrondi-os](https://github.com/paulopierrondi/pierrondi-os). Esse split foi feito em 2026-05-15.

## Stack

| | |
|---|---|
| Framework | Next.js 16.2 (App Router, React 19) |
| Linguagem | TypeScript 5 strict |
| CSS | Tailwind v4 + CSS variables em `app/globals.css` |
| Componentes | `@base-ui/react` + shadcn-style primitives em `components/ui/` |
| Animação | `framer-motion` 12 |
| Ícones | `lucide-react` |
| Fontes | Geist Sans + Geist Mono via `next/font` |
| Form | Formspree (`https://formspree.io/f/xpqoodnr`) via `app/api/contact` proxy |
| Analytics | Plausible (opcional, via `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`)
...[truncated]

## Decisoes e estado vivo

- Use esta nota para manter o estado atual do projeto, decisoes abertas, comandos canonicos e riscos.
- As sessoes locais de Codex, Claude Code, Kimi, Grok e Gemini foram indexadas no vault quando estavam disponiveis em disco.

<!-- SECOND_BRAIN_SYNC_GENERATED_END — conteudo abaixo e preservado entre syncs -->

<!-- PRODUCT_COUNCIL_PROJECT_START -->
## Product Council

Este projeto e coberto pelo Hub de Agentes e deve acionar o Product Council em todo trabalho de coder.

| Papel | Agente | Status |
| --- | --- | --- |
| Business Owner | [[agente_business_owner]] | ativo |
| Technical Lead | [[agente_technical_lead]] | ativo |
| Automation Lead | [[agente_automation_lead]] | ativo |
| Test Lead | [[agente_test_lead]] | ativo |
| Product User | [[agente_product_user]] | ativo |
| Release Lead | [[agente_release_lead]] | ativo |
| Delivery Lead | [[agente_delivery_lead]] | ativo |

**Start gate:** `/Users/paulopierrondi/agents-hub/scripts/project-council-touchpoint.py --project-id "pierrondi-site" --phase start`

**Finish gate:** `/Users/paulopierrondi/agents-hub/scripts/project-council-touchpoint.py --project-id "pierrondi-site" --phase finish --summary "<resumo>"`

**Reports:** [[Hub_Agentes/03_Outputs/council_reviews/2026-05-20-product-council-report]]
<!-- PRODUCT_COUNCIL_PROJECT_END -->

<!-- BACKGROUND_CODERS_PROJECT_START -->
## Background Coders

Modelo ativo: Codex + Claude Code + Grok + GLM + Google Antigravity/AGY + ZCode/Z.ai. Gemini CLI fica fallback explicito. Cursor Background Agent fica dormente. Qwen, Ornith e Kimi estao aposentados (Kimi: D1, 2026-10-05).

| Trabalho | Coder | Regra |
| --- | --- | --- |
| Varredura/triagem/relatorio | Ollama local | local, report-first (Kimi aposentado, D1 2026-10-05) |
| Prototipo/scaffold/dashboard/draft isolado | Grok | segunda opiniao paga; Codex revisa/integra antes de mudanca relevante |
| Patch/teste/integracao | Codex | executor principal |
| Arquitetura/compliance/App Store/bug dificil | Claude Code | especialista senior |
| Checagem independente/MCP/utilitario terminal/browser/artefatos | Google Antigravity / AGY | default; usar `AGENTS.md` + `GEMINI.md`; vault externo exige acesso explicito |
| Acao dentro de pagina web visivel | PageAgent MCP local | opcional e task-scoped; wrapper `/Users/paulopierrondi/.local/bin/page-agent-mcp-local`; requer extension/sessao Chrome humana; Ollama local por default; n8n queue-only; nunca para secrets/login bypass/producao sem gate explicito |
| Fallback Gemini-specific | Gemini CLI | usar somente quando Paulo ou a tarefa pedir Gemini explicitamente |

Budget gate: uma tarefa/issue por execução, owner explícito, artefato esperado e stop condition.

Autonomous intake: pedido amplo do Paulo deve virar entrega segura e rastreavel; nao perguntar o o
...[truncated]

## AI history excerpt

---
type: project-ai-history
project: "pierrondi-site"
status: generated
generated_at: "2026-12-07 09:07:47"
tags:
  - ai-history
  - project-history
  - generated
---
# pierrondi-site - AI History

Projeto: [[02_Projects/pierrondi-site|pierrondi-site]]

- Path: `/Users/paulopierrondi/Projects/pierrondi-site`
- Codex relacionado: `0`
- Claude Code relacionado: `12`
- Kimi relacionado: `0`
- Grok relacionado: `0`
- Claude-Mem observations relacionadas: `87`
- Claude-Mem summaries relacionados: `0`

## Codex

_Nenhuma sessao Codex relacionada encontrada._

## Claude Code

| Atualizado | Titulo | Primeiro pedido | Fonte |
| --- | --- | --- | --- |
| 2026-11-17T23:33:02.585Z | Use o agente pierrondi-quality-reviewer. Em /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-AGE-5085, revise o commit HEAD (d3c48e3ccdb4a1ef1b377b2120d05af7ebe9bb1d). Foque em BLOCK/NIT/PRAISE. Salve achados em /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-AGE-5085/ ...[truncated] | Use o agente pierrondi-quality-reviewer. Em /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-AGE-5085, revise o commit HEAD (d3c48e3ccdb4a1ef1b377b2120d05af7ebe9bb1d). Foque em BLOCK/NIT/PRAISE. Salve achados em /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-AGE-5085/ ...[truncated] | /Users/paulopierrondi/.claude/projects/-Users-paulopierrondi-Projects--worktrees-pierrondi-site-AGE-5085/3b4e4248-e18c-48d5-b1b4-cc662b8e9291.jsonl |
| 2026-11-04T19:27:29.193Z | Revise o commit HEAD (d397a002758e18596af9bdf8ee6c275d88931113) no worktree /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-age-4931-ads. Contexto: - Branch: pierrondi/age-4931-ads-control-tower - Commit message: "fix(ads): ROAS tile counts only advertised products; neutral to ...[truncated] | Revise o commit HEAD (d397a002758e18596af9bdf8ee6c275d88931113) no worktree /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-age-4931-ads. Contexto: - Branch: pierrondi/age-4931-ads-control-tower - Commit message: "fix(ads): ROAS tile counts only advertised products; neutral to ...[truncated] | /Users/paulopierrondi/.claude/projects/-Users-paulopierrondi-Projects--worktrees-pierrondi-site-age-4931-ads/c01e606e-7398-4495-9958-0bbcea0450d0/subagents/agent-ad0f5e744718b4078.jsonl |
| 2026-11-04T19:27:08.971Z | Use o agente pierrondi-quality-reviewer. Em /Users/paulopierrondi/Projects/.worktrees/pierrondi-site-age-4931-ads, revise o commit HEAD (d397a002758e18596af9bdf8ee6c275d88931113). Foque em BLOCK/NIT/PRAISE.
...[truncated]

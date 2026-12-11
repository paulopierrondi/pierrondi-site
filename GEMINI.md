

<!-- HUB_COUNCIL_TRIGGER_START -->
# Hub de Agentes / Product Council - Required Coder Gate

Este projeto e gerenciado pelo Hub de Agentes de Paulo. Antes de planejar, editar, revisar, debugar, criar release, mexer em UI/UX, marketing, SEO, seguranca ou automacao, acione o Product Council.

## Start gate obrigatorio

```bash
/Users/paulopierrondi/agents-hub/scripts/project-council-touchpoint.py --project-id "pierrondi-site" --phase start
```

Leia tambem:

- `.brain/HUB_COUNCIL_CONTEXT.md`
- `.brain/PROJECT_CONTEXT.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/Hub_Agentes/05_Configuracao/config_product_council.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Prompt Caching Workflow Policy.md`
- `/Users/paulopierrondi/Documents/Obsidian Vault/Hub_Agentes/03_Outputs/council_reviews/`

## Finish gate obrigatorio

```bash
/Users/paulopierrondi/agents-hub/scripts/project-council-touchpoint.py --project-id "pierrondi-site" --phase finish --summary "<o que mudou; testes; riscos; proximos passos>"
```

## Regras

- Registry-first: estado vem de `/Users/paulopierrondi/agents-hub/registry/projects_registry.json`.
- Evidence-based: cite arquivo, linha, commit, log, URL ou report.
- No secrets: nunca grave tokens, API keys, cookies, chaves privadas, AuthKeys ou valores `.env` em Markdown.
- Prompt caching: contexto estavel primeiro, task delta por ultimo, secrets fora do prefixo cacheavel, telemetry registrada quando disponivel.
- Human-gated: deploy, push, App Store submit, ads spend, publicacao social, migrations, producao, secrets, cron e LaunchAgents exigem aprovacao explicita do Paulo.
<!-- HUB_COUNCIL_TRIGGER_END -->

<!-- CODER_MANAGED_STUB_START -->
# Gemini stub — leia `AGENTS.md`

`AGENTS.md` e o contrato canonico e deve ser lido integralmente antes de
planejar, explorar ou usar ferramentas. Este stub nao substitui regras.

Antes de trabalho operacional, rode:

`/Users/paulopierrondi/.local/bin/coder-bootstrap --surface gemini --cwd "$PWD" --project-id pierrondi-site --risk workspace_write --refresh-context --task "<pedido sem secrets>"`

Um digest inalterado e ja atestado pode retornar READY por carry-forward
auditado. Em `CODER_CONTEXT_REQUIRED`, leia todas as fontes e execute o ACK
exato. So continue apos `CODER_BOOTSTRAP_READY` acknowledged; falha ou `BLOCKED` e
fail-closed. Push/merge/deploy/producao/migrations/App Store/TestFlight/ads,
social publish, secrets, bulk Linear e destrutivo exigem comando explicito de
Paulo. Nunca registre valores secretos. Qwen e Ornith estao aposentados.

<!-- LINEAR_LIVE_GATE_START -->
Linear live gate: após bootstrap e antes de trabalho não trivial, resolva/crie
projeto + issue live e rode `brain-env-run -- linear-live-gate start --issue
<AGE-1234> --surface gemini --cwd "$PWD" --risk <risk>`. Propague o mesmo
`AGE-*` em branch/worktree ou envelope de automacao verificado, handoff,
journal e evidência; repita com `during` quando a realidade mudar. Feche com
exatamente um outcome:
`updated|commented|proposed|skipped_trivial|blocked_connector`. Só
`trivial_read_only` usa `skipped_trivial`; conector indisponível exige
`blocked_connector` e bloqueia mutação. GLM/Z.ai, `claude-glm` e `glm-api` estão
ativos e seguem o mesmo gate que todos os coders, sempre. Bulk Linear continua
Paulo-gated. Política: `configs/linear_live_gate.json`.
`during` e `finish` exigem start receipt recente e correspondente; finish
material exige evidência, ação aberta e próximo owner.
<!-- LINEAR_LIVE_GATE_END -->

Contrato global:
`/Users/paulopierrondi/agents-hub/configs/CODER_RUNTIME_ENFORCEMENT.md`.
<!-- CODER_MANAGED_STUB_END -->

# Gemini stub — leia `AGENTS.md`

`AGENTS.md` e o contrato canonico. Leia-o integralmente antes de planejar,
explorar ou usar ferramentas; este stub nao substitui regras.

`/Users/paulopierrondi/.local/bin/coder-bootstrap --surface gemini --cwd "$PWD" --project-id pierrondi-site --risk workspace_write --refresh-context --task "<pedido sem secrets>"`

Em `CODER_CONTEXT_REQUIRED`, leia todas as fontes e execute o ACK exato. So
continue apos `CODER_BOOTSTRAP_READY` acknowledged; falha ou `BLOCKED` e
fail-closed. Push/merge/deploy/producao/migrations/App Store/TestFlight/ads,
social publish, secrets, bulk Linear e destrutivo exigem comando explicito de
Paulo. Nunca registre valores secretos. Qwen e Ornith estao aposentados.

<!-- OBSIDIAN_SECOND_BRAIN_START -->
# Obsidian Second Brain - Required Preflight

Primary vault: `/Users/paulopierrondi/Documents/Obsidian Vault`

This repository is part of Paulo's Obsidian second brain. For AI coding agents, this is a required workflow, not optional context.

Critical gates summary (Grok 10K-safe — Grok CLI truncates every rules file at 10,000 characters; the full sections continue further down, run `cat AGENTS.md` for the whole contract):
- Preflight first: before terminal, patch, automation, release, ads, App Store, Linear, secrets or production work, run `/Users/paulopierrondi/agents-hub/scripts/agent-preflight.py --automation manual-codex --surface <surface> --risk workspace_write --cwd "$PWD" --task "<request without secrets>"`. If it fails or blocks on a human gate, stop and report.
- Human gates (Paulo's explicit command required): Git push/merge/force-push, deploy/production/migrations, App Store/TestFlight, paid ads, social publishing, secrets/rotation, production config changes, bulk Linear operations, destructive/irreversible actions.
- Secrets: never store or ask for real secrets in Markdown, Linear, chat, logs, screenshots, commits or email; use provider env vars, Keychain, `brain-env-run`/`brain-railway-run` or a secret manager.
- Finish gate: update the project note/handoff/Linear, close the session journal and emit the final Slack/outbox event before the final answer.

User profile snapshot:
- Paulo is a ServiceNow Technical Account Executive focused on Banco Bradesco / FSI Brazil, with side projects, family and faith as important context.
- Style: direct, executive, dense, structured, copy-paste ready, no fluff or motivational tone; PT-BR for Brazil-facing content; honest analytical pushback is welcome.
- For ServiceNow/Bradesco/Now Assist/CSDM/deck/roadmap work, read the Paulo profile and keep terminology precise.

Agent Hub enforcement:
- Before local work with terminal, patch, automation, release, ads, App Store, Linear, secrets or production, run `/Users/paulopierrondi/.local/bin/coder-bootstrap --surface <your surface> --cwd "$PWD" --risk workspace_write --refresh-context --task "<request without secrets>"` (it runs `agent-preflight.py`) when the shell is available.
- If preflight fails or blocks on a human gate, stop and report.
- The source of truth is registry + scheduler + handoffs + state + health + human gates; no individual CLI is the central orchestrator.
- App Store, ads, deploy/production, Git push/merge, bulk Linear and secrets require Paulo's explicit command.
- Automated Claude may use Sonnet 5 (since 2026-07-12); earlier Sonnet versions require an explicit non-Sonnet model or stay paused.

Prompt caching:
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Prompt Caching Workflow Policy.md` before high-token, recurring or multi-agent work.
- Structure prompts with a stable cacheable prefix first: Agent Hub rules, Paulo style, project context, gates, checklists and output schema.
- Put dynamic task delta last: current request, date, live status, diffs, logs, search results and screenshots.
- Never include secrets, `.env` values, cookies, private keys, provider variable dumps or `ROTATE_REQUIRED` values in a cacheable prefix.
- Report `prompt_cache.strategy`, `prefix_version`, nonsecret cache key/tag and `cached_tokens` when the provider exposes it; use `cli-prefix-layout` with null token metrics when a CLI hides telemetry.

Before planning, editing, refactoring, reviewing, or debugging:
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/Home.md` when the local vault is accessible.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Profile/Paulo Pierrondi Profile.md` for Paulo's professional/personal context, response style, ServiceNow/Bradesco context and current priorities.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/02_Projects/Projects Index.md` and the matching project note under `/Users/paulopierrondi/Documents/Obsidian Vault/02_Projects`.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/03_AI-Chats/AI Chats Index.md` and any matching project AI history note when relevant.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/AI Agent Vault Policy.md`.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Prompt Caching Workflow Policy.md` before building prompts, handoffs, automations, reports or agent contexts.
- For multi-coder, background coder, automation, Antigravity, or work that continues later, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Agent Coder Integration OS.md` and create/update a handoff card under `/Users/paulopierrondi/Documents/Obsidian Vault/Hub_Agentes/06_Runtime/handoffs`.
- Run `brain-linear-sync` or read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Linear/Linear Git Sync Report.md` before choosing work.
- For roadmap, bug, status, priority, release or planning work, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Linear/Linear Git Development Tracking OS.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Linear/Linear Project Map.md`, and the matching Linear project/issue through the Linear connector when available.
- Treat the Linear app connector as the live source of truth for projects, issues, statuses, labels, assignees, comments, cycles and project updates. The sync report is local Git metadata only.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Best Practices/Development Best Practices Hub.md` and relevant platform best-practice notes.
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/Project Checklist Hub.md` and the relevant frontend/backend/platform/AI/security checklists.
- For app, site, UI, visual flow, screenshot, iOS, Android or store work, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Best Practices/App Web Quality Best Practices.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/App Web Preflight Checklist.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/Screenshots Visual QA Checklist.md`, and the relevant web/iOS/Android preflight.
- For iOS/App Store Connect/TestFlight/signing/IAP/APNS work, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/Apple Developer And App Store Connect Inventory.md` and `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/App Store Connect Upload Runbook.md` before asking for IDs, keys, CI values, provider env vars or running an upload.
- For product, monetization, app ideas, revenue, pricing, growth or side-project prioritization, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Product/Product Revenue MOC.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Product/Nightly Opportunity Engine.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Product/App Ideas Revenue Backlog.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Product/App Refinement Backlog.md`, and `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Product/Nightly Opportunity Report.md`.
- For marketing creative, social video, ElevenLabs, subtitles, LinkedIn, Shorts, TikTok, Instagram/Reels or pierrondi.dev work, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/Marketing MOC.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/Pierrondi.dev Creative Video OS.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/ElevenLabs Voice And Subtitle Workflow.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/Social Video Platform Specs 2026.md`, and `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/Creative QA Checklist.md`.
- For Apple Ads / ASA, App Store paid acquisition, ASO, CPP, paid campaigns or app marketing tuning, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/App Marketing Intelligence OS.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/Apple Ads ASA Tuning Runbook.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/App Marketing Metrics Inventory.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/App Marketing Daily Tuning Report.md`, and `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Marketing/App Marketing Tuning Backlog.md`.
- For Obsidian, second-brain, vault, agent-memory, MOC or automation improvements, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Second Brain/Second Brain Intelligence Loop.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Second Brain Intelligence Report.md`, `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Claude Code Nightly Second Brain Routine.md`, and `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Second Brain/External Source Watchlist.md`.
- For any automation, routine, scheduled job, cron, LaunchAgent, cloud runner or automatic follow-up, read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Automation Notification Policy.md`: automations send no email and no Slack; the redacted closeout goes only to the local fallback (`automation-notify.py`).
- Read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Security And Secrets Policy.md` before touching auth, APIs, env vars, API keys, tokens, deploy or production config.
- For credentials, read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Credential Vault Operating Model.md`: the vault stores inventory/references, never real secret values.
- For env vars in local files and automations, read `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Central Env File Operating Model.md`: `/Users/paulopierrondi/Projects/.keys.env` (chmod 600, gitignored) is the single local source, loaded via `brain-env-run -- <command>`; per-project `./.env` overrides the central. Never `source .env` or `python-dotenv` cru in new scripts.
- If credentials are in scope for `/Users/paulopierrondi/Documents/Obsidian Vault/99_System/Secret Exposure Incident - 2026-05-19.md`, require rotation before use and use Keychain/secret manager/provider env vars, never chat.
- If Paulo uses `/Users/paulopierrondi/.second-brain-secrets.env` for bulk import, treat it as temporary staging outside the vault and delete it through `brain-secret-intake import ... --delete`.
- For Railway projects, read `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Checklists/Railway Secrets Inventory.md` and use `brain-railway-run -- <command>` instead of asking Paulo to paste secrets.
- Read `.brain/PROJECT_CONTEXT.md` if present. In cloud environments, treat `.brain/PROJECT_CONTEXT.md` and `.brain/CLAUDE_CLOUD_CONTEXT.md` as the available vault snapshot.

Multi-agent compatibility:
- `AGENTS.md` is the cross-agent contract.
- `CLAUDE.md`, `GEMINI.md` and `KIMI.md` must remain operationally equivalent to `AGENTS.md`; do not simplify one file and leave gates out of another.
- Google Antigravity must read both `AGENTS.md` and `GEMINI.md`; if the vault is outside Antigravity Project folders, explicitly add the vault folder or use `.brain/PROJECT_CONTEXT.md` as the safe snapshot.
- Coder roster and routing live in `/Users/paulopierrondi/agents-hub/configs/llm_global_plan.yaml` (the `LLM_GLOBAL_PLAN` block of `CODER_RUNTIME_ENFORCEMENT.md`, AGE-3471); this file does not restate it, so it cannot drift.
- Cursor Background Agent remains dormant unless Paulo explicitly activates it.

Hard gates:
- Do not store real secrets in Markdown, Linear, chat, logs, screenshots, commits or email.
- Do not bulk-close, archive, delete, relabel, reassign or move Linear issues without an explicit cleanup proposal and approval.
- Do not push, merge, force-push, deploy, submit to App Store/TestFlight, change paid ads, publish social content, run production migrations, rotate secrets or change production config without Paulo's explicit command.

After meaningful work:
- Update the matching Obsidian project note with decisions, commands, files changed, risks, deploy state, and next steps.
- Update the handoff card with status, evidence, tests, residual risk and next action when one exists.
- Update Linear when issue reality changes; do not bulk-close/archive/relabel without a cleanup proposal.
- Register screenshot/visual QA evidence paths when visual work changed, or record why screenshots were not captured.
- Register creative/video assets, scriptId/renderId, caption files, platform variants and marketing learnings when relevant.
- If the local vault is not accessible, update `.brain/SESSION_NOTES.md` with the durable project knowledge that should later be synced back to Obsidian.
- Never write secrets to Markdown. Redact API keys, tokens, passwords, cookies, OAuth credentials, private keys, and production secrets.
- API keys belong in a secret manager or provider env vars. The vault stores only inventory: env var name, provider, scope, storage location, owner and rotation date.
- Automation runs record a redacted closeout (status, summary, updated reports, pending decisions and failures) via `automation-notify.py`; no email or Slack.
- If the session reveals a reusable development lesson, append it to `/Users/paulopierrondi/Documents/Obsidian Vault/04_Areas/Coding/Best Practices/Learning Inbox.md` or run `brain-learn`.
<!-- OBSIDIAN_SECOND_BRAIN_END -->

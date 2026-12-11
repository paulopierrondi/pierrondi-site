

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
# Codex stub — leia `AGENTS.md`

`AGENTS.md` e o contrato canonico e deve ser lido integralmente antes de
planejar, explorar ou usar ferramentas. Este stub nao substitui regras.

Antes de trabalho operacional, rode:

`/Users/paulopierrondi/.local/bin/coder-bootstrap --surface codex --cwd "$PWD" --project-id pierrondi-site --risk workspace_write --refresh-context --task "<pedido sem secrets>"`

Um digest inalterado e ja atestado pode retornar READY por carry-forward
auditado. Em `CODER_CONTEXT_REQUIRED`, leia todas as fontes e execute o ACK
exato. So continue apos `CODER_BOOTSTRAP_READY` acknowledged; falha ou `BLOCKED` e
fail-closed. Push/merge/deploy/producao/migrations/App Store/TestFlight/ads,
social publish, secrets, bulk Linear e destrutivo exigem comando explicito de
Paulo. Nunca registre valores secretos. Qwen e Ornith estao aposentados.

<!-- LINEAR_LIVE_GATE_START -->
Linear live gate: após bootstrap e antes de trabalho não trivial, resolva/crie
projeto + issue live e rode `brain-env-run -- linear-live-gate start --issue
<AGE-1234> --surface codex --cwd "$PWD" --risk <risk>`. Propague o mesmo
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

# Codex stub — leia `AGENTS.md`

`AGENTS.md` e o contrato canonico. Leia-o integralmente antes de planejar,
explorar ou usar ferramentas; este stub nao substitui regras.

`/Users/paulopierrondi/.local/bin/coder-bootstrap --surface codex --cwd "$PWD" --project-id pierrondi-site --risk workspace_write --refresh-context --task "<pedido sem secrets>"`

Em `CODER_CONTEXT_REQUIRED`, leia todas as fontes e execute o ACK exato. So
continue apos `CODER_BOOTSTRAP_READY` acknowledged; falha ou `BLOCKED` e
fail-closed. Push/merge/deploy/producao/migrations/App Store/TestFlight/ads,
social publish, secrets, bulk Linear e destrutivo exigem comando explicito de
Paulo. Nunca registre valores secretos. Qwen e Ornith estao aposentados.

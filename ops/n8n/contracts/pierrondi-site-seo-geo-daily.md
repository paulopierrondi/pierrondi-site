# n8n contract — pierrondi.dev SEO/GEO daily

- Workflow: `pierrondi-site-seo-geo-daily`
- File: `ops/n8n/workflows/pierrondi-site-seo-geo-daily.json`
- Surface: local n8n `http://127.0.0.1:5678`, timezone `America/Sao_Paulo`
- Schedule: `45 9 * * *` (09:45 BRT)
- Risk: `report_only`
- Linear: `AGENT_HUB_LINEAR_ISSUE=AGE-3071` (n8n guardian umbrella issue). Without it, `agent-job-runner` stops at the Linear live gate with `RESULT blocked-linear-live-gate`.
- Runner: `scripts/seo-geo-daily-audit.mjs` via `agent-job-runner.sh` (automation `pierrondi-site-seo-geo`)
- LLM: local Ollama `llama3.1:8b` on `http://127.0.0.1:11434`, the automation route of `llm_global_plan` v2. Override with `SEO_GEO_OLLAMA_MODEL`; `SEO_GEO_OLLAMA_URL` must stay on loopback or the job exits 78.
- Forbidden: cloud LLMs, interactive-only coders (Antigravity, Gemini, Grok, Prime Agent), `GEMINI_API_KEY`, `GOOGLE_API_KEY`
- Writes: `outputs/seo-geo-daily/` + `automation-notify.py` (local queue, no email)
- Exit 0 when the report is written, no new validator ID fails and the LLM answered, timed out or came back empty. The five stale contracts (`pierrondi-www--answers`, `agenticoscore-v2-alias`, `agenticoscore-answers`, `agenticoscore-ai-search`, `cantu-stale-how-great-satb-redirect`) are findings, not n8n crashes.
- Exit 1 if the report/validator JSON is missing, a new validator ID fails, or Ollama is unreachable / the model is missing / it answers with an HTTP error.
- Gates: no push, merge, deploy, ads, GSC mutation, secrets, social publish. Activating the schedule is Paulo's call.
- Agent Hub remains control plane. n8n only schedules and runs the local report-only command.
- LaunchAgent `scripts/launchd/com.paulopierrondi.pierrondi-site-seo-geo.plist` is a disabled fallback with the same job. Never run it while the n8n workflow is active.

Harness (any coder). Import/publish use the live n8n API (`127.0.0.1:5678`). Do not run `n8n import:workflow` while the server is up: it fails with `SQLITE_READONLY`.

```bash
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n status
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n import --input /Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/workflows/pierrondi-site-seo-geo-daily.json
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n publish --id pierrondi-site-seo-geo-daily
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n execute --id pierrondi-site-seo-geo-daily
```

`import` keeps the workflow inactive. `publish` turns the daily schedule on.

Manual run, same job without n8n:

```bash
npm run seo:geo:daily
```

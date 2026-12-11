# n8n contract — pierrondi.dev AGY SEO/GEO daily

- Workflow: `pierrondi-site-agy-seo-geo-daily`
- File: `ops/n8n/workflows/pierrondi-site-agy-seo-geo-daily.json`
- Surface: local n8n `http://127.0.0.1:5678`, timezone `America/Sao_Paulo`
- Schedule: `45 9 * * *` (09:45 BRT)
- Risk: `report_only`
- Runner: `scripts/agy-seo-geo-audit.mjs` via `agent-job-runner.sh`
- Auth: Antigravity CLI Google subscription / Keychain
- Forbidden: `GEMINI_API_KEY`, `GOOGLE_API_KEY`, `modelProvider=gemini`
- Writes: `outputs/agy-seo-geo/` + `automation-notify.py` (Slack + LocalHubRoom, no email)
- Exit 0 when the report is written and there is no unexpected validator failure. The five stale contracts (`pierrondi-www--answers`, `agenticoscore-v2-alias`, `agenticoscore-answers`, `agenticoscore-ai-search`, `cantu-stale-how-great-satb-redirect`) and AGY permission/login gaps are findings, not n8n crashes.
- Exit 1 only if the report/validator JSON is missing, the CLI is missing, or a new validator ID fails.
- Gates: no push, merge, deploy, ads, GSC mutation, secrets, social publish
- Agent Hub remains control plane. n8n only schedules and runs the local report-only command.

Harness (Grok / any coder). Import/publish usam a API viva do n8n (`127.0.0.1:5678`). Não usam `n8n import:workflow` com o servidor no ar — isso dá `SQLITE_READONLY`.

```bash
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n status
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n import --input /Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/workflows/pierrondi-site-agy-seo-geo-daily.json
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n publish --id pierrondi-site-agy-seo-geo-daily
/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/brain-n8n execute --id pierrondi-site-agy-seo-geo-daily
```

Se `brain-n8n` não estiver no PATH, use o caminho absoluto acima. Não rode `n8n import:workflow` direto.

Import:

```bash
export PATH="/opt/homebrew/opt/node@22/bin:/Users/paulopierrondi/Projects/.tools/n8n/node_modules/.bin:$PATH"
export N8N_USER_FOLDER="${N8N_USER_FOLDER:-/Users/paulopierrondi/.n8n-career-ops}"
n8n import:workflow --input="/Users/paulopierrondi/Projects/pierrondi-site/ops/n8n/workflows/pierrondi-site-agy-seo-geo-daily.json"
n8n publish:workflow --id="pierrondi-site-agy-seo-geo-daily"
```

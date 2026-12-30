# Sessão 2026-12-14 — PT /blog hub schema and title (draft)

- Draft only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Branch `cursor/blog-hub-schema-4d32` from `origin/main` (`cdc5625`). Did not touch open PR #101 (`ops/n8n/*`) or the portfolio catalog.
- `/blog` emits a `Blog` JSON-LD node (`url`, `name`, `description`, `inLanguage: pt-BR`) with `blogPost` and an `ItemList` of the 7 posts already in `app/blog/posts.ts` (real slug, title, `datePublished`). Author/publisher/isPartOf reference `https://www.pierrondi.dev/#person`, `#organization`, and `#website`. `/en/blog` still shares `BlogContent` and was left without this schema.
- Document title is `IA enterprise, ServiceNow e AgentOps | pierrondi.dev` (52 chars). Meta description is 147 chars and points training queries at `/treinamentos`. Canonical `/blog` and hreflang pt-BR / en-US / x-default are unchanged. H1 stays `Notas sobre IA enterprise.`
- Intro under the H1 links `ServiceNow como camada de orquestração de IA` to `/blog/servicenow-como-plataforma-de-orquestracao` and `treinamentos` to `/treinamentos`. No new price, client, or metric. `PageHeader` `lead` now accepts a React node; link color applies only when a lead contains an anchor.
- Verified: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 262/262, `npm run build` 205 static pages and `/sprint` absent. `next start` :3458 — `/blog` 200, `/en/blog` 200, `/sprint` 404, `/treinamentos` 200. Headless Chrome: self-canonical `https://www.pierrondi.dev/blog`, GA4 `G-1CL8PFYY7T`, Blog JSON-LD parses with ItemList `numberOfItems` 7. Intro clicks land on the ServiceNow essay and `/treinamentos`. EN hub has no `Blog` node.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Local council: vault agents were not on this machine. Decision was PT-only Blog schema plus the training split in the intro. Human gate: merge and Railway deploy.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note this draft. Do not IndexNow or mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-11-23 — merge main into home fractional CTA draft (#86)

- Draft PR #86 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `41a7fd5` with `git merge` (no rebase). The only conflict was this notes file. Kept main's notes and the 2026-11-09 CTA note.
- Home CTA stays `trazer um fluxo manual` / `bring a manual workflow`, with the fractional WhatsApp prefill. `mailto_click` stays on the consent-gated listener. The home card does not fire `Contact_WhatsApp_Clicked`. Person `jobTitle` stays `Technical Account Executive`. No Product/Offer. `/sprint` stays off the route table.
- Verified on the merge: `npm run lint` clean, `npm test` 234/234, `npm run build` 205 static pages and `/sprint` absent.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #86 now contains current main and stays draft. Do not mark shipped until Paulo merges and Railway deploys.
# Sessão 2026-11-23 — merge main into home WebGL defer draft (#81)

- Draft PR #81 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `41a7fd5` with `git merge` (no rebase). The only conflict was this notes file. Kept main's notes and the 2026-11-02 TBT note.
- The hero still paints the CSS disk first. `FrontierEventHorizon` mounts after 4s plus `requestIdleCallback`, or on pointerdown, keydown, or a scroll past 32px. Copy, GA4, schema, and `/sprint` were not edited. Person `jobTitle` stays `Technical Account Executive`.
- Verified on the merge: `npm run lint` clean, `npm test` 234/234, `npm run build` 205 static pages and `/sprint` absent.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #81 now contains current main and stays draft. Do not mark shipped until Paulo merges and Railway deploys.
# Sessão 2026-12-07 — consultoria de automação com IA (draft)

- Draft only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Branch `cursor/consultoria-automacao-ia-seo-8dd1` from `origin/main` (`7947936`).
- `/answers/consultoria-de-automacao-com-ia`: title stays `Consultoria de automação com IA para empresas | Pierrondi` (57 chars, absolute, self-canonical). Opening rewritten to one operational slice, acceptance criteria written first, baseline/sistema/métrica/handoff, human gates, mid-market and ops fit, next step `/engajamento`. The hero lead is no longer repeated in the GEO card (`showDirectAnswerCard={false}` on this page only). New section `O que comparar ao contratar` (escopo, critério de aceite, dono/handoff, governança). FAQ stays at 5, including that comparison, and still emits FAQPage JSON-LD. Article `dateModified` is `2026-12-07`. No new price, client, or metric.
- Outbound links: `/answers/automacao-com-ia-preco-fixo`, `/engajamento`, `/feitos/plataformas-automacao-ia`, `/blog/automacao-com-n8n-brasil`, `/answers/fractional-vs-consultoria-vs-agencia`, hub `/ai-search` (`/answers` 308s there). Inbound with the query as anchor already existed on `/engajamento` and `/atuacao`; added on `/answers/automacao-com-ia-preco-fixo` and as prose on `/ai-search`. Did not add the URL to `publicAnswerLinks` because that list renders on `/` and `/en`.
- Sitemap entry kept. `lastmod` stays the build date (`2026-12-07` on this build). `llms.txt` and `llms-full.txt` blurbs now name the four comparison points. No EN twin, so no hreflang. Home, GA4, `/sprint`, and downloads were not edited. Answer-brief bullets now use `list-style: disc` because Tailwind preflight removed markers; inline links in answer prose use the primary color.
- Verified: `npx tsc --noEmit` clean, eslint on the touched TSX clean, `npm test` 235/235, `npm run build` 205 static pages and `/sprint` absent from the route table. `next start` :3458 — page 200, one visible lead, canonical `https://www.pierrondi.dev/answers/consultoria-de-automacao-com-ia`, sitemap contains the URL, `/sprint` 404, `/answers` 308 to `/ai-search`. Browser pass on desktop and 390px: comparison markers, inline links, click-through to preço fixo and back.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS/brain snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note this draft. Do not IndexNow or mark shipped until Paulo merges and Railway deploys.
# Sessão 2026-11-23 — merge main into GA4 page_title draft (#82)

- Draft PR #82 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `41a7fd5` with `git merge` (no rebase). The only conflict was this notes file. Kept main's notes and the 2026-11-03 page_title note.
- `scheduleGa4RoutePageView` still waits two animation frames before the route `page_view`. Consent, the single `gtag('config')` for `G-1CL8PFYY7T` with `send_page_view: false`, and schema were not edited. `/sprint` stays off the route table. Person `jobTitle` stays `Technical Account Executive`.
- Verified on the merge: `npm run lint` clean, `npm test` 234/234, `npm run build` 205 static pages and `/sprint` absent.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #82 now contains current main and stays draft. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-11-18 — rebase hreflang hub onto current main (draft)

- Draft PR #66 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `70153a4`. Conflicts were this notes file and `app/(en)/en/answers/page.tsx` (the old `app/en/answers/page.tsx` path). Kept main's notes and the 2026-10-15 hreflang note.
- Kept main's `openGraph`, `buildCollectionPageSchema` and `languages: {}` on `/en/answers`. The language picker sends `/answers` to `/ai-search` and leaves `/en/answers` on itself. English briefs link the hub in the breadcrumb and related links. The English footer has “Answer briefs”. The hub test now reads the route-group pages.
- Home pages and the GA4 id `G-1CL8PFYY7T` were not edited. `/sprint` stays unpublished.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 231/231, `npm run build` generated 204 static pages and `/sprint` is absent. One clean Turbopack build hit the known Space Grotesk `next/font` error (`queries have exactly one entry`); fonts were not edited and the retry succeeded.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #66 is rebased and still draft. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-11-18 — rebase do brief preço fixo onto current main (draft)

- Draft PR #76 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `70153a4`. The only conflict was this notes file. Kept main's notes and the 2026-10-26 brief note.
- Kept main's `/answers/consultoria-de-automacao-com-ia` entries in the sitemap, `answers.json`, `geo.md`, `llms.txt`, `llms-full.txt` and `/ai-search`, and added `/answers/automacao-com-ia-preco-fixo` beside them. Home pages and the GA4 id `G-1CL8PFYY7T` were not edited. `/sprint` stays unpublished.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 228/228, `npm run build` generated 205 static pages. Both answer routes are in the route table. `/sprint` is absent.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #76 is rebased and still draft. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-11-18 — rebase /atuacao titles onto current main (draft)

- Draft PR #75 only. Do not merge. Do not mark ready. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `origin/main` at `70153a4`. The only conflict was this notes file. Kept main's notes and the 2026-10-26 title note.
- Titles stay `Atuação em IA enterprise e AgentOps` and `Enterprise AI work and AgentOps`, including the Open Graph titles. Home pages and the GA4 id `G-1CL8PFYY7T` were not edited. `/sprint` stays unpublished.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 228/228, `npm run build` generated 204 static pages and `/sprint` is absent from the route table.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #75 is rebased and still draft. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-11-09 — home fractional CTA and mailto GA4 event (draft)

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Home `/` and `/en` primary CTA now asks for one manual workflow and still jumps to `#contact`. WhatsApp prefill asks for that process as a fractional engagement. Hero link to `/engajamento` and `/en/engajamento` stays. One H1 per home page. No price, client, metric, or testimonial added.
- GA4 already tracked `whatsapp_click` (`page`) and `cta_engajamento_click` (`source`) from `Ga4ConversionListener`, only when `cookie-consent=all`. Added `mailto_click` (`page`) on the same path. Removed the home card's extra `Contact_WhatsApp_Clicked` call, which pushed `gtag` without that localStorage check. Measurement ID `G-1CL8PFYY7T`, the gtag loader, CSP, and Person/WebPage/ProfilePage schema were not edited. No Product or Offer. `/sprint` stays out of the tree and the sitemap.
- Local: `npm test` 220/220, `npx tsc --noEmit` clean, `npm run lint` clean, `npm run build` 203 pages, `/sprint` absent and 404 on `next start`. Browser: PT and EN hero, contact, engagement, and `/sprint`. After Accept all, dataLayer receives `whatsapp_click`, `mailto_click`, and `cta_engajamento_click`. With essential consent, those three do not fire and no `/g/collect` is sent. Headless Chrome in this VM transported only the first `page_view` (`gcs=G101`); a later `page_view` and `select_content` also stayed in the dataLayer.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: n/a. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note this draft. Do not IndexNow or mark shipped until Paulo merges and Railway deploys.
- Local council: vault agents were not on this machine. Decision was copy plus the existing consent-gated listener. Human gate: merge and deploy.
# Sessão 2026-11-02 — home TBT: defer the WebGL event horizon

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Mobile Lighthouse on a local `next start` production build (simulated throttling, 3-run median) showed `/` TBT 4874ms and `/en` TBT 5080ms, against `/engajamento` 72ms and `/contato` 62ms. CLS was 0 on all four. The bootup audit attributed ~8923ms to the three.js / react-three-fiber chunk (`FrontierEventHorizon`), with long tasks up to 458ms. Below-fold home sections and gtag were not that spike. Shared framework + gtag long tasks are the same band as `/contato`.
- Fix stays in the hero: the CSS event-horizon fallback is the first paint. The WebGL canvas mounts after 4s of quiet time plus `requestIdleCallback`, or immediately on pointerdown, keydown, or a scroll past 32px. Copy, parallax, section reveals, GA4 (`G-1CL8PFYY7T`, `send_page_view: false`), CSP, cookie banner, Person `jobTitle`, and `/sprint` (404, absent from the sitemap) were not edited. Open draft files from #75, #76, #78, and #80 were not edited.
- After, same harness, 3-run median: `/` TBT 122ms, `/en` 173ms, `/engajamento` 80ms, `/contato` 77ms. CLS 0. Local simulated LCP stayed ~3.9s on the home routes (this VM; not the production ~1.2s field number). Headless check: hero gate is `deferred` with zero canvases at load, then `data-frontier-state=ready` and the fallback fades. A pointerdown after hydration flips the gate in ~28ms. `/sprint` 404.
- Verified: `./node_modules/.bin/tsc --noEmit` clean, `npm run lint` clean, `npm test` 210/210, `npm run build` 203 pages and `/sprint` absent, `check-apps-urls` against `next start` :3456 121/121.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note the draft. Do not mark shipped until Paulo merges and Railway deploys.
# Sessão 2026-11-03 — GA4 page_title on client navigation (draft)

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Client navigations called `sendPageView` in the pathname effect before Next.js wrote `document.title`, so `/engajamento` could ship an empty or stale `page_title`. `scheduleGa4RoutePageView` waits two animation frames, then calls the existing route handler. `lastLocation` still drops a repeat of the same URL. Consent, the single `gtag('config')` for `G-1CL8PFYY7T` with `send_page_view: false`, `Ga4ConversionListener`, CSP, the cookie banner, and schema were not edited. `/sprint` stays off the route table.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 215/215, `npm run build` 203 pages and `/sprint` absent. Chromium against `next start` on port 3456: stored `cookie-consent=all`; `/treinamentos` → click `[data-engagement-cta]` sent one `page_view` for `/engajamento` with `page_title` `Engajamento fractional de automação | pierrondi.dev`; `/en/treinamentos` → `/en/engajamento` sent `Fractional AI Automation Officer | pierrondi.dev`. `/sprint` returned 404. The live document has one `gtag('config')` script; a second string match is the RSC payload, not a second config.
- GitHub `CI / build` and `check-apps-urls / local-build-check` failed in about 2 seconds with no steps: "The job was not started because your account is locked due to a billing issue." Not a code failure. `production-check` skipped.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note this draft. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-31 — technical SEO sweep (draft)

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Live audit of https://www.pierrondi.dev: sitemap 80 URLs, all 200; `/sprint` 404 and absent; robots points at the sitemap; apex 308 to www. 172 internal hrefs from those pages returned no 3xx/4xx.
- Fixed in this branch: short and duplicate document titles (contato, blog hubs, legal, PT engajamento, 15 short app names), legal `x-default`, studio Offer/OfferCatalog removed, AgenticosCore links that 301 (`/answers/quanto-custa-revops`, `/plano-de-acao-comercial`, and the other retired RevOps URLs) now point at `https://agenticoscore.ai/answers/` or `https://agenticoscore.ai/scorecard/`.
- Apple iTunes Lookup for developer ID 1895717587 returned 22 software records on both BR and US storefronts (2026-10-31). Answer copy and the GEO count now say 22. The checked-in `app-store-catalog.json` still lists 21 and was not regenerated. AgenticosCore stays described as Revenue Operations in the answer briefs; agenticoscore.ai now says Legacy Exit. That positioning was not rewritten.
- Left to other drafts: `/atuacao` titles (#75), `app/blog/posts.ts` titles over 60 characters (#78), `/answers/automacao-com-ia-preco-fixo` (#76). `/en/answers` hreflang stays with #66.
- GA4 stays one `gtag('config')` for `G-1CL8PFYY7T` with `send_page_view: false`. Person `jobTitle` stays `Technical Account Executive`. No Product schema. No `/sprint`.
- Mobile Lighthouse on production before this deploy: `/` and `/en` LCP 1.2s, CLS 0, TBT ~5.0s (home JS chunk); `/engajamento` and `/contato` LCP 1.0s, CLS 0, TBT 70ms. No image/font change. Fonts already use `display: swap`.
- Verified: `npx tsc --noEmit`, `npm run lint`, `npm test` 214/214, `npm run build` 203 pages and `/sprint` absent, `check-apps-urls` against `next start` 121/121, `/sprint` 404.
- First GitHub `CI / build` failed in `next/font` (`queries have exactly one entry` on Space Grotesk). Lint, typecheck, and tests passed in that run. Local `next build` succeeded. Fonts were not edited.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note this draft. Do not IndexNow or mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-30 — engagement links after #69

- Draft PR #68 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `main` at `04e4a39` (#69 contact qualifiers). The only conflict was this notes file.
- Kept #68's contextual hrefs and CTAs to `/engajamento` and `/en/engajamento`. Kept main's contact form (`processo`, `kpi`, `prazo`, `_gotcha`, consent-gated `generate_lead`) and the single GA4 config (`G-1CL8PFYY7T`, `send_page_view: false`, manual `page_view`). No measurement ID, CSP, or cookie-banner edit. No `/sprint`. No Product/Offer.

# Sessão 2026-10-30 — engagement links on current main

- Draft PR #68 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged current `main` at `f4c2142` (#79 page_view after consent, #70 GA4 conversions). The only conflict was this notes file. Did not stack on unmerged #69.
- Kept the contextual hrefs to `/engajamento` and `/en/engajamento` from atuação, treinamentos, and the five answer briefs. #70's capture listener classifies those hrefs as `cta_engajamento_click`. Measurement ID, CSP, cookie banner, and the single `gtag('config')` with `send_page_view: false` stay as on main. No `/sprint`. No Product/Offer.

# Sessão 2026-10-19 — /engajamento links rebased onto #71–#74

- Draft PR #68 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `main` at `f6ea6f9` (#71–#74). Git followed the route-group renames, so the five new `internalLinks` landed on `app/(pt)/answers/...` and `app/(en)/en/answers/...` instead of the pre-#71 paths. Atuação and treinamentos CTAs stayed on the unmoved content files.
- Kept main's behavior: SSR locale layouts, orphan navigation, `/apps` directory, schema-domain corrections, and the single GA4 config `G-1CL8PFYY7T` in `components/SiteRootDocument.tsx`. No Product/Offer schema, no prices, no invented metrics or client names. `/sprint` stays out of the tree and the sitemap.
- The contextual-link test now reads those route-group pages and `app/(pt)/engajamento/page.tsx`.

# Sessão 2026-10-15 — recheck /engajamento links after #67

- Draft PR #68 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow not submitted.
- Branch was already on current `main` (`c9df1d4`, comparison table and EngageSection from #67). Rebase was a no-op. No conflict with those files.
- New hrefs still return 200: `/engajamento` and `/en/engajamento`. Touched pages keep self-referencing www canonicals. Existing brief hreflang pairs stay reciprocal with `x-default` on the Portuguese URL.
- `/sprint` stays 404 and out of the sitemap. GA4 id unchanged. No Product or Offer schema added.
- Verified: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 188/188, `npm run build` 202 pages, `/sprint` absent from the route table. Browser: training, English training, atuação, and the AgentOps related link open the locale engagement page. The training CTA stays visible at phone width.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #68 was rechecked after #67 and stays merge-ready. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-12 — CTAs contextuais para /engajamento

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges.
- `/atuacao` and `/en/atuacao` already linked `/engajamento` and `/en/engajamento`. The closing paragraph now names the continuous step: baseline, metric, measurable outcome, no loose hours. Button stays `data-engagement-cta`.
- `/treinamentos` and `/en/treinamentos` gained a ghost CTA (`Ver o modelo de engajamento` / `See the engagement model`) beside the existing contact and proof actions. Closing copy keeps “resultado mensurável” / “measurable outcome” and points at baseline, metric and handoff.
- Answer briefs that had no engagement href now do, in page `internalLinks` (not in `AnswerBrief`): AgentOps, who-is-Paulo, and LLM Cost-Cut Audit, plus the EN AgentOps and who-is-Paulo twins. Fractional, measurement and comparison briefs already linked and were left as-is.
- Skipped home and `/feitos` (already covered). Did not edit `EngageSection`, `HeroSection`, `/engajamento`, Person schema (open PR #63) or the related-links block in `AnswerBrief.tsx` (open PR #66).
- Copy: measurable result, no prices, no new clients, no invented metrics. `/sprint` stays unpublished. No Product or Offer schema.
- Verified: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 188/188, `npm run build` 202 pages, `/sprint` absent from the route table. Prerendered HTML for `/atuacao`, `/en/atuacao`, `/treinamentos`, `/en/treinamentos`, and the five newly linked briefs contains the locale href and no Product/Offer. `next start` on port 3456: training and AgentOps clicks land on `/engajamento`; EN training lands on `/en/engajamento`; `/sprint` is 404.
- Suggested Obsidian/Linear: note draft PR #68 on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-30 — contact qualifiers on current main

- Draft PR #69 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- Merged `main` at `f4c2142` (#79 page_view after consent, #70 GA4 conversions). The only conflict was this notes file.
- Kept #69: optional `processo`, `kpi`, `prazo` and `_gotcha` on `/contato` and `/en/contato`, posted through `POST /api/contact`. Successful submit still calls `trackEvent('Contact_Form_Submitted')`, which #70 maps to consent-gated `generate_lead`.
- Kept #79/#70 as on main: one `gtag('config')` for `G-1CL8PFYY7T` with `send_page_view: false`, one manual `page_view` after consent, `Ga4ConversionListener` for `cta_engajamento_click` and `whatsapp_click`. Measurement ID, CSP, and cookie banner unchanged. No `/sprint`. No Product/Offer.

# Sessão 2026-10-19 — Qualificadores de /contato no layout SSR

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow was not submitted.
- CI `build` on `a01474c` failed because `test/contato-qualifying-fields.test.mjs` still opened `app/contato/page.tsx` and `app/en/contato/page.tsx`. #71 moved those routes to `app/(pt)/contato/page.tsx` and `app/(en)/en/contato/page.tsx`. The form, labels and `POST /api/contact` already lived in `app/contato/ContatoForm.tsx`, `app/contato/ContatoPageContent.tsx` and `app/api/contact/route.ts`, which both locale pages still render.
- The test now reads the route-group pages. Qualifier fields, honeypot and scope-diagnosis copy are unchanged. `/sprint` stays unpublished. No Product/Offer schema. GA4 untouched.

# Sessão 2026-10-12 — Qualificadores opcionais em /contato

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges.
- `/contato` and `/en/contato` gained three optional fields: process to automate (`processo`), KPI to move (`kpi`), desired timeframe (`prazo`). They post through `POST /api/contact`. Empty values stay valid. A filled `_gotcha` still returns ok and does not reach Formspree.
- Next-step copy: “Paulo responde com um diagnóstico de escopo.” / “Paulo replies with a scope diagnosis.” No SLA number, price, ROI or named client in that line. The existing channel card still says “Em até 48h” / “Within 48h”.
- Left untouched: `/engajamento`, `EngageSection`, hero, Person schema (open PR #63). `/sprint` is not a route (404). No Product or Offer schema added.
- Files: `app/contato/ContatoForm.tsx`, `app/contato/ContatoPageContent.tsx`, `app/contato/Contato.module.css`, `app/api/contact/route.ts`, `test/contato-qualifying-fields.test.mjs`.
- Verified: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 191/191, `npm run build` 202 pages, `/sprint` absent from the route table. Prerendered HTML has the three fields, the honeypot and the scope-diagnosis line, and no Product/Offer. Playwright on `next dev` port 3456: both locales 200, fields optional and visible, honeypot 1×1, submit body includes the three values plus empty `_gotcha`, `/sprint` 404.
- Suggested Obsidian/Linear: note draft PR #69 on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-30 — GA4 conversions on top of page_view consent

- Draft PR #70 merged current main through `99ab724` (#79).
- Kept #79: one `gtag('config')` for `G-1CL8PFYY7T` with `send_page_view: false`, consent default denied, `wait_for_update: 500`, one manual `page_view` after consent grant and one per App Router pathname change, deduped.
- Layered #70: `Ga4ConversionListener` in `SiteRootDocument` for `cta_engajamento_click`, `whatsapp_click`, and consent-gated `generate_lead`. No second config. Measurement ID, CSP, and cookie banner unchanged. No `/sprint`, no Product/Offer.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 200/200, `npm run build` 203 pages and `/sprint` absent. `check-apps-urls` against `next start` 121/121, `/sprint` 404.
- Do not merge. Deploy stays human-gated. Paulo merges.

# Sessão 2026-10-19 — GA4 conversions rebased onto single gtag config

- Draft PR #70 merged current main (`6aa07e99..f6ea6f9f`, including #74).
- #74 keeps the only `gtag('config')` in `components/SiteRootDocument.tsx`. `GoogleAnalytics` only calls `consent` update via `subscribeToAnalyticsConsent`.
- `Ga4ConversionListener` stays mounted in that shared document. Conversion events remain consent-gated on `cookie-consent === 'all'`.
- The unit test now reads `components/SiteRootDocument.tsx` and asserts one config, no config inside `GoogleAnalytics` or the listener.
- Verified after the merge: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 197/197, `npm run build` 203 pages, `/sprint` absent. PR stays draft. Do not merge.

# Sessão 2026-10-12 — GA4 conversion events (draft)

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges.
- Draft PR: https://github.com/paulopierrondi/pierrondi-site/pull/70 on `cursor/ga4-conversion-events-04cc`.
- Existing gtag `G-1CL8PFYY7T` only. No new vendor. No GA4 admin change.
- `cta_engajamento_click` `{source}` = current pathname, for any link to `/engajamento` or `/en/engajamento`. Capture-phase listener in `components/Ga4ConversionListener.tsx`, mounted from `app/layout.tsx`.
- `whatsapp_click` `{page}` = current pathname, for `wa.me` links. Same listener.
- `generate_lead` `{form}` stays on successful submit: `/contato` sends `contato_page`, home sends `home_v2`, via `trackEvent('Contact_Form_Submitted')`. That GA4 call now uses the consent gate.
- Consent: events call `gtag` only when `localStorage['cookie-consent'] === 'all'`, the same grant as `GoogleAnalytics`.
- Untouched: EngageSection, hero, `/engajamento`, Person schema (open PR #63). No Product/Offer schema. No prices. `/sprint` stays off the route table.
- Verified: `npm run lint` clean, `npx tsc --noEmit` clean, `npm test` 190/190, `npm run build` 202 pages, no `/sprint` route. `next start` on port 3456: `/` 200 with `G-1CL8PFYY7T` and `analytics_storage: 'denied'`; `/sprint` 404; client chunks contain `cta_engajamento_click`, `whatsapp_click`, and `generate_lead`. Homepage HTML has zero Product/Offer schema.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain` snapshot. cached_tokens: null.
- Suggested Obsidian/Linear: note draft PR #70 on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-30 — GA4 page_view after consent (draft)

- Draft only. Do not merge. Deploy stays human-gated. Paulo merges.
- Diagnosis confirmed in `components/SiteRootDocument.tsx` and `components/GoogleAnalytics.tsx` after #74 (`f6ea6f9`): one `gtag('config')` with consent default denied and `wait_for_update: 500`. Consent update ran only when `cookie-consent === all`, and no `page_view` followed. Accepts after 500ms, and slow hydrations of a stored grant, produced no view.
- Fix: `send_page_view: false` on that single config. After consent update (accept click and stored grant on load), one `page_view` with `page_location`, `page_path`, `page_title`. App Router pathname changes inside `(pt)` and `(en)` send another while consent stays granted. Same URL is not sent twice, including a Strict Mode remount. Measurement ID, CSP, cookie banner, `/sprint`, and Product/Offer schema unchanged. No second `gtag('config')`, so draft #70 (`Ga4ConversionListener`, `lib/ga4-conversions.ts`) can land beside this.
- Residual: GA4 Admin → data stream `G-1CL8PFYY7T` → Enhanced measurement → Page views → advanced → “Page changes based on browser history events” must stay off, or client navigations count twice. Query-only URL changes do not emit a manual page_view. PT↔EN crosses root layouts and reloads, so the load path covers it.
- Verified: `npx tsc --noEmit` clean, `npm run lint` clean, `npm test` 195/195, `npm run build` 203 pages and `/sprint` absent. `check-apps-urls` against `next start` 121/121, `/sprint` 404. Headless Chrome dataLayer: no `page_view` before accept or with essential consent; one `page_view` after a late accept and after reload with stored consent; one additional `page_view` on same-document `/contato` → `/about` and `/en/contato` → `/en/about`.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note the draft. Do not mark the property as collecting until Paulo merges, Railway deploys, and DebugView shows one `page_view` after a late accept.

# Sessão 2026-10-26 — Answer brief automação com IA preço fixo (draft)

- Draft only. Do not merge. Do not deploy. Do not call IndexNow.
- New PT-BR brief: `/answers/automacao-com-ia-preco-fixo`. H1: `Automação com IA com preço fixo e escopo fechado`. Rendered title: `Automação com IA com preço fixo | pierrondi.dev` (47). The root template appends `| pierrondi.dev`; a title that also ends in `| Paulo Pierrondi` would duplicate the brand and break the 62-character sibling budget.
- No EN twin. Canonical only, same as the measurement brief. Rendered HTML has self-canonical `https://www.pierrondi.dev/answers/automacao-com-ia-preco-fixo`, `index, follow`, and no hreflang to a missing English URL.
- No price, client, testimonial, metric, review, Product schema, or `/sprint` link. `/engajamento` still has no public price, so the brief stays price-free and links there plus `/contato`.
- Registered on sitemap (80 → 81), `answers.json`, `llms.txt`, `llms-full.txt`, `geo.md`, `/ai-search`. Inbound links from the fractional comparison brief and from `publicAnswerLinks` (home, `/feitos`, `/about`).
- Left untouched: open #66 (hreflang hub), #68 (`/engajamento` links), #69 (`/contato` fields), #70 (GA4 events), #75 (`/atuacao` titles). GA4 id `G-1CL8PFYY7T` unchanged. `/sprint` still absent from the route table and returns 404.
- Verified: `npm test` 193/193, `npm run build` prerenders the route as static. `next start` on port 3456: page 200; internal links 200; `/sprint` 404. Direct answer 77 words. Body copy about 1070 words.
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS.md + `.brain/PROJECT_CONTEXT.md`. cached_tokens: null.
- Suggested Obsidian/Linear: note this draft on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-26 — títulos de /atuacao (draft)

- Draft only. Do not merge. Do not deploy. Do not IndexNow.
- Live audit of https://www.pierrondi.dev/sitemap.xml: 80 URLs, all HTTP 200, no `/sprint`, JSON-LD parsed on every URL, meta descriptions inside 120–160. Homepage canonical is `https://www.pierrondi.dev`.
- Highest uncovered gap: `/atuacao` title `Atuação | pierrondi.dev` (23) and `/en/atuacao` title `Work | pierrondi.dev` (20). Both are priority indexable pages whose body is AI Operating Model, ServiceNow, AgentOps and enterprise strategy. The title slot named none of that.
- Left alone because other drafts already own them: #63 (sameAs, Fractional title, `llms.txt` / `llms-full.txt` / `geo.md` / `answers.json`), #66 (`/en/answers` hreflang), #68 (engajamento links), #69 (contato form), #70 (GA4). Analytics id `G-1CL8PFYY7T` untouched. `/sprint` stays unpublished.
- Fix: document titles `Atuação em IA enterprise e AgentOps` (rendered 51) and `Enterprise AI work and AgentOps` (rendered 47). Self-canonicals and hreflang pairs unchanged. No new clients, metrics, prices or testimonials. H1 copy unchanged.
- Residual: `/contato` and `/en/contato` titles stay `Contato` / `Contact` (accurate for that URL; #69 is editing the form). Three proof cases (`/feitos/agentes-governados`, `/feitos/llm-inferencia`, `/feitos/plataformas-automacao-ia`) are in the sitemap and absent from `llms.txt` / `llms-full.txt`; do not patch those files while #63 is open. Case pages still have no in-body `/contato` link (the footer and `/feitos` index do).
- prompt_cache.strategy: `cli-prefix-layout`. prefix_version: repo AGENTS + `.brain/PROJECT_CONTEXT.md`. cached_tokens: null (CLI hides telemetry).
- Suggested Obsidian/Linear: note this draft on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-15 — hreflang hub rebase onto #67

- Draft PR #66 only. Do not merge. Deploy stays human-gated. Paulo merges. IndexNow not submitted.
- Rebased onto `main` after #67. `AnswerBrief` keeps the comparison table from #67 and still prepends the English hub link plus BreadcrumbList entry on `/en/answers/*`.
- Ahrefs: `/en/answers` declared `pt-BR` and `x-default` at `/answers`, which 308s to `/ai-search`. The pair was not reciprocal.
- Decision stands: they are not equivalent hubs. `/ai-search` is an English citation portfolio (`inLanguage: en-US`). `/en/answers` is an English index of three briefs. No hreflang between them. Canonicals stay self-referencing on `www`.
- Real PT/EN pairs stay on the individual briefs: each lists `pt-BR`, self `en-US` or `pt-BR`, and `x-default` to the Portuguese URL.
- Language picker: `/answers` resolves to `/ai-search`; `/en/answers` stays on itself. Switcher remains hidden on both prefixes.
- Inbound links: EN footer “Answer briefs” → `/en/answers`. `/sprint` stays unpublished. GA4 id unchanged.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #66 rebased onto #67. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-10 — SEO/GEO sweep (draft)

- Draft only. Do not merge. Do not deploy. Do not IndexNow until Paulo says so.
- Live audit of https://www.pierrondi.dev: apex 308 to www; `/sprint` 404; sitemap 79 URLs, no `/sprint`. Person + ProfilePage on `/` and `/about`. Comparison brief already had Question, FAQPage and Article, canonical and hreflang. It had no comparison table. Home, `/feitos` and `/about` did not link `/answers`.
- Meta descriptions under the 120-character floor: `/atuacao` 98, `/en/atuacao` 103, `/blog` 89, `/en/blog` 86, `/contato` 115, `/en/contato` 106, `/en/studio` 114, `/design/library` 74. Rewritten into 120–160.
- `/answers/fractional-vs-consultoria-vs-agencia` and the EN twin gained a comparison table, a decision section and four FAQs. FAQPage JSON-LD still comes from `AnswerBrief`. No price, client, ROI, Product schema or `/sprint`.
- Home (`data-home-answer-links`), `/feitos` (`data-feitos-answer-links`) and `/about` (`data-about-answer-links`) link the public answer briefs via `lib/seo/public-answer-links.ts`. `/feitos` primary CTA stays `/engajamento`.
- Left untouched: draft #42 (`/sprint`), #46 (session notes only), merged #57/#59/#60, open #63 (sameAs, Fractional title, engage CTA) and draft #66 (hreflang on `/en/answers`). #63 also edits `EngageSection`; keep one answer-link row if both land.
- Verified: `npm test` 185/185, `npx tsc --noEmit` clean, `npm run lint` clean, `npm run build` 202 pages, `/sprint` absent from the route table. Prerendered HTML: comparison title 60, description 133, canonical www, one `<table>`, FAQPage + Article, no Product, no `/sprint`. Home, `/feitos` and `/about` each emit the six PT answer hrefs. The eight rewritten descriptions land at 125–141 characters.
- Suggested Obsidian/Linear: note this draft on `02_Projects/pierrondi-site` / AGE-1486. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-10-05 — EN twin of the fractional comparison brief

- Draft PR only. Do not merge. Deploy stays human-gated. Paulo merges.
- Added `/en/answers/fractional-vs-consultancy-vs-agency` as the English mirror of live `/answers/fractional-vs-consultoria-vs-agencia`.
- Axes: ownership after go-live, measurement (baseline → metric → handoff), engagement shape, risks. Primary CTA `/en/engajamento`. No price, client, logo, ROI, Product schema, named competitors, or `/sprint` link.
- Title: `Fractional, consultancy, agency or internal? | pierrondi.dev` (60). Meta description 155 chars. Canonical `https://www.pierrondi.dev/en/answers/fractional-vs-consultancy-vs-agency`.
- hreflang both ways (`pt-BR`, `en-US`, `x-default` → PT). In-page alternate links both ways. Hub `/en/answers` lists the twin. `localizedRoutes` maps both paths. Language switcher stays hidden on `/answers` and `/en/answers`, same as the other briefs.
- Registered on sitemap, `answers.json`, `geo.md`, `llms.txt`, `llms-full.txt`, `/ai-search`. Did not touch `/sprint`, Oferta Sprint, IndexNow (#62), or sameAs/llms crawl policy (#63).
- JSON-LD from shared `AnswerBrief`: Question + FAQPage + Article + BreadcrumbList. Global site graph still emits its existing types; this page does not add Product.
- Verified local: `npm test` 181/181, `npm run lint` clean, `npx tsc --noEmit` clean, `npm run build` prerenders the route as static (`○`). HTML scan of the prerender confirms title, description, canonical, hreflang. `next start` on port 3456: EN page 200, `/sprint` 404. Playwright click: CTA lands on `/en/engajamento`; Portuguese link lands on the PT brief.
- Screenshots: `/opt/cursor/artifacts/en-comparison-hero.png`, `/opt/cursor/artifacts/en-comparison-links.png`.
- Suggested Obsidian/Linear: on `02_Projects/pierrondi-site` / AGE-1486, note draft PR #65. Do not mark shipped until Paulo merges and Railway deploys.

# Sessão 2026-09-19 — Ahrefs meta description too long (23 URLs)

- Ahrefs Site Audit (Pierrondi): **Meta description too long** on 23 indexable URLs.
- Extra email context: project `10292667`, crawl `18-09-2026T033434`, issue `+2` vs prior crawl. Explorer URL Cloudflare-blocked; Ahrefs MCP `needsAuth`.
- Live fallback: crawled `https://www.pierrondi.dev/sitemap.xml` (74 URLs) + 14 extras. **Exactly 23 pages > 160 chars** — same set already fixed on PR #58. Seven more sit at 156–160 (inside the project max). `/fso` and `/itau` are robots Disallow and redirect to `/about`.
- Project max is the existing 120–160 convention (`test/treinamentos-page.test.mjs`, `test/engajamento-page.test.mjs`).
- Shared helper `lib/seo/meta-description.ts` (`clampMetaDescription`, max 160) now wraps `/apps/[slug]` and `/feitos/[slug]` metadata so long body copy is not dumped into `<meta name="description">`.
- **Lesson:** a naive clamp that stops at the first clean break traded one Ahrefs issue for another — 5 pages fell under 110 chars, which is Ahrefs' "meta description too short" threshold. The clamp now biases cuts toward the top of the 120–160 window (whole sentence → clause → word gap), so all 15 clamped snippets land in range.
- **Lesson:** the first contract test read `description:` only as a quoted single-quote literal, so `app/fso/page.tsx` (`description: DESCRIPTION` const, 206 chars) and the double-quoted `/privacy` + `/terms` silently passed. The resolver now handles both quote styles plus module consts, anchors on the first `description:` so it cannot fall through to a shorter og/twitter literal, and asserts a minimum scan count so a regex regression cannot pass vacuously.
- Rewrote the 8 unique static meta descriptions (home PT/EN, layout default, `/paulo`, 5 `/answers/*`) to 120–160 without emptying meaning. Home still names “resultado e automações mensuráveis (não horas soltas)”.
- Body copy (`feito.lead`, `app.description`, JSON-LD) unchanged. No ads. Deploy remains human-gated.
- Verified: `npm test` 176/176, `tsc --noEmit` + `lint` clean, `next build` then HTML scan of 183 rendered pages → 0 over 160, 0 empty, longest exactly 160.
- Suggested Linear/Obsidian: note the Ahrefs meta-description slice on `pierrondi-site` / AGE-1486. Recrawl after deploy.

# Sessão 2026-06-13 — Melhoria completa do pierrondi.dev

## Objetivo

Melhorar performance, conversão/SEO e qualidade técnica do `pierrondi-site`, alinhando o site ao posicionamento executivo de Paulo Pierrondi.

## Plano

Plano aprovado pelo usuário em `/Users/paulopierrondi/.kimi/plans/wally-west-venom-signal.md`.
Execução em 4 fases sequenciais.

## Fase 1 — Correções críticas

- **Corrigido erro TypeScript em `components/PortraitHologram.tsx`** — `<line>` substituído por `RibbonLine` + `<primitive object={THREE.Line}>`.
- **Removido `ignoreBuildErrors: true` de `next.config.ts`** — build agora valida tipos.
- **Redirect `/app-store-connect` → `/precos`** adicionado.
- **Link `/automacoes` removido** de `/portfolio` e `/produto-digital`.
- **Corrigido `MobileCTA` em PT** — `contactId` agora é `'contact'` para alinhar com a home.
- **Adicionado `<h1>` em heros** via prop `headlineLevel` em `ProductTile`.
  - Páginas afetadas: `/blog`, `/blog/[slug]`, `/portfolio`, `/precos`, `/produto-digital`, `/tech-partner`, `/faq`, `/calculadora`, `/marketing-os`, `/marketing-os/numeros`, `/sobre`, `/privacy`, `/privacidade`, `/terms`, `/termos`, `/apps/[slug]`, `/apps/[slug]/[doc]`, `/obrigado`, `/quiz`, `/automacoes`.

## Fase 2 — Fundação de qualidade

- **Script `test` adicionado ao `package.json`** — `node --test test/**/*.test.mjs`.
- **CI atualizado** — step `npm test` adicionado ao `.github/workflows/ci.yml`.
- **Pre-commit corrigido** — `npx lint-staged` substituído por `npm run lint && npm test`.
- **`.env.example` sincronizado** — removidas variáveis WHYPAULO mortas; adicionadas variáveis reais usadas no código.
- **Rate-limits adicionados** em `/api/contact` (5/15min por IP) e `/api/automation-control/session` (10/15min por IP).
- **Utilitário `lib/rate-limit.ts`** criado.
- **`LanguageSwitcher.module.css` refatorado** para passar no teste de estilo (`border-radius: 999px`, `safe-area-inset-top`, `--language-active`, `.withTopNav`).

## Fase 3 — Performance e arquitetura

- **`KimiSwarmEffects` lazy-loaded** — removido do layout global; carregado apenas em `/`, `/feitos/[slug]`, `/design`, `/fso` via `SwarmEffectsLoader`.
- **`SiteJsonLd` convertido para Server Component** — wrapper client `SiteJsonLdWrapper` mantém a lógica de exclusão para `/bradesco-26`.
- **Dead code removido** — componentes legados da home antiga e CSS modules órfãos.
- **`app/agentes/page.tsx` removido** — redirect em `next.config.ts` já cobre.
- **`summarizePlanQueue` otimizado** — filtros duplicados substituídos por loop único.
- **`'use client'` removido** de `components/design-system/ui/separator.tsx`.

## Fase 4 — SEO, copy e conversão

- **Redirect `/sobre` → `/about`** — resolve canibalização de perfil.
- **Sitemap ajustado** — `/about` com prioridade alta, `/sobre` removido, legal pages em `0.1`, `/design/library` adicionado.
- **i18n em `/fso` e `/apps`** — `getCurrentLanguage` reconhece essas rotas como EN; `DocumentLangSync` ajusta `html lang` globalmente.
- **Nav/Footer/WhatsApp em EN** para `/apps/[slug]` e `/apps/[slug]/[doc]`.
- **Botão de idioma removido de `/paulo`** — `/en/paulo` não existe.
- **Contraste ajustado** — `--color-muted` de `0.48` para `0.70`; `--color-muted-soft` de `0.30` para `0.55`.

## Fase 5 — Enterprise Bio redesign (internas)

- **`/atuacao` redesenhada** — 4 blocos de atuação com sticky aside, itens numerados e CTA para `/feitos`.
- **`/en/atuacao` criada** — versão EN reutilizando `AtuacaoContent`.
- **`/about` alinhado aos tokens globais** — CSS atualizado para usar `--color-*` do `globals.css`.
- **`/feitos` índice redesenhado** — 4 cards com mini-diagramas SVG, tags e abstract; componente `FeitosIndexContent` bilíngue.
- **`/en/feitos` criada**.
- **`/blog` layout handoff aplicado** — destaque + grid de 3 colunas; `BlogContent` bilíngue.
- **`/en/blog` criada**.
- **`/contato` integrado a `/api/contact`** — formulário movido para client component `ContatoForm`; página server component com `ContatoPageContent` bilíngue.
- **`/en/contato` criada**.
- **`/privacidade` e `/termos` redesenhadas** — novo layout tipográfico, sem `ProductTile`.
- **`/privacy` e `/terms` redesenhadas** — equivalentes EN com conteúdo condensado e alinhado.
- **Rotas i18n atualizadas em `lib/i18n/site-language.ts`** — `/atuacao`, `/contato`, `/blog`, `/feitos` e versões `/en/*` mapeadas no `localizedRoutes`.

## Fase 6 — Redesign das páginas legadas

- **`/precos`** — planos em grid 2×2, tabela comparativa e FAQ com `<details>`; sem `ProductTile`/`PillButton`.
- **`/tech-partner`** — hero com preço, grid de entregas, personas e FAQ.
- **`/produto-digital`** — entregas, stack, processo em 4 passos e FAQ.
- **`/portfolio`** — grid de 6 cases com prova, tags e CTA final.
- **`/paulo`** — CSS alinhado aos tokens globais (substituição sistemática de variáveis locais).
- **`/calculadora`** — formulário e resultados em card único, layout limpo.
- **`/faq`** — categorias com `<details>` e CTA final.
- **`/quiz`** — fluxo de 4 perguntas, resultado com captura de lead e integração `/api/contact`.
- **`/marketing-os`** — arquitetura em 4 camadas, princípios, personas, pacotes e CTA.
- **`/marketing-os/numeros`** — página de placeholder com aviso de migração.
- **`/apps/[slug]`** — landing de app com card limpo, highlights e links legais.
- **`/apps/[slug]/[doc]`** — support/privacy/terms com novo layout tipográfico.
- **`/obrigado`** — página de agradecimento redesenhada.
- **`/design/page.module.css`** — cores fixas substituídas por tokens globais.

## Verificação

- `npm run lint` ✅
- `npm test` ✅ (20/20)
- `npm run build` ✅ (174 páginas)

## Deploy

- **Branch:** `codex/enterprise-bio-phase3`
- **Commits:** 2 (`829ae09`, `a80f1b4`)
- **Push:** ✅ enviado para `origin/codex/enterprise-bio-phase3`
- **Railway:** ✅ deploy em produção concluído
- **URL de produção:** https://www.pierrondi.dev
- **Build status:** Online

(Deploy Vercel de preview mencionado anteriormente foi descartado; a hospedagem real é Railway.)

## Decisões pendentes

- Merge do PR e deploy em produção requerem aprovação explícita.
- `/en/blog` e `/en/feitos` reutilizam conteúdo PT nos cards; isso é aceitável por ora, mas pode ser melhorado com dados bilíngues completos no futuro.
- `/sobre` ainda tem arquivo `page.tsx`, mas redirect 301 o torna inacessível.

## Arquivos principais alterados

- `app/atuacao/*`, `app/en/atuacao/page.tsx`
- `app/feitos/*`, `app/en/feitos/page.tsx`
- `app/blog/BlogContent.tsx`, `app/en/blog/page.tsx`
- `app/contato/*`, `app/en/contato/page.tsx`
- `app/privacidade/*`, `app/privacy/*`, `app/termos/*`, `app/terms/*`
- `app/about/AboutAuthorityExperience.module.css`
- `app/precos/*`, `app/tech-partner/*`, `app/produto-digital/*`
- `app/portfolio/*`, `app/paulo/PauloPortfolioExperience.module.css`, `app/paulo/page.tsx`
- `app/calculadora/*`, `app/faq/*`, `app/quiz/*`
- `app/marketing-os/*`, `app/marketing-os/numeros/*`
- `app/apps/[slug]/*`, `app/apps/[slug]/[doc]/*`
- `app/obrigado/*`, `app/design/page.module.css`
- `lib/i18n/site-language.ts`

## Riscos

- Grande superfície de mudança. Recomendado revisar diff antes de merge.
- `/en/blog` e `/en/feitos` reutilizam conteúdo PT nos cards; melhorar no futuro.
- `/sobre` ainda tem arquivo `page.tsx`, mas redirect 301 o torna inacessível.

## 2026-07-10 (Claude Code) — hourly-portfolio-access-geo-monitor ALERT: root cause + 2 safeguard fixes

Contexto: automação `hourly-portfolio-access-geo-monitor` (cron Codex, roda a partir deste repo,
config em `~/.codex/automations/hourly-portfolio-access-geo-monitor/automation.toml`) mandou ALERT
20:10 UTC — "n8n: dispatch enabled but delivery not_configured" + analytics (Plausible/GA4/GSC)
bloqueados nos 4 sites do portfolio.

**Achado 1 — causa raiz da flakiness do n8n delivery (RESOLVIDO, config-only):**
`scripts/access-snapshot.mjs` lê env só via `process.env` (sem dotenv próprio). O `automation.toml`
chamava `npm run access:snapshot` direto, sem `brain-env-run --`, então a variável de webhook n8n
(guardada só no `.keys.env` central) nunca chegava ao processo do cron — por isso `memory.md` mostra
oscilação real `sent(200)` ↔ `not_configured` run a run (não é o mesmo bug se repetindo, é falta de
env consistente). Fix: `automation.toml` passo 1 agora roda
`... brain-env-run -- npm run access:snapshot -- --since 1h --limit 500` (Central Env File Operating
Model). Nenhum valor de secret foi lido, mudado ou impresso — só o nome da env var já cadastrada.

**Achado 2 — falso positivo "actionable error" (RESOLVIDO, code):**
Um run recente sinalizou como "actionable 4xx" os paths `/api/config/` e `/api/env/` no FaithSchool —
são probes de bot escaneando por vazamento de secrets, já corretamente respondidos com 404, não bugs
reais do site. `SECURITY_SCAN_PATHS` em `scripts/access-snapshot.mjs` não cobria `/api/config`,
`/api/env` (dir) nem `/env` (dir). Adicionadas 2 regex novas para classificá-los como
`security_scan_noise` em vez de `actionable`, reduzindo alert fatigue sem esconder erros reais.

**Validação:** `node --check scripts/access-snapshot.mjs` OK; `node --test test/*.test.mjs` → 36/36
pass (inclui `test/access-snapshot-operations-pulse.test.mjs`, 4/4). Nada de ads/deploy/DNS/secrets/
produção tocado.

**Complexity gate:** `complexity-guard.py scan --changed` reportou 1 HARD block em
`app/ai-search-portfolio/page.tsx` (NLOC>=120) — pré-existente, arquivo já estava dirty antes desta
sessão (trabalho em andamento do Paulo, não tocado aqui). Waiver registrado: não é regressão desta
mudança. `classifyHttpIssue` segue WARN (CCN 12, pré-existente, inalterado pela edição no array
`SECURITY_SCAN_PATHS`).

**Segurança — nota de correção própria:** durante o diagnóstico, um `grep` de verificação de
existência de nome de env var acabou imprimindo o valor de `N8N_PORTFOLIO_GEO_WEBHOOK_URL` (um
webhook loopback local, não uma API key) no output de um tool call desta sessão. Não foi reescrito em
nenhum lugar do vault/Markdown/email/Slack. Registrado aqui como lição: usar sempre `brain-env-run
list`/`check` (só nomes) em vez de `grep` direto no `.keys.env`.

**Não resolvido (human-gated, fora do meu escopo):**
- GA4 property IDs numéricos faltando: pierrondi.dev, AgenticosCore.
- Search Console access bloqueado: todos os 4 sites (pierrondi.dev, CantuStudio, AgenticosCore, FaithSchool).
- Plausible API token não configurado: todos os 4 sites.
- AgenticosCore GA4 unblock formal: Viewer access para `portfolio-analytics-monitor@agentcore-499217.iam.gserviceaccount.com` na property `543366142`.

Próxima ação humana: batch de decisão de analytics access (GA4/GSC/Plausible) quando o Paulo tiver
tempo — a automação já despacha isso como `decision_batch`/`digest_only` (não repetitivo) e agora,
com o fix do env, o n8n delivery deve parar de oscilar entre `sent`/`not_configured`.

## 2026-08-28 — Cursor overnight SEO: live Ahrefs 404

- Ahrefs Site Explorer: 151 crawled, 131×200, 18 redirects, 1×404, 1 other 4xx.
- Identified 404: `/apps` (advertised in `public/llms-full.txt` as historical support-page index; no hub page shipped). `/app` already 308→`/portfolio`. `/sprint` intentional 404, kept out of sitemap.
- Other 4xx consistent with intentional `410 /breach`.
- Fix on branch `cursor/seo-apps-404-redirect-c74c`: redirect `/apps`→`/portfolio`, `/en/apps`→`/en/portfolio`; remove dead `/apps` hub URL from llms-full.txt; SEO contract/audit guards.
- Local smoke: `/apps` 308→`/portfolio`, `/sprint` still 404, sitemap 64 locs without `/sprint`.
- No production deploy. PR for Codex/Paulo validation.
- Suggested Linear/Obsidian: note residual risk that `answers.json` still lists some `/apps/<slug>` URLs without local pages (App Store–only showcase apps); out of scope for the singular Ahrefs hub 404.

## 2026-08-28 — SEO sitemap: legal + EN twins indexable

- Made `/en/blog`, `/en/feitos`, `/privacy`, `/privacidade`, `/terms`, `/termos` indexable (removed intentional noindex from consolidate wave).
- Added those six locs to `app/sitemap.ts`.
- Kept `/sprint` unpublished and out of sitemap.
- Did not touch PR #43 `/apps` hub redirect; skipped `/apps/cantustudio` 404 (App Store–only on portfolio).
- Added `app/not-found.tsx` so 404 title/H1 are not the homepage title (soft-404 on `/apps` and `/sprint` until PR 43 deploys the hub redirect).
- Updated SEO contract + indexability audit + production validator expectations.
- No deploy.

## Sessão 2026-08-28 — answers.json App Store-only /apps 404 remap

- Live HEAD audit found 7 `appsPortfolio` urls pointing at missing `/apps/<slug>` landings: cantustudio-app, muse-edit, vibecode-kids, aura-afirmacoes, album-figurinhas-26, casa-clara, blockfront-tactics.
- Fixed `scripts/update-answers-graph.mjs` to use local `/apps/<slug>` only when slug exists in `_apps.ts`; otherwise use the App Store URL already used on `/portfolio`.
- Regenerated `public/answers.json`; added contract test in `test/public-geo-files.test.mjs`.
- Explicitly not done: no empty `/apps/cantustudio`, no `/sprint` sitemap entry, no redo of PR 43/44, no merge/deploy.
- Tests: `node --import tsx --test test/public-geo-files.test.mjs` → 7/7 pass.

## 2026-09-03 — SEO Person/WebPage entity slice (www.pierrondi.dev)

- Live gap: brand query “Paulo Pierrondi” occupied by LinkedIn / freelance marketplaces; production HTML had Person + ProfilePage but no WebPage and no `disambiguatingDescription`.
- Shipped on `cursor/seo-person-webpage-entity-f101`: home `/` and `/en` emit `@type: [WebPage, ProfilePage]` about `#person`; Person + Organization get honest `disambiguatingDescription` naming `https://www.pierrondi.dev`.
- sameAs unchanged: `https://br.linkedin.com/in/paulopierrondi`, `https://github.com/paulopierrondi` only. No Fractional claim (not on-page). No Product. `/sprint` still 404. IndexNow key untouched.
- Local render (`next start :3456`): title/H1 still brand-lead; WebPage + disambiguatingDescription present; Product absent.
- Tests: `npm test` → 145/145. Draft PR #49. Deploy remains human-gated.
- Suggested Linear/Obsidian: note this slice on `pierrondi-site` / AGE-1486 project; no new issue created.

## 2026-09-03 — GA4 gtag inject (G-1CL8PFYY7T)

- Live gap: `/` and `/en` RSC had `measurementId=G-1CL8PFYY7T` but the DOM had no `gtag.js`. Two blockers: (1) `GoogleAnalytics` gated scripts on `cookie-consent===all` while `CookieBanner` hid itself on immersive home `/` and `/en`; (2) CSP `script-src`/`connect-src`/`img-src` allowed Plausible but not googletagmanager / google-analytics.
- Fix on `cursor/ga4-gtag-inject-49b6`: layout injects `gtag.js?id=G-1CL8PFYY7T` with Consent Mode default `analytics_storage=denied`; banner now shows on home and grants on accept; CSP allowlists GTM/GA hosts. ID unchanged. No Product schema. `/sprint` still 404.
- Local `next start :3456`: `/` and `/en` 200 with gtag src+config in HTML; CSP includes GTM/GA and keeps Plausible; `/sprint` 404.
- Tests: `npm test` 150/150. Ready PR #50. Deploy remains human-gated.
- Suggested Linear/Obsidian: note GA4 tagging now injects; property 544419741 should start receiving hits after Railway deploy.

## 2026-09-05 — Home discovery + claim→proof bridge (P0)

- Bug: home nav Atuação/Work used `homeSection: 'skills'`, so `/` and `/en` jumped to Stack instead of `/atuacao` and `/en/atuacao`.
- Fix: Atuação → `/atuacao`, Work → `/en/atuacao`. Stack is its own nav item (`/#skills`, `/en#skills`).
- Added a compact Evidence Ledger module between hero and portfolio. Cards reuse the first two anonymized `/feitos` delivery cases; CTA goes to `/feitos` and `/en/feitos`. Hero pill “Resultado mensurável” / “Measurable outcomes” links to `#proof`.
- Did not invent metrics, change Person jobTitle, add Product schema, publish `/sprint`, or touch GA4 `G-1CL8PFYY7T`.
- Suggested Linear/Obsidian: note the home claim→proof bridge on `pierrondi-site` / AGE-1486. Deploy remains human-gated.

## 2026-09-05 — Hero engagement CTA swap (same PR #52)

- Hero pill “Resultado mensurável” / “Measurable outcomes” already links to `#proof`.
- Primary CTA is now COLABORAR / COLLABORATE (`#contact`) with copper/amber fill. Secondary “sistemas em produção” / “systems in production” stays ghost/outline to `#projects`.
- No /sprint, no invented metrics, no Fractional title, gtag untouched.

## 2026-09-05 — /engajamento Fractional AI Automation Officer page

- PR `#53` on `cursor/engajamento-fractional-693f` against `main`. Paulo approved merge. No deploy from this agent.
- New public page: PT `/engajamento`, EN `/en/engajamento`. H1 `Fractional AI Automation Officer`. Converts to `/contato` + existing WhatsApp pattern. Proof links only to `/feitos`.
- Sitemap + i18n + geo.md/llms.txt/llms-full.txt list the new URLs. `/sprint` still unpublished and 404.
- Home ATF gets a quiet `Modelo de engajamento` link (no Fractional title on home). `/atuacao` final actions get a third ghost CTA.
- Schema: page `WebPage` + `Service`. No Product/offers/price. Sitewide `Person.jobTitle` stays Technical Account Executive. gtag `G-1CL8PFYY7T` unchanged.
- Rebased/merged `origin/main` after `#52` (home discovery + proof bridge + COLABORAR CTA). Conflict only in this file; both notes kept.
- Local `next start :3456`: `/engajamento` 200, `/en/engajamento` 200, `/sprint` 404, sitemap has both locs and no `/sprint`.
- Tests: `npm test` 157/157. `npx tsc --noEmit` + `npm run lint` + `npm run build` OK.
- Suggested Linear/Obsidian: note this offer page on `pierrondi-site` / AGE-1486. No new Linear issue created. Do not change live jobTitle.

## 2026-09-05 — Home motion retune (keep framer-motion, fix jank)

- Paulo rejected stripping framer-motion from `/` and `/en`. Keep movement; repair the broken parallax feel.
- Cause: GSAP ScrollTrigger `snapTo: 1/(n-1)` assumed five equal 100svh slides. The proof bridge sits between hero and projects and is not a snap target, so wheel scroll landed mid-section. Combined with `once: false` 24–40px reverse reveals and Event Horizon pointer tracking during scroll, the sphere/page fought native scroll.
- Fix: drop GSAP snap; observe sections with IntersectionObserver. Add a damped 24px `useScroll`/`useSpring` recede on the Event Horizon layer. Freeze pointer coupling while scrolling. Smaller once-only section travel. No `filter: blur` on the thesis. Particle count 5200/2600.
- Kept: framer-motion on home, gtag, nav → `/atuacao`, proof bridge, `/engajamento` links. `/sprint` unpublished.
- Suggested Linear/Obsidian: note the motion retune on `pierrondi-site` / AGE-1486. Deploy remains human-gated.

## 2026-09-07 — Weekly growth P0: GEO answer + mensurável/CTA

- Do not duplicate `#52` proof bridge/nav, `#53` `/engajamento`, `#54` motion retune.
- New PT answer brief: `/answers/o-que-e-fractional-ai-automation-officer` (FAQPage/Question/Article via shared `AnswerBrief`). No `/en/answers` pattern on this site — PT-first, linked from `/ai-search` and `/engajamento` (not home ATF).
- Sitemap + `answers.json` + `llms.txt` + `llms-full.txt` + `geo.md` list the URL. `/sprint` stays unpublished.
- About + treinamentos (PT/EN) now carry the home claim: resultado e automações mensuráveis, não horas soltas. No new numbers.
- `/en/feitos` case results were PT-only (`2 semanas`, `Governança`, clínicas). Results are now bilingual; method tag is `Governance`.
- After the `/feitos` metrics block: terminal CLI CTA to `/contato` + WhatsApp (PT/EN). Not “Book a demo”.
- Hard gates kept: no Product schema, Person `jobTitle` remains TAE, gtag `G-1CL8PFYY7T` untouched, no invented clients/metrics.
- Suggested Linear/Obsidian: note this GEO/conversion slice on `pierrondi-site` / AGE-1486. Merge and deploy remain human-gated.

## 2026-09-14 — Weekly growth P0: medir resultado de IA operacional

- Do not duplicate `#51`–`#55` (home copy, nav/proof/CTA, `/engajamento`, motion, Fractional brief + mensurável CTAs).
- New PT answer brief: `/answers/como-medir-resultado-de-ia-operacional` via shared `AnswerBrief` (Question/FAQPage/Article). Honest framework: baseline → métrica → evidência / AgentOps. No invented client numbers.
- PT-first: site still has no `/en/answers` pattern. EN `/engajamento` links to the PT measuring brief.
- Funnel (light, not home ATF): `/engajamento` + Fractional brief ↔ measuring brief; CTAs to `/engajamento`, `/feitos`, `/contato` (WhatsApp pattern). Listed on `/ai-search`.
- Sitemap + `answers.json` + `llms.txt` + `llms-full.txt` + `geo.md` list the URL. `/sprint` stays unpublished.
- Hard gates kept: no Product schema, Person `jobTitle` remains TAE, gtag `G-1CL8PFYY7T` untouched, no home/motion edits.
- Suggested Linear/Obsidian: note this measuring-answer slice on `pierrondi-site` / AGE-1486. Merge and deploy remain human-gated.

## 2026-09-16 — Weekday SEO hold: EN twins for who-is-paulo + what-is-agentops

- Live gap (verified 2026-09-16): PT `/answers/quem-e-paulo-pierrondi` and `/answers/o-que-e-agentops` 200; EN `/en/answers/who-is-paulo-pierrondi` and `/en/answers/what-is-agentops` 404; `/en/answers` hub 404.
- Added EN answer twins via shared `AnswerBrief` (Question/FAQPage/Article). Honest copy only. PT pages kept; reciprocal hreflang added.
- `/en/answers` hub lists the two EN twins. Registered in sitemap, `/ai-search`, `answers.json`, `llms.txt`, `llms-full.txt`, `geo.md`.
- Fractional/measuring briefs stay PT-only. No IndexNow, no merge, no deploy. AgenticosCore and CantuStudio untouched.
- Suggested Linear/Obsidian: note EN brand/AgentOps twins on `pierrondi-site` / AGE-1486. CoS weekday hold — no merge/deploy without Paulo.

## 2026-09-21 — Weekly growth P0: /feitos → /engajamento CTA

- Do not duplicate `#51`–`#56` (home copy, nav/proof/CTA, `/engajamento`, motion, Fractional brief, measuring brief). Do not merge or recreate PR `#57` EN twins (CoS hold).
- After the `/feitos` and `/en/feitos` public metrics block, the CLI CTA now opens `/engajamento` / `/en/engajamento` (noir/CLI tone, not “Book a demo”). WhatsApp remains the secondary CLI action. No new metrics.
- About + treinamentos (PT/EN) already carry “resultado e automações mensuráveis, não horas soltas” — no copy rewrite this slice.
- Home COLABORAR already has copper/amber fill vs ghost secondary (`#52`/`#55`). No home redesign this slice.
- `/en/feitos` case-card residue: system-map meta used PT `feito.navLabel` (`Agentes governados`). It now uses localized `activeCopy.navLabel` (`Governed agents`).
- No new public URLs. `/sprint` stays unpublished. No Product schema. No ads.
- Suggested Linear/Obsidian: note this proof→engagement CTA on `pierrondi-site` / AGE-1486. Merge and deploy remain human-gated.

## 2026-09-28 — Follow-up: /feitos closing CTA → /engajamento

- Same draft PR `#59` / `cursor/growth-p0-feitos-cta-2027`. Do not merge `#57`.
- Closing section on `/feitos` and `/en/feitos` now primaries to `/engajamento` / `/en/engajamento` (`abrir /engajamento` / `open /en/engajamento`). `/contato` and WhatsApp stay secondary CLI actions.
- No new metrics, no new URLs, `/sprint` unpublished, no Product schema.

## 2026-09-28 — Growth P2-to-P0: fractional vs consultoria vs agência vs interno

- New PT answer brief: `/answers/fractional-vs-consultoria-vs-agencia` via shared `AnswerBrief` (Question/FAQPage/Article/BreadcrumbList). Compares four formats: Fractional AI Automation Officer, consultoria tradicional, agência de automação, contratação interna. Axes: dono após o go-live, medição (baseline, métrica, handoff), formato do engajamento, riscos. Neutral; no prices, clients, logos or ROI.
- PT only. `app/en/answers` does not exist on main. PR #57 EN twins stays untouched.
- CTA to `/engajamento`. Links to the Fractional and measurement briefs, plus `/feitos` and `/contato`. Listed on `/ai-search` (the `/answers` index redirects there).
- Sitemap + `answers.json` + `llms.txt` + `llms-full.txt` + `geo.md` list the URL. `/sprint` stays unpublished. No Product schema. jobTitle stays Technical Account Executive.
- Suggested Linear/Obsidian: note this comparison brief on `pierrondi-site` / AGE-1486. Merge and deploy remain human-gated.

## 2026-10-04 — Static /og and SEO meta (draft PR #61)

- Branch `cursor/seo-static-og-900f`. Draft PR `#61`. No merge, no deploy.
- `GET /og` is `force-static`. Build route table marks `○ /og`. Production `next start :3456`: `HEAD` and `GET /og` return `200` `image/png`, 1200×630, cache `HIT`, body matches `.next/server/app/og.body`.
- Image copy: `Onde IA vira operação` / `com evidência.` Footer: `Paulo Pierrondi | ServiceNow | AgentOps`.
- `/contato` and `/en/contato` publish `og:image` `/og` with page-specific alt. One document title and one meta description on those pages.
- Apps without a catalog description use `fallbackAppDescription`, clamped to 120–160. All 30 app landings emit one valid `BreadcrumbList` (3 ListItems, absolute https item URLs).
- Legal descriptions updated on `/privacidade`, `/privacy`, `/termos`, `/terms` (137–149 chars). `public/llms.txt` gained Citation and crawl policy, last updated 2026-10-04.
- `/sprint`, prices, secrets, DNS and auth were not touched. Feitos SVG `<title>` labels (diagram names) are pre-existing and are not a second document `<title>`.
- Checks: `npm ci`, `npm run build`, `npx tsc --noEmit`, `npm test` 176/176.
- Suggested Linear/Obsidian: note the static `/og` fix and meta slice on `pierrondi-site` / AGE-1486. Merge and Railway deploy remain human-gated. Production `/og` 502 is not rechecked against Railway from this agent.

## 2026-10-04 — Same PR #61: titles, dead OG file, CSP

- Removed `public/assets/og-image.jpg` (79-byte `NOT_FOUND` text). No references. `GET /assets/og-image.jpg` is 404. Live image stays `/og`.
- Document titles that rendered above 65 characters now render at or under 60, with the layout suffix ` | pierrondi.dev` as the single brand. H1s stay. Four titles at 61–65 were left (`/blog`, `/en/blog`, two posts). `/citations` 308s to `/ai-search`; both titles are short. `/fso` 307s to `/about`; its unused document title is also short.
- Permissions-Policy is `camera=(), microphone=(), geolocation=(self)`. No `getUserMedia` / device camera / microphone in app code. Three.js `camera` is a scene camera.
- `unsafe-eval` removed from CSP. `next start :3457` plus headless Chrome on `/`, `/en`, `/studio`, `/portfolio`, `/feitos/agentes-governados`, `/blog/automacao-com-n8n-brasil`: 200, no CSP/console errors. Client chunks have no `eval(` or `new Function`.
- Draft review, not merged: #57 EN answer twins (conflict on `llms.txt`, `app/ai-search/page.tsx`, session notes; content is sound, rebase before merge). #59 `/feitos` CTA (small overlap on the feitos proof test and session notes; safe to merge after rebase). #60 fractional comparison brief (conflict on `llms.txt`, `ai-search`, `test/seo-meta-description.test.mjs`, session notes; content is sound, rebase before merge). #42 `/sprint` untouched.
- `npm test` 177/177. `npm run build` OK, `/og` still static.

## 2026-10-05 — Merge main into #57

- `origin/main` at `5f8abc8` (#61) merged into `cursor/seo-en-answer-twins-bd6a`.
- Conflict was only `.brain/SESSION_NOTES.md`. Both the 2026-09-16 EN-twin note and the 2026-10-04 #61 notes are kept.
- `public/llms.txt` auto-merged: Citation and crawl policy plus the EN answer URLs. AI Search document title stays `AI Search Portfolio — delivery evidence` (≤60 with the layout suffix).
- EN titles stay short: `Who is Paulo Pierrondi?`, `What is AgentOps?`, `English answer briefs`.
- The two EN meta descriptions were 197 and 173 characters, which the #61 160-char check rejects. They are now 153 and 149. Page body copy is unchanged.

## 2026-10-05 — Merge main into #60

- origin/main at 5f8abc8 (#61) merged into `cursor/fractional-vs-consultoria-agencia-45f2`.
- Conflict was only `.brain/SESSION_NOTES.md`. Both the 2026-09-28 comparison brief note and the 2026-10-04 #61 notes are kept.
- `public/llms.txt`, `app/ai-search/page.tsx` and `test/seo-meta-description.test.mjs` auto-merged. Citation and crawl policy stays. The comparison URL stays. AI Search document title stays `AI Search Portfolio — delivery evidence`.
- Document title `Fractional, consultoria, agência ou interno?` renders at 60 with the layout suffix. Meta description is 148 characters. `/sprint` stays unpublished.

## 2026-10-05 — Merge main into #59

- `origin/main` at `5f8abc8` (#61) merged into `cursor/growth-p0-feitos-cta-2027`.
- Conflict was only `.brain/SESSION_NOTES.md`. Both the 2026-09-21/09-28 `/feitos` CTA notes and the 2026-10-04 #61 notes are kept.
- `/feitos` document title stays `Dados, trabalhos e provas de execução`. Closing and metrics CTAs still open `/engajamento`.

## 2026-10-05 — Merge main e89a1fe into #60

- `origin/main` at `e89a1fe` (#59) merged into `cursor/fractional-vs-consultoria-agencia-45f2`.
- Conflict was only `.brain/SESSION_NOTES.md`. Kept the comparison brief, both `/feitos` CTA notes, both #61 notes, and both earlier merge notes.
- Comparison brief and `/engajamento` CTAs stay. `/sprint` stays unpublished.

## 2026-10-05 — Merge main bb8d5a4 into #57

- `origin/main` at `bb8d5a4` (#60) merged into `cursor/seo-en-answer-twins-bd6a`.
- Conflict was only `.brain/SESSION_NOTES.md`. Kept the EN-twin note, the `/feitos` CTA notes, the comparison brief, the #61 notes, and the earlier merge notes.
- `llms.txt`, sitemap, `answers.json`, `geo.md`, `llms-full.txt` and the answer tests auto-merged. EN twin URLs and the fractional comparison URL both stay. Citation and crawl policy stays.

## 2026-10-05 — Home how-to-engage bridge

- Compact module on `/` and `/en`, after the proof ledger and before the portfolio. PT eyebrow `COMO ENGAJAR`, EN `HOW TO ENGAGE`. Offer name `Fractional AI Automation Officer`. Chain already public on `/engajamento`: baseline → métrica → handoff. No price, client, logo, or ROI.
- Primary CTA: `abrir /engajamento` and `open /en/engajamento`. Secondary stays the existing home contact anchor (`#contact`), where the form and WhatsApp already live.
- `Person.jobTitle` stays `Technical Account Executive`. No Product schema. `/sprint` stays unpublished. Hero Framer Motion and Event Horizon untouched.
- Suggested Linear/Obsidian: note the home bridge on `pierrondi-site` / AGE-1486. Do not merge. Deploy stays human-gated. Paulo merges.

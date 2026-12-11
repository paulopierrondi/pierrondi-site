# AGE-5495 — selo de status do CantuStudio em uma linha

A mudança é só de texto, no status do CantuStudio em `components/portfolio/portfolio-catalog.ts`:

- PT: "Produto multiplataforma publicado" (33 caracteres) → "Multiplataforma · publicado" (27)
- EN: "Published multi-platform product" (32) → "Multi-platform · published" (26)

O rótulo à esquerda do card já diz "Produto". `kind`, `evidence` e `visibility` continuam `product`, `public-url` e `public`, e o teste confere isso.

O teste `test/portfolio-recent-badges.test.mjs` deixa de ter exceções: agora todos os selos de "Produtos recentes" ficam limitados a 30 caracteres.

## Medição

Medido em `/portfolio` e `/en/portfolio`, a 320, 375, 768, 1024 e 1280, nos 15 selos de "Produtos recentes":

| | ANTES (produção, `main` 41c300b) | DEPOIS (`next start` local deste branch) |
|---|---|---|
| Selo do CantuStudio em 320 | 2 linhas (32px) | 1 linha (24px) |
| Card do CantuStudio em 320 | 449px | 441px |
| Selos em 2 linhas, em qualquer largura | 2 (CantuStudio, PT e EN a 320) | 0 |
| Outros selos ou cards alterados | — | 0 |
| Rolagem lateral / erros de console | não / 0 | não / 0 |

Capturas: `before-cantustudio-320.png`, `after-cantustudio-320.png` e `after-cantustudio-1280.png`.

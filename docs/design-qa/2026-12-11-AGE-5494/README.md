# AGE-5494 — selo de status do CotaPulse em uma linha

A mudança é só de texto, no status do CotaPulse em `components/portfolio/portfolio-catalog.ts`:

- PT: "Produto funcional · acesso protegido" (36 caracteres) → "Funcional · acesso protegido" (28)
- EN: "Functional product · protected access" (37) → "Functional · protected access" (29)

O rótulo à esquerda do card já diz "Produto". A `visibility` continua `protected`, porque é inferida de "protegido"/"protected".

## Medição

Medido em `/portfolio` e `/en/portfolio`, a 320, 375, 768, 1024 e 1280, nos 15 selos de "Produtos recentes":

| | ANTES (produção, `main` 80af365) | DEPOIS (`next start` local deste branch) |
|---|---|---|
| Selo do CotaPulse em 320 | 2 linhas (32px) | 1 linha (24px) |
| Selo do CotaPulse em 1280 | 2 linhas (32px) | 1 linha (24px) |
| Card do CotaPulse em 320 | 464px | 456px |
| Outros selos alterados | — | 0 |
| Rolagem lateral / erros de console | não / 0 | não / 0 |

Em 1280 (PT), os outros 3 cards da mesma linha da grade também ficam 8px mais baixos (452 → 444px). Era o selo de 2 linhas que esticava a linha inteira.

## Fica de fora

O selo do CantuStudio (33/32 caracteres) ainda quebra em 2 linhas em 320px, antes e depois. Não fazia parte do pedido. O teste `test/portfolio-recent-badges.test.mjs` registra isso em `KNOWN_LONG_BADGES` e bloqueia qualquer selo novo acima de 30 caracteres.

Capturas: `before-cotapulse-{320,1280}.png` e `after-cotapulse-{320,1280}.png`.

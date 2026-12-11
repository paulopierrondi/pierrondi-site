# AGE-5489 — card da Deixa no portfólio

O card fica em `/portfolio` e `/en/portfolio`. Seu botão "Baixar para Mac" / "Download for Mac" aponta para `/downloads/deixa`, um 307 para o DMG notarizado da Deixa 0.2.12.

## ANTES (produção, `main` 0f2cb6b)

- As duas páginas respondem 200 em 375 e 1280, com os esquemas claro e escuro emulados. O site é só escuro (`DESIGN.md`).
- `scrollWidth` é igual à largura da viewport e o console não tem erros.
- Não existe card da Deixa.

## DEPOIS (`next start` local deste branch)

| Largura | Rolagem lateral | Erros de console | Selo de status | Botão |
|---|---|---|---|---|
| 320 | não | 0 | 180×24, 1 linha | 112×24 |
| 375 | não | 0 | 180×24, 1 linha | 112×24 |
| 768 | não | 0 | 180×24, 1 linha | 112×24 |
| 1024 | não | 0 | 180×24, 1 linha | 112×24 |
| 1280 | não | 0 | 180×24, 1 linha | 112×24 |

- O botão `/downloads/deixa` responde 307 para `deixa-v0.2.12/Deixa-0.2.12-arm64.dmg`. É um `<a>` simples, sem prefetch e sem `target`.
- O contador do portfólio e o `numberOfItems` do JSON-LD passam de 79 para 80.
- Na 1ª versão, o status `App macOS · Apple Silicon · macOS 15+` (37 caracteres) quebrava o selo em duas linhas em 1280 e cobria o rótulo do card. Ele virou `Mac Apple Silicon · macOS 15+` (29 caracteres), com os mesmos fatos. O teste trava o limite de 30 caracteres.
- Achados que já existiam e ficaram fora do escopo:
  - os botões dos cards têm 24 px de altura: atendem o mínimo de 2.5.8 (24×24), mas não o padrão de 44 px da agência;
  - o selo do CotaPulse já quebra em 2 linhas em 320 e 1280.

Capturas: `recent-deixa-375.png` e `recent-deixa-1280.png`.

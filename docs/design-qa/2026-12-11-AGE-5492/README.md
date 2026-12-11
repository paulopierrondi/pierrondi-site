# AGE-5492 — botões dos cards do portfólio com alvo de toque de 44px

A mudança é só de CSS (`components/portfolio/PortfolioExperience.module.css`):

- `.recentGrid article > a` e `.catalogCard > a` ganham `min-height: var(--font-size-display-md)` (44px). É o mesmo padrão de `app/apps/directory.module.css`.
- A área cresce 10px para cima e para baixo. As margens compensam (topo −10px, base −10px), então o texto e a altura do card ficam onde estavam.

## Medição

Medido em `/portfolio` e `/en/portfolio`, a 320, 375, 768, 1024 e 1280 (61 botões por página):

| | ANTES (produção, `main` 06c08ab) | DEPOIS (`next start` local deste branch) |
|---|---|---|
| Altura dos botões | 24px (610 de 610) | 44px (610 de 610) |
| Abaixo de 44px | 610 | 0 |
| Ícone do botão mudou de lugar no card | — | 0 de 610 |
| Altura do card mudou | — | 0 de 610 |
| Altura da página mudou | — | 0 de 10 combinações |
| Rolagem lateral / erros de console | não / 0 | não / 0 |

Foco por teclado: `:focus-visible` com outline sólido de 2px, desenhado em volta da área de 44px, em 375 e 1280. Capturas: `focus-recent-375.png` e `focus-recent-1280.png`.

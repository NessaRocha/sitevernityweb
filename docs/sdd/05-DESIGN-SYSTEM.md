# 05 — Design System

**Standard:** pilares 07, 08, 11, 32.

## Princípio

Design system da Vernity e do Starter deve servir **usuário, negócio, busca e acesso** — não só estética.

Personalização de cliente **não** é troca de paleta isolada.

## Confirmado no código (as-is)

- Fontes Google Geist / Geist Mono via `next/font` em `src/app/layout.tsx`.
- Tailwind CSS 4 (`package.json`).
- Tema `theme-color` / tile `#180909` no layout.
- Flags de a11y em `src/lib/config.ts`: skip to content, focus visible, reduced motion; `highContrast: false`.

Tokens da Home comercial (Etapa 04B, evoluem o tema existente):

- fundo `--vernity-bg` / `#110909`
- superfície `#180909`
- vermelho de hierarquia `red-700` / `red-800` (CTA), `red-400` (rótulos)
- texto branco / `zinc-300`
- `--section-y` 4.5rem (mobile) / 6.5rem (desktop)
- foco visível global (`:focus-visible`) e `.vernity-focus`

Não redesenhar as demais rotas nesta etapa.

## Requisitos futuros (sem implementação agora)

- Contraste e foco visível (ver [`07-ACCESSIBILITY-SPEC.md`](07-ACCESSIBILITY-SPEC.md)).
- Áreas de toque adequadas; não depender só de cor.
- Respeitar `prefers-reduced-motion`.
- Componentes reutilizáveis com API estável ([`17-COMPONENT-RULES.md`](17-COMPONENT-RULES.md)).
- Imagens com formatos modernos quando adequado ([`08-PERFORMANCE-SPEC.md`](08-PERFORMANCE-SPEC.md)).

Biblioteca de componentes (Storybook ou equivalente): [TO BE DEFINED] — não adicionar ferramenta sem custo/manutenção documentados.

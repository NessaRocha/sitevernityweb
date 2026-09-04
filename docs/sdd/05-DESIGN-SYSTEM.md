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

Tokens nomeados, escala tipográfica, grid, componentes oficiais: [TO BE ANALYZED] em CSS/componentes. Design system “empresa” (logo, voz visual, motion): [TO BE DEFINED]. Direção do site oficial (dark / vermelho / branco; evitar glow e estética gamer): [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §N — **não redesenhar na 04A**.

## Requisitos futuros (sem implementação agora)

- Contraste e foco visível (ver [`07-ACCESSIBILITY-SPEC.md`](07-ACCESSIBILITY-SPEC.md)).
- Áreas de toque adequadas; não depender só de cor.
- Respeitar `prefers-reduced-motion`.
- Componentes reutilizáveis com API estável ([`17-COMPONENT-RULES.md`](17-COMPONENT-RULES.md)).
- Imagens com formatos modernos quando adequado ([`08-PERFORMANCE-SPEC.md`](08-PERFORMANCE-SPEC.md)).

Biblioteca de componentes (Storybook ou equivalente): [TO BE DEFINED] — não adicionar ferramenta sem custo/manutenção documentados.

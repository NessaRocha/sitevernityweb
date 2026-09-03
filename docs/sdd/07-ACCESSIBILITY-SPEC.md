# 07 — Accessibility Spec

**Standard:** pilar 07. Regra: `.cursor/rules/vernity-accessibility.mdc`.

## Princípio

Acessibilidade é **requisito de entrega**, não sprint opcional.

Referência: **WCAG vigente**. Nível-alvo deste produto e dos entregáveis de cliente: [TO BE DEFINED]. Versão WCAG a citar em contratos: [RESEARCH REQUIRED] (manter alinhado ao W3C vigente na data da entrega).

## Requisitos

- HTML semântico primeiro; ARIA só para complementar
- Operação por teclado e ordem de foco visível
- Contraste
- Labels e nomes acessíveis
- Alt text pertinente (não vazio genérico em conteúdo significativo)
- Mensagens de erro compreensíveis, ligadas ao campo
- Formulários usáveis com leitor de tela
- `prefers-reduced-motion`
- Áreas de toque
- Zoom e reflow; layout responsivo
- Não transmitir informação só por cor

## Confirmado (as-is)

- `config.accessibility`: skipToContent, focusVisible, reducedMotion.
- Template `src/templates/a11yalt/` e prompt `.cursor/prompts/fix-accesibility-issue.md` (grafia histórica).
- Copy/hero legado em `homepage/data.ts` ainda fala de ADA/lawsuit em inglês — **não alterar agora**. Relação ADA (EUA) vs. legislação BR: [RESEARCH REQUIRED] para claims comerciais futuros. Não prometer conformidade jurídica sem evidência.

Auditoria atual (axe, Lighthouse a11y, teclado): [TO BE ANALYZED].

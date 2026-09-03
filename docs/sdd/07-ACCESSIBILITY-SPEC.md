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

Auditoria atual (axe, Lighthouse a11y, teclado): [TO BE ANALYZED] — exige execução real, não inspeção estática.

## Corrigido na Etapa 03 (pequeno e seguro)

- `lang="pt-BR"` no `layout.tsx`.
- Skip link real ("Pular para o conteúdo") com destino `#conteudo`, coerente com `config.accessibility.skipToContent`.
- `@media (prefers-reduced-motion: reduce)` centralizado em `globals.css`, neutralizando animações e transições.
- `h1` duplicado: o título da seção de contato virou `h2` (a página mantém um único `h1`).
- ARIA indevida no `h1` do banner (`aria-live` e `aria-label` que substituíam o texto real) e `aria-label` que sobrescrevia o parágrafo de descrição.
- `tabIndex={0}` com handler decorativo nas skills, que criava paradas de teclado sem ação.

## Adiado para Design System / QA

Contraste sobre imagem, ordem de foco no menu mobile, CTAs do hero ocultos no mobile, formulário claro em seção escura e títulos duplicados na área de contato. Exigem decisão visual e teste em runtime.

Nenhuma conformidade WCAG é declarada.

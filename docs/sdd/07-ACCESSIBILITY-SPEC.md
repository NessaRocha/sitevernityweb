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

## Corrigido na Etapa 24 (refatoração)

- Skip link aponta para `<main id="conteudo">` (focável).
- Anel de foco visível em links, botões e campos, não só na classe `.vernity-focus`.
- Menu mobile fecha com Escape e devolve o foco ao botão.
- Formulário de `/contato/`: `required`/`aria-required`, erros ligados ao campo, aviso único com `role="alert"`.
- Links que abrem outra janela (WhatsApp, Instagram, Google) anunciam isso.
- `prefers-reduced-motion` já existia; Hero/banner não ficam invisíveis quando o movimento é reduzido.
- Template `/templates/a11yalt/` **não** foi reescrito (legado).

Nenhuma conformidade WCAG é declarada. Contraste fino sobre imagem e redesign de paleta continuam para Design System.

## Adiado para Design System / QA

Contraste sobre imagem, CTAs do hero ocultos no mobile (se ainda ocorrer) e títulos duplicados em rotas legado. Exigem decisão visual e teste em runtime.

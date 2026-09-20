# 10 — Quality / QA

**Standard:** pilares 12, 24, 27. Regra: `.cursor/rules/vernity-quality.mdc`.

## Princípio

Build verde **não** é Done.

## Verificar quando aplicável

Requisito · funcionalidade · regressão · console · links · formulários · loading · erro · sucesso · responsividade · acessibilidade · SEO · performance · browsers relevantes.

Toda feature precisa de **critérios de aceite** no SDD ou no pedido.

## Quality Gate (produção)

BUILD → FUNCTIONAL QA → RESPONSIVE → ACCESSIBILITY → SEO → PERFORMANCE → SECURITY → ANALYTICS → CONTENT → QUALITY GATE → PRODUCTION

Falha crítica **impede** release.

Definição de browsers-alvo e viewports: Chrome/Safari/Firefox atuais no desktop; Safari iOS e Chrome Android no celular. Viewports de revisão (Etapa 26): **360px, 390px, 430px**, depois tablet, desktop e wide. Suíte de testes automatizados existente: [TO BE ANALYZED].

## Definition of Done (aplicável)

Ver checklist no [`VERNITY-STANDARD.md`](../../VERNITY-STANDARD.md) seção 27.

## Relação com regras Cursor antigas

`.cursor/rules/global.mdc` pede para **nunca executar comandos**. Isso **conflita** com QA (testar, lint, build). Fonte de verdade para agentes da fundação v1.0: Standard + `vernity-*.mdc`. Resolução formal do conflito das regras antigas: [TO BE DEFINED] (não apagar arquivos nesta etapa além do que foi pedido para criar).

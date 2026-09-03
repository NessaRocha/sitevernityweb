# 14 — Scalability, Cost & Isolation

**Standard:** pilares 04, 05, 26. ADRs 004, 008. Regra: `.cursor/rules/vernity-cost-scalability.mdc`.

## Cost by Design

Antes de serviço externo: custo, free tier, uso comercial, limites, overage, cobrança automática, custo de escala, pagador, owner, lock-in, alternativa.

Custos variáveis do cliente **não** são subsidiados em silêncio pela Vernity.

## Isolation by Client

Não misturar credenciais, tokens, dados, automações, contas ou billing entre clientes. Falha A não compromete B.

## Client Ownership

Domínio, hosting, Google, Meta, analytics, banco e infra dedicada: **cliente**, sempre que tecnicamente possível. Vernity: acessos mínimos.

## Operational scalability

Pergunta repetida → UX → produto → docs → tutorial → automação. Humano por último.

Métricas internas: ver [`02-BUSINESS-MODEL.md`](02-BUSINESS-MODEL.md). Valores: [TO BE DEFINED] quando houver operação recorrente.

Infra compartilhada vs. dedicada por faixa de cliente: [TO BE DEFINED]. Não desenhar multi-tenant inseguro “para economizar”.

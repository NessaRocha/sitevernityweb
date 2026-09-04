# 02 — Business Model

**Standard:** pilares 01, 02, 25, 26.

## Motivo de existir

A Vernity não vende tecnologia por tecnologia. Vende **resultado empresarial** com experiência de uso e mensuração.

Perguntas obrigatórias por funcionalidade ou módulo:

1. Qual problema resolve?
2. Para quem?
3. Qual resultado esperado?
4. Como será medido?
5. É realmente necessária?

## Receita

Três camadas (sem valores além do piso provisório):

1. **Implementation Revenue** — produtos de entrada e soluções de implantação (Diagnóstico, SEO Start, Landing, Agenda, Automate, Presence, Flow, Custom).
2. **Recurring Revenue** — continuidade: Care, Growth recorrente, Flow Care.
3. **Expansion Revenue** — novo escopo contratado por cliente existente (nova landing, novo módulo, nova integração, novo funil). **Não** se confunde com suporte.

Recorrência **não** cria vendor lock-in. Client Ownership permanece (ADR-002, ADR-010).

Preço e escopo do Care: [TO BE DEFINED]. Unit economics, margem e horas-alvo: [TO BE DEFINED].

## Catálogo de produtos

A Vernity adota **serviços produtizados** (ADR-020): escopo fechado, entrega replicável e fronteira de suporte explícita, com Custom para o que não couber no padronizado.

Catálogo completo, Product Ladder, classificação de custos externos e Product Profitability Gate: [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md). Cada produto tem spec própria derivada de [`products/PRODUCT-SPEC-TEMPLATE.md`](products/PRODUCT-SPEC-TEMPLATE.md).

Este documento **não** duplica o catálogo.

## Preço

Preço é variável comercial, não regra técnica. Nenhum preço publicado no site nesta fase.

| Oferta | Preço | Status |
| --- | --- | --- |
| Vernity Presence | implantação a partir de **R$ 4.500** | Piso provisório **interno**. **Não hardcoded** no produto/site sem aprovação (ADR-014). |
| Demais produtos | — | [TO BE DEFINED] após validação de unit economics |

Escopo exato incluso no Presence (páginas, SEO, dashboard, agenda, etc.): [TO BE DEFINED] — ver [`products/solutions/presence.md`](products/solutions/presence.md).

## Scope & profitability

Nada entra “porque dá para fazer”. Avaliar valor percebido, tempo, complexidade, custo, manutenção, suporte, escala, margem e risco.

Mudanças fora do escopo: registrar (decisão + impacto). Evitar scope creep.

## Métricas internas futuras (sem números inventados)

MRR · ARPA · Churn · Gross Margin · Support Load · Implementation Hours · Rework Rate · Autonomy Rate · Expansion Revenue

Objetivo: crescer receita **sem** crescimento proporcional da carga operacional.

## Relação com o site oficial

O site `https://vernityweb.com.br` (canonical oficial, ADR-015) é canal de aquisição da **empresa**, não portfólio pessoal permanente. Arquitetura de aquisição: [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) (necessidade do visitante → produto interno). Conversão e modelo do lead: [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md). Copy atual no código ainda é portfólio — conflito até a implementação. Preço fora do site.

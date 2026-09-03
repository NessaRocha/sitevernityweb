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

1. **Implementation Revenue** — implantação (ex.: Vernity Presence).
2. **Recurring Revenue** — Care / operação contínua (monitoring, maintenance, analytics, SEO, optimization, automation health, evolução técnica no escopo do Care).
3. **Expansion Revenue** — módulos e funcionalidades fora do Care.

Recorrência **não** cria vendor lock-in. Client Ownership permanece (ADR-002, ADR-010).

Preço e escopo do Care: [TO BE DEFINED]. Unit economics, margem e horas-alvo: [TO BE DEFINED].

## Oferta confirmada (provisória)

| Oferta | Preço | Status |
| --- | --- | --- |
| Vernity Presence | implantação a partir de **R$ 4.500** | Referência comercial provisória. **Não hardcoded** no produto/site sem aprovação (ADR-014). |

Escopo exato incluso no Presence (páginas, SEO, dashboard, agenda, etc.): [TO BE DEFINED].

## Scope & profitability

Nada entra “porque dá para fazer”. Avaliar valor percebido, tempo, complexidade, custo, manutenção, suporte, escala, margem e risco.

Mudanças fora do escopo: registrar (decisão + impacto). Evitar scope creep.

## Métricas internas futuras (sem números inventados)

MRR · ARPA · Churn · Gross Margin · Support Load · Implementation Hours · Rework Rate · Autonomy Rate · Expansion Revenue

Objetivo: crescer receita **sem** crescimento proporcional da carga operacional.

## Relação com o site oficial

O site `https://vernityweb.com.br` (canonical oficial, ADR-015) é canal de aquisição da **empresa**, não portfólio pessoal permanente. Conversão principal e modelo do lead: [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md). Conteúdo comercial atual vs. destino: [TO BE ANALYZED] / [TO BE DEFINED] (ver [`04-SITE-ARCHITECTURE.md`](04-SITE-ARCHITECTURE.md)).

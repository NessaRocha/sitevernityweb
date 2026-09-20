# Vernity — Product Catalog

**Status:** ACCEPTED (arquitetura) · **Version:** 1.0.0 · **Data:** 2026-09-03  
**Standard:** pilares 01, 02, 03, 04, 05, 14, 22, 25, 26. ADR-020.  
**Escopo desta versão:** arquitetura comercial documental. Nenhum produto foi implementado.

## Princípio comercial

A Vernity **não vende horas de desenvolvimento**. Vende soluções digitais com objetivo claro.

Todo produto responde: qual problema resolve; para quem; qual resultado espera gerar; como é entregue; como é medido; o que inclui; o que **não** inclui; quanto esforço operacional exige; quais custos externos podem existir; como o cliente permanece autônomo depois da entrega.

Sem upsell artificial. O cliente compra o que resolve o problema dele.

## Catálogo

### Entrada / avulsos

| Produto | Objetivo | Spec |
| --- | --- | --- |
| Vernity Diagnóstico Digital | Avaliar a presença digital atual e priorizar | [entry/diagnostic-digital.md](entry/diagnostic-digital.md) |
| Vernity SEO Start | Corrigir a fundação de SEO de um site existente | [entry/seo-start.md](entry/seo-start.md) |
| Vernity Landing | Página orientada a uma conversão específica | [entry/landing.md](entry/landing.md) |
| Vernity Agenda | Experiência de agendamento estruturada | [entry/agenda.md](entry/agenda.md) |
| Vernity Agenda+ | Confirmações, lembretes e integrações | [entry/agenda-plus.md](entry/agenda-plus.md) |
| Vernity Automate | Automatizar um processo repetitivo delimitado | [entry/automate.md](entry/automate.md) |

### Soluções principais

| Produto | Objetivo | Spec |
| --- | --- | --- |
| Vernity Presence | Presença digital empresarial completa | [solutions/presence.md](solutions/presence.md) |
| Vernity Growth | Evolução contínua baseada em dados | [solutions/growth.md](solutions/growth.md) |
| Vernity Flow | Conectar sistemas, ferramentas e processos | [solutions/flow.md](solutions/flow.md) |
| Vernity Custom | O que não cabe no padronizado | [solutions/custom.md](solutions/custom.md) |

### Recorrência

| Produto | Objetivo | Spec |
| --- | --- | --- |
| Vernity Care | Saúde técnica e continuidade operacional | [recurring/care.md](recurring/care.md) |
| Vernity Growth (recorrente) | Care + evolução orientada a dados | [recurring/growth-recurring.md](recurring/growth-recurring.md) |
| Flow Care | Operação de automações críticas | [recurring/flow-care.md](recurring/flow-care.md) |

## Product Ladder (lógica, não obrigação)

```
ENTRADA        Diagnóstico · SEO Start · Landing · Agenda · Agenda+ · Automate
                                   ↓
SOLUÇÃO MAIOR  Presence · Growth · Flow · Custom
                                   ↓
CONTINUIDADE   Care · Growth recorrente · Flow Care
                                   ↓
EXPANSÃO       Novos módulos e projetos
```

**Não é caminho obrigatório.** O cliente pode entrar direto em qualquer produto compatível com a necessidade dele. Um cliente pode contratar só Care de um site que a Vernity não construiu, ou só uma Landing, e parar aí.

## Expansion Revenue

Cliente existente contratando **novo escopo**: nova landing, nova automação, novo módulo, nova integração, novo dashboard, nova página, nova unidade, novo funil.

Expansão **não é suporte**. Pedido fora do escopo do Care vira proposta de expansão, registrada — nunca absorvida em silêncio.

## Qualificação e direcionamento

Toda Product Spec tem, em `Ideal Customer`, uma seção **"Quando não é este produto"**.

Essas exclusões são **critério de qualificação e direcionamento**, não rejeição automática do lead. Um contato incompatível com o produto procurado continua sendo um contato válido: a incompatibilidade indica qual produto Vernity corresponde à necessidade real.

Regras:

1. Havendo correspondência clara, a spec **nomeia** o produto alternativo.
2. Não havendo correspondência clara, registra **avaliação necessária** — não se força direcionamento para vender algo que não resolve.
3. A exclusão nunca afrouxa escopo, limites ou critérios de qualificação do produto: ela redireciona, não flexibiliza.

Direcionamentos principais, na visão consolidada:

| Situação | Direcionamento |
| --- | --- |
| Site precisa ser reconstruído | Landing ou Presence, conforme a necessidade |
| Vários processos ou sistemas interdependentes | Flow (em vez de Automate) |
| Um processo isolado | Automate (em vez de Flow) |
| Sem fundação digital ou mensuração suficiente | Presence, SEO Start ou etapa de fundação |
| Necessidade inclui confirmação, lembrete ou mensageria | Agenda+ |
| Agenda base ainda não estruturada | Agenda antes do Agenda+ |
| Pedido de nova funcionalidade dentro de contrato recorrente | Projeto adicional no produto correspondente (Expansion Revenue) |
| Necessidade cabe em produto padronizado | Produto padronizado, não Custom |
| Cliente não sabe do que precisa | Diagnóstico Digital |
| Processo instável, dívida técnica herdada, sistema sem API, oferta indefinida | **Avaliação necessária** |

## Client Ownership (vale para todo o catálogo)

Pertencem ao **cliente**: domínio, Google/Google Cloud, Calendar, Meta, WhatsApp, analytics, dados e infraestrutura individual.

A Vernity analisa, projeta, configura, implementa, testa, documenta e treina — com os acessos mínimos necessários, revogáveis. O cliente continua dono da solução mesmo se encerrar a relação (ADR-002).

## Custos externos

Todo Product Spec tem a seção **External Costs** com uma destas classificações:

| Classificação | Significado |
| --- | --- |
| `NONE EXPECTED` | Sem custo externo esperado no escopo |
| `OPTIONAL` | Só existe se o cliente optar por algo adicional |
| `CLIENT-PAID` | Existe e é pago pelo cliente, na conta dele |
| `USAGE-BASED` | Varia com volume de uso |
| `TO BE DEFINED` | Depende de decisão ou pesquisa pendente |

Nunca afirmar custo zero permanente sem evidência. Preços de terceiros mudam: [RESEARCH REQUIRED] no momento da venda.

## Mensuração

Cada produto define, quando aplicável: objetivo de negócio, conversão principal, conversões secundárias, eventos, KPIs, baseline, métricas pós-implementação e nível de atribuição.

Atribuição: **Level 1 (digital)** · **Level 2 (lead)** · **Level 3 (receita)**. ROI financeiro **só** com Level 3 comprovado. Sem evidência, não se afirma receita (ver [`../11-MEASUREMENT-ANALYTICS.md`](../11-MEASUREMENT-ANALYTICS.md)).

## Support Load

Cada spec considera tempo de implantação, intervenção mensal esperada, suporte, documentação, treinamento e risco de dependência humana.

Métricas internas ainda sem dado real: `Implementation Hours` [TO BE MEASURED] · `Support Load` [TO BE MEASURED] · `Rework Rate` [TO BE MEASURED] · `Autonomy Rate` [TO BE MEASURED].

Operação: matriz consolidada em [`../../business/MATRIZ-SERVICOS.md`](../../business/MATRIZ-SERVICOS.md) — não substitui esta spec.

## Product Profitability Gate

Antes de um produto entrar comercialmente no catálogo, avaliar: valor percebido; problema resolvido; replicabilidade; tempo de entrega; custo; custo recorrente; suporte; margem; risco; possibilidade de documentação; autonomia; escalabilidade.

Um produto não entra só porque é tecnicamente construível.

Estado atual do gate: **nenhum produto deste catálogo passou pelo gate com dados reais** — todos estão em arquitetura aprovada com unit economics [TO BE DEFINED].

## Preço

Preço é **variável comercial**, não regra técnica. Não vira regra em `.cursor/rules` nem valor fixo no produto.

- Vernity Presence: piso provisório **interno** de R$ 4.500 (ADR-014).
- Demais produtos: [TO BE DEFINED] após validação de unit economics.
- **Nada de preço publicado no site nesta fase.**

Inconsistência conhecida: `.cursor/rules/vernity-core.mdc` cita hoje o valor do piso. Remoção do número das regras técnicas: [TO BE DEFINED] — não alterado nesta etapa, que mexe apenas em `docs/sdd/`.

## Convenção de identificadores

Identificadores estáveis para uso em formulários, mensuração e dashboards. Label comercial pode mudar; o `id` não.

| id | Label atual |
| --- | --- |
| `diagnostic` | Vernity Diagnóstico Digital |
| `seo-start` | Vernity SEO Start |
| `landing` | Vernity Landing |
| `agenda` | Vernity Agenda |
| `agenda-plus` | Vernity Agenda+ |
| `automate` | Vernity Automate |
| `presence` | Vernity Presence |
| `growth` | Vernity Growth |
| `flow` | Vernity Flow |
| `custom` | Vernity Custom |
| `care` | Vernity Care |
| `growth-recurring` | Vernity Growth (recorrente) |
| `flow-care` | Flow Care |
| `other` | Não sei / outro assunto |

Ver uso previsto em [`../23-LEAD-CAPTURE.md`](../23-LEAD-CAPTURE.md).

## Decisões abertas

Nomes comerciais finais; escopo fechado de cada produto; preços e unit economics; quais produtos entram na primeira leva de venda; ferramenta de agendamento; se Diagnóstico é pago ou gratuito; formato de entrega do Diagnóstico; limites numéricos do Care.

# Vernity Flow

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** solution (`flow`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Integrações: [`../../13-AUTOMATION-INTEGRATIONS.md`](../../13-AUTOMATION-INTEGRATIONS.md)

**Não implementado nesta etapa.**

## Problem

As ferramentas do negócio não conversam. O dado é digitado de novo em cada lugar, a informação chega atrasada e o processo depende de alguém lembrar de fazer.

## Ideal Customer

Negócio com mais de uma ferramenta em uso e processo que atravessa essas ferramentas.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- Há um processo só, isolado → avaliar **Automate**, mais barato e mais rápido.
- A necessidade é agendamento e mensageria → avaliar **Agenda** ou **Agenda+**.
- Os fluxos já existem e o que falta é monitorá-los → avaliar **Flow Care**.
- Envolve sistema de terceiro sem API disponível → **avaliação necessária** antes de qualquer proposta: sem interface de integração, não há Flow.

## Business Objective

Conectar sistemas, ferramentas e processos de forma modular, proporcional à necessidade real.

## Value Proposition

Integrações documentadas, isoladas e observáveis, feitas em APIs oficiais, sem prender o cliente a um intermediário.

## Included Scope

Conforme escopo: integrações; automações; CRM; agenda; formulários; workflows; notificações; dados; sistemas internos.

Cada fluxo herda a especificação obrigatória do **Automate**: trigger, inputs, process, outputs, failure handling, measurement, ownership.

## Out of Scope

Reescrever sistema do cliente. Licenças de software de terceiros. Operação diária dos fluxos. Monitoramento contínuo (isso é **Flow Care**). Integração com sistema sem API — verificar viabilidade antes de vender.

## Dependencies

Processos mapeados; acesso e documentação das ferramentas envolvidas; APIs disponíveis; decisões de onde o dado é a fonte de verdade.

## Client Ownership

Contas, credenciais, dados e billing **do cliente**, isolados por cliente (ADR-008). Falha de um cliente não pode afetar outro. Documentação suficiente para transferência.

## External Costs

`TO BE DEFINED` por integração — pode ser `NONE EXPECTED`, `CLIENT-PAID` ou `USAGE-BASED`. Direct API First (ADR-003): n8n, Twilio, CRM all-in-one e similares só com justificativa técnica/comercial documentada. Nenhum custo do cliente é subsidiado em silêncio (ADR-004).

## Measurement

- **Objetivo de negócio:** menos trabalho manual e menos erro entre sistemas.
- **Conversão principal:** fluxos executados com sucesso.
- **Conversões secundárias:** redução de etapas manuais; tempo de resposta ao lead.
- **Eventos:** específicos por fluxo, com nomes estáveis.
- **KPIs:** execuções, taxa de falha, tempo economizado (estimado com o cliente).
- **Baseline:** processo manual atual — [TO BE MEASURED].
- **Métricas pós-implementação:** execuções e falhas por período.
- **Atribuição:** Level 1; Level 2 quando o fluxo envolve leads.

## Delivery

Mapear processos → desenhar arquitetura de integração → implementar por módulo → testar caminho de falha → observar → documentar → treinar.

## Documentation

Desenho das integrações, dependências, o que fazer em caso de falha e como desligar cada fluxo com segurança. Nunca secrets.

## Training

O cliente precisa entender o que cada fluxo faz, em linguagem de uso, e saber quando algo parou.

## Support Boundary

Correções do escopo entregue por período definido. Monitoramento contínuo é **Flow Care**. Novo fluxo é expansão.

## Risks

Mudança de API de terceiro quebrando o fluxo. Processo do cliente instável. Lock-in em ferramenta intermediária. Falha silenciosa. Complexidade crescendo além da margem. Credenciais mal isoladas — inaceitável.

## Scalability Notes

Blocos reutilizáveis (captura, notificação, registro, sincronização) alimentam o Starter. Isolamento por cliente limita o ganho de escala e é obrigatório mesmo assim. `Implementation Hours` [TO BE MEASURED].

## Open Decisions

Stack padrão de integração. Se CRM entra e qual. Limite de fluxos por escopo. Preço [TO BE DEFINED]. Se Flow Care é obrigatório junto quando o fluxo é crítico.

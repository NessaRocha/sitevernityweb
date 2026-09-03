# Vernity Agenda+

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** entry (`agenda-plus`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Base: [`agenda.md`](agenda.md) · ADR-007

**Não implementado nesta etapa.**

## Problem

Com a agenda estruturada, sobra o problema mais caro: gente que esquece, não confirma e não aparece. Cada falta é horário perdido que não volta.

## Ideal Customer

Quem já tem Vernity Agenda (ou agenda estruturada equivalente) e sofre com no-show.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- A agenda base ainda não está estruturada → começar por **Agenda**; o Agenda+ entra na sequência ou no mesmo escopo.
- A necessidade é monitorar fluxos e mensagens já em produção → avaliar **Flow Care**.
- A automação desejada não é de agendamento → avaliar **Automate** ou **Flow**, conforme o número de sistemas envolvidos.

## Business Objective

Reduzir falta e retrabalho de confirmação manual, com mensuração real do que acontece depois do agendamento.

## Value Proposition

O agendamento deixa de terminar no calendário: confirma, lembra, permite remarcar — e mostra quantos realmente compareceram.

## Included Scope

Conforme escopo: confirmação; lembrete; reagendamento; cancelamento; WhatsApp/Meta quando tecnicamente aplicável; eventos de mensuração.

## Out of Scope

Atendimento humano no WhatsApp. Campanha de marketing por mensagem. Cobrança e pagamento. Recuperação ativa de no-show. Chatbot conversacional.

## Dependencies

Vernity Agenda funcionando. Conta Meta Business e WhatsApp Business **do cliente**, quando o canal for WhatsApp. Textos das mensagens aprovados pelo cliente. Regras de prazo (quando confirma, quando lembra).

## Client Ownership

Meta Business, WhatsApp Business, billing e consumo de mensagens são **do cliente**. Calendar do cliente. A Vernity implementa, configura e testa.

## External Costs

`CLIENT-PAID` e `USAGE-BASED` — mensagens no WhatsApp têm custo por conversa, cobrado pela Meta na conta do cliente.

**Nunca prometer mensagem gratuita.** Políticas e preços da Meta mudam: [RESEARCH REQUIRED] no momento da venda e antes de qualquer estimativa de custo mensal.

## Measurement

- **Objetivo de negócio:** menos falta, menos confirmação manual.
- **Conversão principal:** agendamento confirmado.
- **Conversões secundárias:** reagendamento (melhor que sumir), cancelamento com antecedência.
- **Eventos:** `appointment_confirmed`, `appointment_cancelled`, `appointment_rescheduled`, `appointment_attended`, `appointment_no_show`.
- **KPIs:** taxa de confirmação, taxa de no-show, tempo gasto em confirmação manual.
- **Baseline:** taxa de falta antes da implementação — **obrigatório**, senão não há como afirmar melhora.
- **Métricas pós-implementação:** comparação com o baseline.
- **Atribuição:** Level 2. Impacto financeiro só com dado de faturamento do cliente (Level 3).

## Delivery

Definir regras e textos → configurar canal na conta do cliente → testar com casos reais → medir → documentar → treinar.

## Documentation

O que é enviado, quando, para quem, e o que fazer quando uma mensagem falha. Custos e quem paga, por escrito.

## Training

Obrigatório: alterar textos, entender o custo por mensagem, agir quando o cliente responde a um lembrete.

## Support Boundary

Ajustes dos fluxos entregues por período definido. Não inclui responder mensagens, criar campanhas nem monitoramento contínuo — monitorar é **Flow Care**.

## Risks

Custo de mensagem surpreendendo o cliente. Bloqueio ou restrição de conta pela Meta. Mudança de política do WhatsApp. Mensagem excessiva incomodando o paciente/cliente final. Dependência de intermediário caso a API oficial não seja usada — evitar (ADR-003).

## Scalability Notes

Fluxos e textos padrão reutilizáveis por segmento. Risco operacional maior que os demais produtos de entrada: exige observabilidade proporcional. `Support Load` [TO BE MEASURED].

## Open Decisions

Canal inicial (WhatsApp, e-mail, SMS). Uso ou não da API oficial na primeira versão. Preço [TO BE DEFINED]. Quem paga a configuração inicial da conta Meta. Prazos padrão de confirmação e lembrete.

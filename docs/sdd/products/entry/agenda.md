# Vernity Agenda

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** entry (`agenda`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Integrações: [`../../13-AUTOMATION-INTEGRATIONS.md`](../../13-AUTOMATION-INTEGRATIONS.md) · ADR-007

**Não implementado.** Esta é a arquitetura comercial do produto.

## Problem

O cliente marca horário por WhatsApp, no papel ou de cabeça. Perde tempo, dá conflito de horário, esquece, e não tem ideia de quantos agendamentos vieram do digital.

## Ideal Customer

Negócio que atende por horário marcado: clínica, consultório, estúdio, serviço com visita.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- A necessidade inclui confirmação, lembrete, reagendamento ou mensageria → avaliar **Agenda+** (a Agenda é pré-requisito e pode ser contratada junto).
- O negócio não trabalha com horário marcado, mas quer eliminar tarefa manual → avaliar **Automate**.
- O negócio não trabalha com horário marcado e não há necessidade correspondente → **avaliação necessária**.

## Business Objective

Sair da agenda manual para um fluxo estruturado, sem tirar do cliente o controle da própria agenda.

## Value Proposition

O visitante marca sozinho, o horário cai no Google Calendar **do cliente**, e o negócio passa a saber quantos agendamentos o digital gera.

## Included Scope

Conforme escopo: disponibilidade; serviços; duração; integração com o site; Google Calendar; fluxo de agendamento; métricas de agendamento. Configuração, testes, documentação e treinamento.

## Out of Scope

Confirmações, lembretes, reagendamento e cancelamento automatizados — isso é **Agenda+**. Prontuário, pagamento online, gestão financeira e CRM. Operação diária da agenda.

## Dependencies

Conta Google do cliente com Calendar; regras reais de disponibilidade; lista de serviços e durações; site onde o fluxo será integrado; ferramenta de agendamento definida — **[TO BE DEFINED]**, sem escolha nesta etapa (Direct API First, ADR-003).

## Client Ownership

Conta Google, Google Cloud e Calendar são **do cliente**. A Vernity configura com acesso mínimo e revogável. Se a relação terminar, a agenda continua funcionando na conta do cliente.

## External Costs

`TO BE DEFINED` — depende da ferramenta escolhida. Google Calendar em si não gera custo no uso previsto; ferramenta de agendamento pode ser `OPTIONAL` ou `CLIENT-PAID`. [RESEARCH REQUIRED] no momento da escolha, incluindo o que acontece ao ultrapassar o free tier.

## Measurement

- **Objetivo de negócio:** mais horários preenchidos com menos trabalho manual.
- **Conversão principal:** agendamento concluído.
- **Conversões secundárias:** início de agendamento, contato por WhatsApp.
- **Eventos:** `schedule_start`, `schedule_complete`.
- **KPIs:** agendamentos por período e por origem; abandono no meio do fluxo.
- **Baseline:** volume atual de agendamentos manuais, se o cliente souber informar — [TO BE MEASURED].
- **Métricas pós-implementação:** agendamentos digitais por origem/UTM.
- **Atribuição:** Level 2 (lead/agendamento). Receita só com dado do cliente (Level 3).

Comparecimento e no-show ficam no Agenda+.

## Delivery

Mapear o fluxo real de atendimento → configurar disponibilidade e serviços → integrar ao site → testar ponta a ponta com horários reais → documentar → treinar → acompanhar os primeiros dias.

## Documentation

Como bloquear horário, alterar disponibilidade, cancelar, e o que acontece quando alguém agenda. Em linguagem de uso, sem falar de API ou OAuth.

## Training

Obrigatório. O cliente precisa operar a própria agenda sem depender da Vernity (ADR-009).

## Support Boundary

Ajustes de configuração do que foi entregue por período definido. Não inclui operação da agenda, mudança de modelo de atendimento nem automações de mensagem.

## Risks

Regra de disponibilidade mais complexa do que o cliente descreveu. Dupla agenda (digital e papel) convivendo. Conta Google mal configurada pelo cliente. Dependência da ferramenta escolhida — avaliar lock-in antes de decidir.

## Scalability Notes

Fluxo e documentação replicáveis por segmento; regras de disponibilidade são sempre específicas. `Support Load` [TO BE MEASURED] — agenda tende a gerar mais dúvida operacional que site.

## Open Decisions

Ferramenta de agendamento. Preço [TO BE DEFINED]. Se entra dentro do Presence ou é sempre separado. Limite de serviços/profissionais inclusos. Política quando o cliente muda a regra de disponibilidade depois da entrega.

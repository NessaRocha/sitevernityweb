# Vernity Automate

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** entry (`automate`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Integrações: [`../../13-AUTOMATION-INTEGRATIONS.md`](../../13-AUTOMATION-INTEGRATIONS.md)

**Não implementado nesta etapa.**

## Problem

Alguém no negócio repete todo dia a mesma tarefa manual: copiar dado de um lugar para outro, avisar alguém, organizar planilha. Custa hora, gera erro e some quando a pessoa falta.

## Ideal Customer

Negócio com **um** processo repetitivo claro e frequente.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- Vários processos ou sistemas interdependentes → avaliar **Flow**.
- O processo é de agendamento → avaliar **Agenda** ou **Agenda+**.
- O cliente quer "automatizar tudo" sem saber qual processo → avaliar **Diagnóstico Digital** para identificar onde está o custo real.
- O processo é instável e muda toda semana → **avaliação necessária**: automatizar antes de estabilizar gera retrabalho pago pelo cliente.

## Business Objective

Eliminar uma tarefa repetitiva específica, com resultado observável e recuperável quando falhar.

## Value Proposition

Uma automação delimitada, documentada e monitorável — não uma caixa-preta que ninguém sabe consertar.

## Included Scope

Uma automação por escopo. Exemplos conceituais: formulário → registro → notificação; lead → organização; agendamento → confirmação; informação → sistema.

Toda implementação especifica obrigatoriamente:

| Item | O que define |
| --- | --- |
| Trigger | o que dispara |
| Inputs | dados de entrada e origem |
| Process | o que acontece, passo a passo |
| Outputs | o que é produzido e onde |
| Failure handling | o que acontece quando falha e como recuperar |
| Measurement | como se sabe que está funcionando |
| Ownership | de quem são contas, dados e credenciais |

## Out of Scope

"Automação ilimitada". Automação sem processo definido. Substituição de sistema de gestão. Manutenção contínua (isso é **Flow Care**). Integração com sistema fechado sem API — verificar antes de vender.

## Dependencies

Processo mapeado e estável; acesso às ferramentas envolvidas; decisão sobre onde o dado é gravado; ADR-017 quando a automação envolver leads.

## Client Ownership

Contas, credenciais e dados **do cliente**, isolados por cliente (ADR-008). Nada de credencial compartilhada entre clientes. Documentação suficiente para outro fornecedor assumir.

## External Costs

`TO BE DEFINED` por caso. Pode ser `NONE EXPECTED` (dentro de free tier), `CLIENT-PAID` (API, banco, mensageria) ou `USAGE-BASED`. Nenhum intermediário pago (n8n, Twilio, CRM all-in-one) entra sem justificativa documentada (ADR-003, ADR-004).

## Measurement

- **Objetivo de negócio:** devolver tempo humano e reduzir erro.
- **Conversão principal:** execuções bem-sucedidas da automação.
- **Conversões secundárias:** redução de etapas manuais.
- **Eventos:** específicos do fluxo; nomear de forma estável.
- **KPIs:** execuções, taxa de falha, tempo manual economizado (estimado com o cliente).
- **Baseline:** tempo gasto hoje na tarefa — [TO BE MEASURED] antes de implementar.
- **Métricas pós-implementação:** execuções e falhas por período.
- **Atribuição:** Level 1. Economia financeira só com dado do cliente.

## Delivery

Mapear o processo → especificar os 7 itens acima → implementar → testar inclusive o caminho de falha → documentar → treinar → observar em produção.

## Documentation

O desenho do fluxo, o que fazer quando falha e como desligar a automação. Nunca secrets na documentação.

## Training

O cliente precisa saber identificar que a automação parou e o que fazer — nem que seja acionar alguém.

## Support Boundary

Correção do que foi entregue por período definido. Monitoramento contínuo, novas automações e mudanças de processo são Flow Care ou expansão.

## Risks

Processo instável muda e quebra a automação. Automação silenciosa que falha sem ninguém notar. Escopo elástico ("já que estamos aqui..."). Dependência de ferramenta de terceiro. Automatizar um processo ruim em vez de corrigi-lo.

## Scalability Notes

Padrões (formulário → registro → notificação) se repetem entre clientes e viram blocos do Starter. Isolamento por cliente é obrigatório e limita o ganho de escala — trade-off aceito (ADR-008).

## Open Decisions

Complexidade máxima inclusa em um escopo. Preço [TO BE DEFINED]. Stack padrão de automação. Se monitoramento entra sempre junto ou é sempre Flow Care. Critério para recusar automação sobre processo instável.

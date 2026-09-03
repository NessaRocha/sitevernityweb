# Flow Care

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** recurring (`flow-care`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Base: [`../solutions/flow.md`](../solutions/flow.md) e [`../entry/automate.md`](../entry/automate.md)

**Não implementado nesta etapa.**

## Problem

Automação que quebra em silêncio é pior que tarefa manual: o negócio acha que está funcionando e só descobre o problema quando o lead nunca foi respondido ou o lembrete nunca saiu.

## Ideal Customer

Cliente com automações ou integrações **críticas** em produção — aquelas cuja falha custa dinheiro ou reputação.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- O ativo a monitorar é o site, não automações → avaliar **Care**.
- Ainda não existem fluxos em produção → avaliar **Automate** ou **Flow** para implementar primeiro.
- Os fluxos existem, mas sem tratamento de falha nem medição na origem → **avaliação necessária**: corrigir o fluxo é escopo próprio (**Automate** ou **Flow**) e precede o contrato recorrente.
- A automação é acessória e a parada não gera impacto → **avaliação necessária**: pode não haver valor que justifique o custo do monitoramento.

## Business Objective

Garantir que os fluxos críticos continuem executando, com falha detectada e tratada rapidamente.

## Value Proposition

Observabilidade e resposta sobre os fluxos que o negócio depende — o oposto da caixa-preta que ninguém entende quando para.

## Included Scope

Conforme escopo: monitoramento de workflows; falhas; integrações; agenda; mensagens; logs; pequenas correções operacionais.

Limite de "pequena correção operacional": [TO BE DEFINED].

## Out of Scope

Novos fluxos e novas integrações (expansão). Mudança de processo do cliente. Reescrita de automação por mudança de ferramenta de terceiro (escopo próprio). Atendimento humano de mensagens. Custos de API e mensageria.

## Dependencies

Fluxos implementados com `failure handling` e `measurement` definidos (exigência do Automate/Flow); acesso aos logs; canal de contato; credenciais isoladas por cliente.

## Client Ownership

Contas, credenciais, dados e billing **do cliente**, isolados (ADR-008). Falha de um cliente não afeta outro. Encerrar o contrato não derruba os fluxos.

## External Costs

`CLIENT-PAID` e `USAGE-BASED` para APIs, mensageria e infraestrutura dos próprios fluxos — sobretudo WhatsApp/Meta, cujo consumo é do cliente. `OPTIONAL` para ferramenta paga de monitoramento. Nunca prometer mensagem gratuita; [RESEARCH REQUIRED] sobre preços vigentes.

## Measurement

- **Objetivo de negócio:** fluxos críticos funcionando sem vigilância humana constante.
- **Conversão principal:** N/A — é continuidade, não aquisição.
- **Conversões secundárias:** N/A.
- **Eventos:** os do próprio fluxo; Flow Care verifica se continuam ocorrendo.
- **KPIs:** execuções, taxa de falha, tempo até detecção, tempo até correção.
- **Baseline:** taxa de falha na entrada do contrato.
- **Métricas pós-implementação:** incidentes por período.
- **Atribuição:** N/A.

## Delivery

Ciclo recorrente: verificação de execuções e falhas → correções dentro do limite → registro → relatório periódico.

Frequência: [TO BE DEFINED], proporcional à criticidade.

## Documentation

Histórico de incidentes, causa provável, ação tomada e pendências. Nunca secrets.

## Training

O cliente precisa saber reconhecer um sintoma de falha e acionar o canal certo — sem precisar entender log ou API.

## Support Boundary

Canal e tempo de resposta: [TO BE DEFINED]. Não é plantão 24/7 por padrão. Falha causada por mudança de terceiro pode exigir escopo próprio de correção.

## Risks

Cliente esperar plantão sem contratar. Mudança de API de terceiro gerando trabalho não previsto. Custo de mensageria surpreendendo o cliente. Automação crítica sem `failure handling` decente na origem — recusar o Care até corrigir.

## Scalability Notes

Depende de observabilidade padronizada: quanto mais uniforme o padrão de log e alerta entre clientes, melhor a margem. Sem padrão, cada cliente vira um caso à parte. `Support Load` [TO BE MEASURED].

## Open Decisions

Definição objetiva de "fluxo crítico". Preço [TO BE DEFINED]. SLA e horário de cobertura. Ferramenta de monitoramento. Se é obrigatório junto com Flow quando o fluxo é crítico.

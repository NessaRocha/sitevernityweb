# Vernity Care

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** recurring (`care`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · Entrega e Care: [`../../19-DELIVERY-CARE.md`](../../19-DELIVERY-CARE.md) · ADR-010

## Problem

Depois que o site entra no ar, ele começa a apodrecer em silêncio: formulário para de enviar, dependência fica desatualizada, certificado vence, integração quebra. Ninguém percebe até um cliente reclamar — ou até deixar de chegar contato e ninguém saber por quê.

## Ideal Customer

Quem tem um ativo digital em produção que importa para o negócio.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- O pedido é nova funcionalidade, nova página, novo módulo ou redesign → tratar como **projeto adicional**, no produto correspondente (**Landing**, **Presence**, **Automate**, **Flow**, **Custom**), registrado como Expansion Revenue.
- A necessidade é evoluir resultado, não manter → avaliar **Growth recorrente**.
- O que precisa de monitoramento são automações e integrações críticas → avaliar **Flow Care**.
- O ativo chega com dívida técnica acumulada de terceiros → **avaliação necessária**: Care não conserta dívida herdada; a correção precisa de escopo próprio antes do contrato recorrente.

## Business Objective

Manter a saúde técnica e a continuidade operacional do que está no ar, com falhas detectadas pela Vernity antes do cliente.

## Value Proposition

Alguém olhando o ativo de forma recorrente, com falha detectada e registrada — sem criar dependência artificial: o cliente continua dono de tudo e pode sair quando quiser.

## Included Scope

Conforme escopo: monitoramento; manutenção preventiva; atualização técnica controlada; verificação de formulários; verificação de integrações; backups quando aplicável; observabilidade; pequenas correções dentro de limite definido.

Limite de "pequena correção" (tempo ou quantidade por período): [TO BE DEFINED] — sem esse limite escrito, o Care vira suporte ilimitado e a margem desaparece.

## Out of Scope

Novas páginas. Redesign. Novas integrações. Novos sistemas. Novas automações. Mudanças amplas. Produção de conteúdo. SEO contínuo e CRO (isso é Growth recorrente). Monitoramento de automações críticas (isso é Flow Care).

Pedido fora do escopo vira proposta de **expansão**, registrada — nunca absorvido em silêncio.

## Dependencies

Acesso de manutenção às contas do cliente; canal de contato definido; ativo em estado tecnicamente sustentável na entrada (Care não conserta dívida técnica acumulada de terceiros sem escopo próprio).

## Client Ownership

Todas as contas e dados permanecem **do cliente**. Acessos da Vernity são mínimos e revogáveis. Encerrar o Care não derruba nem sequestra nada (ADR-010).

## External Costs

`CLIENT-PAID` para hospedagem, domínio e serviços do próprio ativo. `NONE EXPECTED` para o trabalho de verificação. `OPTIONAL` se o cliente quiser ferramenta paga de monitoramento — conta dele.

## Measurement

- **Objetivo de negócio:** o ativo digital continua funcionando e captando.
- **Conversão principal:** N/A — Care não é canal de aquisição.
- **Conversões secundárias:** N/A.
- **Eventos:** os já existentes no ativo; Care verifica se continuam disparando.
- **KPIs:** disponibilidade; formulários funcionando; falhas detectadas e corrigidas; tempo até detecção.
- **Baseline:** estado técnico na entrada do contrato.
- **Métricas pós-implementação:** incidentes por período.
- **Atribuição:** N/A.

## Delivery

Ciclo recorrente: verificação → correções dentro do limite → registro → relatório periódico em linguagem de negócio.

Frequência das verificações e do relatório: [TO BE DEFINED].

## Documentation

Registro do que foi verificado, do que foi corrigido e do que ficou pendente por decisão do cliente. Histórico é o valor do produto.

## Training

Leve e pontual: o que o cliente deve avisar imediatamente e por qual canal.

## Support Boundary

Canal e tempo de resposta: [TO BE DEFINED]. Care **não** é plantão. Urgência fora do horário e incidente causado por terceiro: política [TO BE DEFINED].

## Risks

Virar suporte ilimitado — risco principal. Cliente entender Care como "tudo incluído". Ativo herdado de outro fornecedor com dívida técnica. Recorrência barata demais para o esforço real.

## Scalability Notes

Checklists e verificações automatizáveis são a alavanca: quanto mais automatizada a verificação, melhor a margem. Base para reduzir `Support Load` [TO BE MEASURED]. `Autonomy Rate` [TO BE MEASURED].

## Open Decisions

Preço e faixas [TO BE DEFINED]. Limite mensal de pequenas correções. Frequência de verificação. SLA e canal. Se Care é obrigatório após Presence. Aceitar ou não ativos que a Vernity não construiu, e sob quais condições.

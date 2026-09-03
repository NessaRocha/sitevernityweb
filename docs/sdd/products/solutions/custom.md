# Vernity Custom

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** solution (`custom`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md)

## Problem

A necessidade do cliente não cabe em nenhum produto padronizado: é um sistema, um portal, um dashboard específico, uma aplicação ou uma integração fora do comum.

## Ideal Customer

Negócio com problema real, orçamento compatível e disposição para participar da definição de escopo.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- A necessidade cabe em produto padronizado → usar o padronizado: **Presence**, **Landing**, **Agenda**, **Automate** ou **Flow**. Custom custa mais e entrega o mesmo quando o padrão serve.
- O cliente quer "um sistema" sem saber para quê → avaliar **Diagnóstico Digital**.
- Problema real, mas sem orçamento ou sem disponibilidade para definir escopo → **avaliação necessária**: sem escopo escrito, o projeto não começa.

## Business Objective

Resolver um problema específico com solução sob medida, sem transformar cada venda em projeto imprevisível.

## Value Proposition

Engenharia sob medida com o mesmo padrão dos produtos padronizados: escopo escrito, qualidade, mensuração, documentação, treinamento e propriedade do cliente.

## Included Scope

Definido caso a caso. Pode incluir: sistemas; portais; dashboards customizados; aplicações; APIs; integrações específicas.

**Todo Custom exige escopo técnico e comercial próprio, aprovado por escrito antes do início.** Sem isso, não começa.

## Out of Scope

O que não estiver no escopo assinado. Manutenção contínua (contrato próprio). Evolução funcional após a entrega. Suporte ilimitado.

## Dependencies

Escopo aprovado; critérios de aceite; acessos; decisões de negócio do cliente; definição de infraestrutura e de quem paga.

## Client Ownership

Código, dados, contas e infraestrutura **do cliente**, sempre que tecnicamente possível (ADR-002). Isolamento por cliente (ADR-008). O cliente não fica refém da Vernity para operar o que comprou.

## External Costs

`TO BE DEFINED` — quase sempre existirão (infraestrutura, banco, APIs, compute, IA). Levantar e documentar **antes** da proposta: quem paga, quem é dono, o que acontece ao escalar, existe lock-in, existe alternativa (ADR-004).

## Measurement

- **Objetivo de negócio:** definido caso a caso, obrigatoriamente.
- **Conversão principal:** definida no escopo.
- **Conversões secundárias:** conforme o caso.
- **Eventos:** só os aplicáveis.
- **KPIs:** definidos no escopo — sem KPI, o projeto não é aprovado.
- **Baseline:** situação atual do processo — [TO BE MEASURED].
- **Métricas pós-implementação:** conforme escopo.
- **Atribuição:** conforme o caso; ROI só com Level 3.

## Delivery

Descoberta → escopo técnico e comercial → aprovação escrita → implementação por fases → QA e Quality Gate → entrega → documentação → treinamento → handoff.

## Documentation

Arquitetura, decisões (ADRs do projeto), integrações, deploy, recuperação e operação. Obrigatória — nada crítico só na memória de quem construiu (ADR-013).

## Training

Proporcional à complexidade. Usuário final não precisa entender API, token ou deploy (ADR-009).

## Support Boundary

Definido no contrato do projeto. Sem contrato de manutenção, o suporte termina no prazo acordado após a entrega.

## Risks

O maior risco do catálogo: escopo indefinido, estimativa errada, margem negativa, dependência técnica de longo prazo e expectativa desalinhada. Mitigação: escopo escrito, fases, critérios de aceite e Product Profitability Gate antes de aceitar.

## Scalability Notes

Baixa replicabilidade por definição. O que se extrai são componentes e padrões para o Starter. Aceitar Custom demais compromete a escala da operação — decisão comercial consciente.

## Open Decisions

Critérios para aceitar ou recusar um Custom. Faixa mínima de projeto. Modelo de cobrança (fechado, por fase, híbrido). Política de manutenção obrigatória. Quem assume a operação depois da entrega.

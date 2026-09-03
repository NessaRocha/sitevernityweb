# Vernity Presence

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** solution (`presence`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md) · ADR-014 (piso provisório)

## Problem

O negócio não tem presença digital à altura do que entrega: site velho ou inexistente, não é achado no Google, não converte, e ninguém sabe medir nada. Cada peça foi feita por alguém diferente, sem ligação entre elas.

## Ideal Customer

Negócio estabelecido que precisa de presença digital profissional inteira, não de um remendo.

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- A necessidade é pontual e o site atual se sustenta → o produto de entrada correspondente resolve mais barato: **SEO Start** (ser encontrado), **Landing** (uma conversão), **Agenda** (horário marcado), **Automate** (tarefa repetitiva).
- A presença já existe e funciona; falta evoluir → avaliar **Growth**.
- A necessidade é um sistema, portal ou aplicação → avaliar **Custom**.
- O cliente não sabe do que precisa → avaliar **Diagnóstico Digital** antes de propor escopo.

## Business Objective

Construir a presença digital empresarial completa, que funciona para o usuário, para o negócio, para os buscadores e para diferentes formas de acesso — e que pode ser medida.

## Value Proposition

Uma presença digital pensada como sistema: estratégia, site, SEO, acessibilidade, performance, segurança, conversão e mensuração entregues juntos, com o cliente dono de tudo e treinado para operar.

## Included Scope

Conforme escopo acordado: estratégia; arquitetura de informação; UX; UI; site; SEO; acessibilidade; performance; segurança; analytics; mensuração; conversão; contato; documentação; treinamento.

Quality Gate obrigatório antes de produção (Standard §24, ADR-012).

## Out of Scope

Produção de conteúdo contínuo. Blog contínuo. Gestão de redes sociais. Mídia paga. Agenda e automações (produtos próprios). Sistemas sob medida (isso é Custom). Evolução contínua após a entrega (isso é Care/Growth).

## Dependencies

Domínio; hospedagem; conteúdo e materiais de marca; decisões de posicionamento do cliente; contas Google no nome do cliente; destino dos leads ([`../../23-LEAD-CAPTURE.md`](../../23-LEAD-CAPTURE.md)).

## Client Ownership

Domínio, hospedagem, Google Analytics, Search Console, dados e código: **do cliente**. A Vernity recebe acessos mínimos e revogáveis. O cliente permanece dono mesmo se encerrar a relação (ADR-002).

## External Costs

`CLIENT-PAID` para domínio e hospedagem. `TO BE DEFINED` para persistência de leads e e-mail transacional (ADR-017). `NONE EXPECTED` para Analytics e Search Console no uso previsto. `OPTIONAL` para ferramentas adicionais que o cliente escolher.

## Measurement

- **Objetivo de negócio:** transformar presença digital em contatos qualificados.
- **Conversão principal:** contato qualificado (formulário ou WhatsApp), definido no início.
- **Conversões secundárias:** telefone, e-mail, páginas-chave visitadas.
- **Eventos:** apenas os aplicáveis do catálogo do Standard.
- **KPIs:** visitas por origem, taxa de conversão, cobertura no Search Console.
- **Baseline:** situação anterior quando existir site — [TO BE MEASURED].
- **Métricas pós-implementação:** contatos por origem e por página.
- **Atribuição:** Level 2 (lead). Level 3 só com dado de venda do cliente.

## Delivery

Estratégia e IA → design → desenvolvimento → SEO, a11y, performance e segurança → mensuração → Quality Gate → publicação → verificação em produção → documentação → treinamento → handoff.

## Documentation

Arquitetura, decisões, integrações, eventos, deploy, recuperação e guia de operação do cliente. Nunca secrets (ADR-013).

## Training

CLIENT GUIDE do projeto + material reutilizável da VERNITY ACADEMY. O cliente sai sabendo acompanhar contatos e entender os números básicos, sem jargão (ADR-009).

## Support Boundary

Correções do que foi entregue por período definido após o handoff. Continuidade, monitoramento e evolução são **Care** e **Growth**. Páginas novas são expansão.

## Risks

Escopo elástico (o maior risco do produto). Conteúdo do cliente atrasando a entrega. Expectativa de resultado imediato de SEO. Cliente sem capacidade de operar depois — mitigado por treinamento. Margem corroída por revisões infinitas.

## Scalability Notes

Núcleo do Vernity Starter: estrutura, SEO, analytics, QA, a11y, segurança e documentação se reutilizam. Marca, conteúdo, nicho e estratégia são sempre específicos — personalização **não** é troca de cores (ADR-011). `Implementation Hours` [TO BE MEASURED].

## Profitability

Piso comercial provisório **interno**: a partir de **R$ 4.500** (ADR-014). Valor de referência, sujeito a validação de escopo, margem e unit economics. **Não publicar no site** nesta fase e não tratar preço como regra técnica.

## Open Decisions

Número de páginas e revisões inclusas. Se agenda e automações podem ser vendidas dentro do pacote. Preço final e faixas por porte. Prazo padrão. O que exatamente encerra a entrega (critérios de aceite formais).

# Vernity Landing

**Status:** ARCHITECTURE APPROVED · **Version:** 1.0.0 · **Product Type:** entry (`landing`)  
Catálogo: [`../PRODUCT-CATALOG.md`](../PRODUCT-CATALOG.md)

## Problem

O negócio tem uma oferta, uma campanha ou um público específico e nenhum lugar adequado para converter esse interesse. Manda tráfego para a home e perde a pessoa.

## Ideal Customer

Quem tem uma oferta clara e um destino de tráfego (anúncio, bio, evento, parceria).

**Quando não é este produto.** A incompatibilidade qualifica o lead e indica o caminho — não descarta o contato:

- A necessidade é presença institucional inteira, não uma conversão única → avaliar **Presence**.
- O site existe e o problema é ser encontrado → avaliar **SEO Start**.
- A oferta ainda não está definida → **avaliação necessária**. Definir oferta é decisão do negócio; o **Diagnóstico Digital** ajuda a priorizar quando já existe presença digital, mas não substitui essa definição.

## Business Objective

Transformar interesse em contato qualificado, com uma **conversão principal única e explícita**.

## Value Proposition

Uma página construída em torno de uma decisão do visitante, medida desde o primeiro dia — não uma página bonita sem objetivo.

## Included Scope

Conforme escopo: estratégia; UX; copy estrutural; desenvolvimento; responsividade; acessibilidade; SEO técnico essencial; CTA; formulário e/ou WhatsApp; analytics; eventos; mensuração.

A conversão principal é definida e registrada **antes** do desenvolvimento.

## Out of Scope

Site institucional completo. Blog. Produção de fotos e vídeos. Gestão de anúncios. Copy de campanha completa. Testes A/B contínuos (isso é Growth). Múltiplas landings — cada uma é um escopo.

## Dependencies

Domínio ou subdomínio; conteúdo e oferta definidos; destino do lead ([`../../23-LEAD-CAPTURE.md`](../../23-LEAD-CAPTURE.md)); conta de analytics do cliente; materiais de marca.

## Client Ownership

Domínio, hospedagem, analytics e leads do **cliente**. Código entregue ao cliente. Nenhuma retenção de dados de lead pela Vernity além do necessário para operar.

## External Costs

`CLIENT-PAID` para domínio e hospedagem. `TO BE DEFINED` para persistência de leads e e-mail transacional, conforme ADR-017. `USAGE-BASED` se houver WhatsApp API — nunca prometido como grátis.

## Measurement

- **Objetivo de negócio:** gerar contato qualificado para uma oferta.
- **Conversão principal:** uma só, definida no início (ex.: envio de formulário).
- **Conversões secundárias:** clique em WhatsApp, telefone, e-mail.
- **Eventos:** `click_cta`, `start_form`, `submit_form`, `click_whatsapp`, `click_phone`, `click_email` — apenas os aplicáveis.
- **KPIs:** visitas, taxa de conversão, origem do tráfego (UTMs).
- **Baseline:** N/A quando a página é nova; registrar a partir da publicação.
- **Métricas pós-implementação:** conversões por origem.
- **Atribuição:** Level 2 (lead). Level 3 só se o cliente informar venda fechada.

## Delivery

Definição da conversão → estrutura → desenvolvimento → QA (Quality Gate) → publicação → verificação de eventos em produção.

## Documentation

Onde os leads chegam, como alterar textos simples, quais eventos existem e como ler os números.

## Training

Curto e prático: acompanhar leads e entender de onde vieram.

## Support Boundary

Correções do que foi entregue por período definido. Alterações de oferta, novas seções e novas páginas são expansão.

## Risks

Tráfego insuficiente para conversão nenhuma. Oferta fraca (a página não resolve). Formulário quebrado sem ninguém perceber — exige verificação recorrente (Care). Expectativa de resultado sem investimento em tráfego.

## Scalability Notes

Componentes, medição e QA reutilizáveis; conteúdo e oferta sempre específicos. Personalização **não** é troca de cor (ADR-011). `Implementation Hours` [TO BE MEASURED].

## Open Decisions

Quantas seções e revisões inclusas. Quem escreve a copy final. Preço [TO BE DEFINED]. Se a landing fica no domínio principal ou em subdomínio. Destino padrão de leads antes da ADR-017 ser implementada.

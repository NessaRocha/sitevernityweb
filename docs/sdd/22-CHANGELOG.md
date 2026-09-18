# 22 — Changelog

## Version 1.5.17

**Date:** 2026-09-14

- Rota `/agendar/`: conversa comercial (30 min, Google Meet) com experiência Vernity ao redor da agenda pública do Google Calendar
- CTAs: “Agendar conversa” no diagnóstico da Home e no rodapé; hierarquia do header preservada (“Solicitar diagnóstico”); removido o CTA “Enviar e-mail” do diagnóstico
- Analytics preparado: `schedule_page_view` (se gtag existir), `scheduling_interest`, `schedule_google_open`, `whatsapp_from_schedule_click` — sem `schedule_completed` na abertura
- Fallback: abrir a URL oficial do Google em nova aba; WhatsApp como canal imediato na página (sem FAB flutuante em `/agendar/`, para não cobrir os CTAs no mobile)
- Acessibilidade: links externos nomeados, teclado/foco do sistema existente, um H1
- Documentação: ADR-022; sitemap inclui `/agendar/`

## Version 1.5.16

**Date:** 2026-09-11

- Performance mobile: LCP do hero deixa de ser PNG 1,5 MB via CSS+`next/image` unoptimized; passa a WebP responsivo (≈12 KB mobile / ≈29 KB desktop), preload com `media`, sem download duplicado
- TBT: parallax do hero só no desktop; `HomeReveal` usa `useEffect` em vez de `useLayoutEffect`
- Sem alteração de copy, CTAs, rotas ou identidade visual

## Version 1.5.15

**Date:** 2026-09-11

- Hero: luz vermelha discreta na quina da composição (SVG existente, segmento em movimento, pausa, loop lento)
- Sem alteração de imagem, copy, CTAs, header ou layout

## Version 1.5.14

**Date:** 2026-09-11

- Entidade Vernity Web: JSON-LD real na Home (`Organization` + `WebSite` + `ProfessionalService` com `@id` estáveis); schema removido de `metadata.other`
- Open Graph: imagem institucional `/assets/images/og-image.png`; `siteName` Vernity Web
- Sem alteração de Hero, copy comercial, canonical apex, rotas ou `sameAs` inventado

## Version 1.5.13

**Date:** 2026-09-10

- Perfil Google Meu Negócio no rodapé (“Avaliações no Google”) e em `sameAs` do schema
- Sem widget de avaliações e sem city page

## Version 1.5.12

**Date:** 2026-09-10

- 404 em português, com volta à Home e à âncora `#solucoes` — sem criar `/servicos` nem city page
- `noindex` em `/contato/sucesso/` e `/templates/a11yalt/`

## Version 1.5.11

**Date:** 2026-09-10

- SEO: `areaServed` alinhado ao copy — Torres (NAP), Rio Grande do Sul e Brasil remoto
- Meta description da Home igual ao alcance público; sem páginas de cidade

## Version 1.5.10

**Date:** 2026-09-08

- Método Vernity: pulso de luz nas bolinhas, da esquerda para a direita
- Rodapé: fio pontilhado com acendimento LED
- CTA final: seta substituída por percurso pontilhado com LED único (uma passagem)
- Para quem: linha inferior dos itens acende em vermelho no hover
- Sem alteração de copy, rotas ou Hero

## Version 1.5.9

**Date:** 2026-09-08

- Home abaixo do Hero: vocabulário de movimento (viewport, CSS/SVG, sem linha contínua, sem loop)
- Problemas entram por item no viewport; CTA final conduz com a linha, sem repetir o Hero
- Hero, copy, rotas, `needInterest` e assets preservados

## Version 1.5.8

**Date:** 2026-09-07

- Home abaixo do Hero: vocabulário de movimento da linha vermelha (viewport, CSS/SVG, sem loop)
- Hero, copy, rotas, `needInterest` e assets preservados

## Version 1.5.7

**Date:** 2026-09-07

- Hero: acendimento da linha vermelha (SVG/CSS, sem loop) sobre a imagem aprovada
- Sem alteração de copy, CTAs, rotas, header ou asset

## Version 1.5.6

**Date:** 2026-09-07

- Hero “Tecnologia em movimento”: composição editorial, copy enxuta, imagem arquitetônica e slot para linha animada
- H1, rotas, CTAs e SEO de metadata preservados; microinterface do Hero anterior desacoplada desta seção

## Version 1.5.5

**Date:** 2026-09-06

- Rodapé: assinatura © 2025; alcance “De Torres/RS, com projetos digitais para todo o Brasil”
- Cabeçalho desktop: vidro transparente, hover visível nos links, permanece fixo no topo

## Version 1.5.4

**Date:** 2026-09-06

- Next.js 15.5.18 (e `eslint-config-next` alinhado) para desbloquear deploy na Vercel (versão 15.4.6 bloqueada por vulnerabilidade conhecida)
- Sem alteração de copy, rotas ou direção visual da Home

## Version 1.5.3

**Date:** 2026-09-05

- Etapa 04C.3: product showcase das capacidades, instrumento de mensuração e clímax do diagnóstico
- Sem métricas fictícias, sem nova biblioteca de animação ou gráficos, sem alteração de Hero/H1/SEO

## Version 1.5.2

**Date:** 2026-09-05

- Etapa 04C.2: polimento do Hero Product Experience — materiais, profundidade, microinterface e spline
- Sem alteração de H1, copy comercial, CTAs reais, rotas ou dependências

## Version 1.5.1

**Date:** 2026-09-05

- Etapa 04C.1: Hero Product Experience em camadas (sistema vivo) — CSS/SVG, sem biblioteca nova de animação ou 3D
- Sem alteração de H1, copy comercial, rotas, needInterest ou Product Catalog

## Version 1.5.0

**Date:** 2026-09-04

- Etapa 04C: direção de arte da Home — product experience, showcase de capacidades, ritmo visual, climax de diagnóstico
- Seção de prova **omitida** na experiência pública: **CASE CONTENT + HUMAN AUTHORIZATION REQUIRED**
- Sem novas rotas, sem Product Catalog, sem métricas fictícias, sem percepção de SaaS/plataforma única

## Version 1.4.3

**Date:** 2026-09-04

- Etapa 04B.1: correção da revisão humana da Home (composição do Hero, ICP, tipos de solução, necessidades interativas, prova, diagnóstico, ritmo visual)
- `needInterest` transportado na URL (`?need=`), sessionStorage e mensagem do WhatsApp — sem backend novo
- Sem novas rotas, sem alteração do Product Catalog, sem push

## Version 1.4.2

**Date:** 2026-09-04

- WhatsApp comercial oficial atualizado para `+55 51 98220-2895` (`https://wa.me/5551982202895`)
- Fonte de verdade: `src/data/site.ts` (`contact` + URL de diagnóstico com mensagem pré-preenchida preservada)
- Sem alteração de Design System, layout, produtos, rotas ou automações

## Version 1.4.1

**Date:** 2026-09-04

- Etapa 04A.1: refino de ICP, alcance comercial (local / RS / Brasil) e direção de aquisição SEO em [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) e ADR-021
- Marca ampla + aquisição específica; sem SKUs verticais; sem páginas de cidade ou de profissão nesta etapa
- Clusters SEO A–D marcados **RESEARCH REQUIRED**
- **Somente documentação SDD.** Nenhuma alteração de interface, produto ou código

## Version 1.4.0

**Date:** 2026-09-03

- Etapa 04B: Home comercial implementada conforme [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) e ADR-021
- Tokens visuais da Home em `globals.css`; navegação MVP por âncoras (sem rotas `/solucoes`, `/contato`, `/como-trabalhamos`)
- Diagnóstico inicial comunicado como gratuito para **qualificação comercial**
- **Sem** dashboard, analytics completo, catálogo de 13 produtos, ADR-019

## Version 1.3.0

**Date:** 2026-09-03

- Etapa 04A: [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) — IA e arquitetura comercial (Home, hero, sitemap, SEO, CTAs, qualificação, mensuração, prova)
- ADR-021 ACCEPTED (especificação); implementação de interface PENDING
- Índice, site architecture, SEO, measurement, conteúdo, leads, plano e posicionamento atualizados para apontar à IA
- Product Catalog **não** alterado (comunicação ≠ taxonomia)
- **Somente documentação SDD.** Nenhuma alteração em `src/`, `public/`, configuração ou dependências

## Version 1.2.2

**Date:** 2026-09-03

- Exclusões das 13 Product Specs reescritas como **qualificação e direcionamento**: cada situação incompatível aponta o produto Vernity correspondente, ou registra "avaliação necessária" quando não há correspondência clara
- [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md): nova seção "Qualificação e direcionamento" com as regras e a tabela consolidada
- [`products/PRODUCT-SPEC-TEMPLATE.md`](products/PRODUCT-SPEC-TEMPLATE.md): seção `Ideal Customer` passa a exigir o bloco "Quando não é este produto"
- ADR-020 registra o princípio; escopo, limites e critérios de qualificação de cada produto preservados
- **Somente documentação SDD.** Nenhuma alteração em `src/`, `public/`, configuração ou dependências

## Version 1.2.1

**Date:** 2026-09-03

- Correção de governança autorizada: piso de R$ 4.500 removido de `.cursor/rules/vernity-core.mdc`, substituído pelo princípio "preço é decisão comercial variável, não regra técnica" (ADR-020)
- [`21-DECISIONS.md`](21-DECISIONS.md): ADR-014 passa a delimitar onde o valor pode ser registrado; ADR-020 registra a correção aplicada
- Referências de preço em `docs/sdd/` e `VERNITY-STANDARD.md` mantidas — ali é registro comercial, não regra de engenharia
- **Somente governança e documentação.** Nenhuma alteração em `src/`, `public/`, configuração ou dependências

## Version 1.2.0

**Date:** 2026-09-03

- Arquitetura de produtos criada em [`products/`](products/): catálogo, template de spec e 13 Product Specs (6 entrada, 4 soluções, 3 recorrência)
- ADR-020 (Productized Services Architecture) ACCEPTED
- [`02-BUSINESS-MODEL.md`](02-BUSINESS-MODEL.md), [`03-PRODUCT-ARCHITECTURE.md`](03-PRODUCT-ARCHITECTURE.md), [`04-SITE-ARCHITECTURE.md`](04-SITE-ARCHITECTURE.md) e [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md) passam a referenciar o catálogo
- `productInterest` previsto no modelo de lead, com identificadores estáveis — **não implementado** no formulário
- Preço não publicado; unit economics [TO BE DEFINED]
- **Somente documentação SDD.** Nenhuma alteração em `src/`, `public/`, configuração ou dependências

## Version 1.1.0

**Date:** 2026-09-03

- Decisões humanas registradas: marca institucional, domínio canônico, Vercel, direção de leads, sem preço público
- ADR-015 (canonical), ADR-016 (Vercel), ADR-017 (leads), ADR-018 (posicionamento) ACCEPTED; ADR-019 (output mode) PROPOSED
- Novo [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md)
- Mapa de dados pessoais e achados de segurança em [`09-SECURITY-PRIVACY.md`](09-SECURITY-PRIVACY.md)
- Higiene crítica no código: claims falsos, domínio canônico, acessibilidade pequena
- **Sem** dashboard, agenda ou automações

## Version 1.0.0

**Date:** 2026-09-02

- Initial Vernity Standard (`VERNITY-STANDARD.md`)
- SDD foundation (`docs/sdd/`)
- Cursor rules foundation (`.cursor/rules/vernity-*.mdc`)
- Business, quality, measurement and scalability principles
- ADRs 001–014 ACCEPTED
- **Nenhuma alteração funcional no site**

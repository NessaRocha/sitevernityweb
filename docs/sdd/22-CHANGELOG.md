# 22 — Changelog

## Version 1.6.40

**Date:** 2026-11-03

- Home: o traço de luz do Hero também percorre no celular; `prefers-reduced-motion` permanece; sem deploy

## Version 1.6.39

**Date:** 2026-11-01

- Home `#projetos`: padding interno dos cards e botões alinhados na base; descrições atualizadas; capturas novas ainda pendentes
- Botão flutuante de WhatsApp com o ícone oficial já usado no site; `aria-label="Conversar pelo WhatsApp"`; sem deploy

## Version 1.6.38

**Date:** 2026-11-01

- Home `#projetos`: três cards com captura real, categoria e botão “Conhecer o site” (Cristian Hendler, Jéssica Chaves, Ribeiro Soluções Hidráulicas)
- Menu principal inclui Projetos (`/#projetos`); sem Mariana; sem métricas inventadas; sem deploy

## Version 1.6.37

**Date:** 2026-10-29

- Aviso de estatísticas e Preferências de cookies; GA4 só após aceite (ADR-030)
- Sem GTM/Pixel; sem deploy

## Version 1.6.36

**Date:** 2026-10-29

- GA4: fila até o gtag ficar pronto; `page_view` sem query/hash; `contact_intent` no formulário (não `generate_lead`)
- `/privacidade/` descreve GA4 e cookies de medição; sem banner; sem deploy

## Version 1.6.35

**Date:** 2026-10-29

- GA4 gtag.js via `NEXT_PUBLIC_GA_ID`: page_view, `whatsapp_click`, `generate_lead`
- Sem GTM, sem Pixel, sem banner de cookies, sem deploy

## Version 1.6.34

**Date:** 2026-09-19

- Revisão textual e SEO de `/conteudo`: jargão alinhado ao site; titles/descriptions; `dateModified` real; JSON-LD com publisher/logo
- Sem preço fixo; sem garantia de posição; sem deploy

## Version 1.6.33

**Date:** 2026-09-18

- Biblioteca `/conteudo/` com os 12 artigos do plano editorial (ADR-027)
- `/blog` redireciona para `/conteudo`; sitemap e nav “Conteúdo”; sem deploy

## Version 1.6.32

**Date:** 2026-09-18

- Hero: H1 de marca mantido; um parágrafo de apoio; CTA secundário “Ver o que a Vernity faz”
- Home e internas: menos eco; Contato/Acompanhar no lugar de Converter/Medir; visita no lugar de tráfego
- Página de sucesso do contato alinhada ao envio por WhatsApp

## Version 1.6.31

**Date:** 2026-09-18

- Validação final da refatoração (Etapas 1–30): typecheck, lint e `next build` (export estático)
- Sem mudança de produto; pendências conhecidas permanecem (lead POST, `/conteudo`, deploy só sob pedido)

## Version 1.6.30

**Date:** 2026-09-18

- Copy pública: menos jargão (SEO/ROI/API/landing/CTA na agenda, projetos, rodapé e meta)
- Hero, problemas e “o projeto é seu” sem alteração
- CTA do header alinhado ao Hero (“Quero melhorar meu negócio”)

## Version 1.6.29

**Date:** 2026-09-18

- Ficha obrigatória dos 13 pontos antes de vender: `docs/business/NOVO-PROJETO.md`
- Sem alteração no site; sem secrets; sem SLA inventado

## Version 1.6.28

**Date:** 2026-09-18

- Matriz interna dos 13 SKUs em `docs/business/MATRIZ-SERVICOS.md` (entrega, exclusões, terceiros, responsabilidades)
- Sem preço, sem SLA inventado, sem página no site

## Version 1.6.27

**Date:** 2026-09-18

- Documentação operacional em `docs/business/` (serviços, custos, propriedade, entrega, suporte, automações)
- Requisitos internos de privacidade e termos em `docs/legal/` — sem página nova e sem parecer jurídico
- Sem alteração de código do site

## Version 1.6.26

**Date:** 2026-09-18

- H1 do Hero quebra em telas estreitas (sem `nowrap` abaixo de 640px)
- CTAs em largura total no celular; área de toque mínima 44px
- Hover decorativo só com ponteiro fino; removido scale forçado em `.group` no toque
- Problemas em uma coluna até tablet; padding do Container e do rodapé respeitam safe-area / WhatsApp fixo
- `overflow-x: clip` no `html`

## Version 1.6.25

**Date:** 2026-09-18

- Preload da imagem do Hero só na Home (não compete com LCP nas outras URLs)
- Geist Mono sem preload; `dns-prefetch` do Instagram e `preconnect` do WhatsApp saíram do layout
- CSS: removido `transition: all` universal e `transform` em todo link
- HomeReveal usa um IntersectionObserver compartilhado
- Sem biblioteca nova; Hero Motion preservado

## Version 1.6.24

**Date:** 2026-09-18

- Skip para `main#conteudo`; foco visível global; Escape no menu mobile
- Formulário de contato com campos obrigatórios, erros associados e aviso de envio
- Links externos anunciam nova janela; `prefers-reduced-motion` não deixa o Hero em branco
- Sem claim WCAG; template `a11yalt` intacto

## Version 1.6.23

**Date:** 2026-09-18

- Backlog editorial em `25-CONTENT-BACKLOG.md` (seis temas; nenhum artigo no ar)
- ADR-026: sem `/conteudo` até haver estoque

## Version 1.6.22

**Date:** 2026-09-18

- NAP visível no rodapé e em `/contato/`: Torres/RS, telefone, e-mail (mesmo dado do schema)
- JSON-LD Organization: `contactPoint`; sem rua, CEP, horário ou coordenadas inventados
- Sem páginas de cidade

## Version 1.6.21

**Date:** 2026-09-18

- Links internos: bloco “Também neste site” nas páginas comerciais, projetos, agenda e privacidade
- Home mensuração aponta para `/mensuracao/`; `/projetos/` ganha CTA de contato
- Método liga o texto de medir a `/mensuracao/`

## Version 1.6.20

**Date:** 2026-09-18

- Logo público: `/assets/icons/vernity_logo.webp` (grafia Vernity). O arquivo `vernety_logo.webp` saiu.
- Header, rodapé e JSON-LD Organization usam o mesmo caminho.

## Version 1.6.19

**Date:** 2026-09-18

- `/privacidade/`: texto curto para o visitante (o que pedimos, para que, para onde vai)
- SEO técnico: canonical da Home com `/`; layout sem canonical global; JSON-LD em `/agendar/`, `/projetos/`, `/como-trabalhamos/`
- `robots.txt` sem Crawl-delay; bloqueio de `/templates/` e `/contato/sucesso/`
- Meta keywords removida

## Version 1.6.18

**Date:** 2026-09-18

- Rota `/privacidade/`: o que o site faz com os dados hoje (WhatsApp, agenda Google, sem GA/Pixel)
- Sem `/termos` e sem banner de cookies (ADR-025)
- Formulário de `/contato/`: aceite obrigatório, não pré-marcado
- Sitemap e rodapé

## Version 1.6.17


**Date:** 2026-09-18

- Rota `/contato/`: formulário curto (nome, negócio, como falar, problema); sem escolha de stack
- Envio pelo WhatsApp (site estático; pipeline de lead da 23-LEAD-CAPTURE ainda não implementado)
- Nav/rodapé Contato e atalho no diagnóstico da Home

## Version 1.6.16

**Date:** 2026-09-18

- Rota `/mensuracao/`: visitas, origem, páginas, cliques e contatos identificáveis; visualização ≠ contato ≠ venda
- Sem promessa de ROI; sem ligar GA4/Pixel nesta etapa
- Sitemap, rodapé e link na oferta da Home

## Version 1.6.15

**Date:** 2026-09-18

- Rota `/integracoes/`: por que ferramentas juntas reduzem cópia manual; exemplos de conexão, não catálogo de API
- Sitemap, rodapé e link na oferta da Home

## Version 1.6.14

**Date:** 2026-09-18

- Rota `/automacao/`: H1 e intro do plano; exemplo de percurso (não pacote); custos externos e WhatsApp da Meta do cliente
- n8n citado só depois do benefício, como meio — não como produto
- Sitemap, rodapé e link na oferta de automação da Home

## Version 1.6.13

**Date:** 2026-09-18

- Rota `/presenca-no-google/`: SEO em linguagem de uso; sem garantia de ranking
- Search Console e perfil da empresa no Google descritos como contas do cliente, quando fizerem sentido
- Sitemap, rodapé e link na oferta de presença da Home

## Version 1.6.12

**Date:** 2026-09-18

- Rota `/sites/`: por que um site além do Instagram; site estratégico vs. só estar online; recorte em linguagem de uso
- ADR-024: páginas comerciais da refatoração; hub `/solucoes` da 04A suspenso
- Sitemap, rodapé e link na oferta de sites da Home

## Version 1.6.11

**Date:** 2026-09-17

- Home `#o-projeto-e-seu`: copy de propriedade e custos externos em parágrafos; fecho “não dependência desnecessária”
- Sem tom de contrato

## Version 1.6.10

**Date:** 2026-09-17

- Rota `/como-trabalhamos/`: Entender → Definir → Implementar → Testar → Entregar e orientar
- Home `#metodo` alinhada ao mesmo processo; acompanhamento continua na seção de mensuração
- Case Cristian Hendler: blog de saúde mental no que foi implementado

## Version 1.6.9

**Date:** 2026-09-17

- Home `#comecar`: copy “Você não precisa saber qual tecnologia precisa.” + exemplos como falas do negócio
- Seletor de necessidade e ida ao diagnóstico preservados

## Version 1.6.8

**Date:** 2026-09-17

- Cases: Ribeiro (landing Serra Gaúcha, WhatsApp, aparição em busca em menos de uma semana — sem posição); Jéssica (WhatsApp comum + Doctoralia); Cristian (site no ar; agenda Google e WhatsApp em implementação)
- Sem n8n no texto público; agenda do Google como fonte dos horários no caso Cristian

## Version 1.6.7

**Date:** 2026-09-17

- Rota `/projetos/` com três cases autorizados (Ribeiro Soluções Hidráulicas, Jéssica Chaves Costa, Cristian Hendler)
- Home `#projetos` aponta para os casos; resultado publicado: “Projeto implementado.” — sem métricas inventadas
- URL correta: jessicachaves.com.br

## Version 1.6.6

**Date:** 2026-09-17

- Home `#para-quem`: ICP em linguagem de confiança e serviço; exemplos ampliados; sem tom de exclusividade
- Origem Torres/RS e alcance Brasil preservados

## Version 1.6.5

**Date:** 2026-09-17

- Home `#pilares`: copy dos cinco movimentos (encontrar, converter, automatizar, medir, evoluir) em benefício, sem jargão de produto
- Visual dos cards preservado; sem métricas inventadas

## Version 1.6.4

**Date:** 2026-09-17

- Home `#conjunto`: fluxo visual das peças (Google/redes → site → contato → WhatsApp → agenda → confirmação → acompanhamento)
- Percurso apresentado como exemplo, não pacote obrigatório; identidade preto/vermelho mantida

## Version 1.6.3

**Date:** 2026-09-17

- Home: cinco ofertas aprofundadas (site, Google/SEO sem garantia de posição, automação, ferramentas conectadas, origem dos contatos)
- Tráfego separado de venda; cards e identidade da seção preservados

## Version 1.6.2

**Date:** 2026-09-17

- Home, seção de problemas: situações reais do dia a dia e fecho “É justamente aí que a Vernity entra.”
- Sem tom de ameaça extra; lista e identidade visual da seção preservadas

## Version 1.6.1

**Date:** 2026-09-17

- Hero: copy em linguagem comum (sites, presença no Google, tarefas repetidas) e CTAs “Quero melhorar meu negócio” / “Ver como a Vernity pode ajudar”
- H1, Hero Motion, imagem e identidade visual preservados

## Version 1.6.0

**Date:** 2026-09-17

- Home: narrativa reordenada (ADR-023) — o que a Vernity faz e o conjunto vêm antes de “para quem”
- Ofertas em linguagem comum; SEO só como nome secundário, sem garantia de posição
- Percurso vertical de exemplo (não pacote obrigatório); prova sem cases inventados
- Seções “você não precisa saber a tecnologia” e “o projeto é seu”
- Acompanhamento: visitas, origem, páginas e contato — sem receita e sem ligar GA4
- Hero Motion, CTAs do Hero e identidade visual preservados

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

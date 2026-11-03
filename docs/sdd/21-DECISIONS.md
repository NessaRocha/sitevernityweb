# 21 — Decisions (ADR)

Status inicial dos itens ADR-001 a ADR-014: **ACCEPTED** (2026-09-02). ADR-015 em diante: ver status de cada um. Novas decisões entram aqui **antes** de implementação que conflite com o código.

Formato: Context · Decision · Reason · Consequences · Status.

---

## ADR-001 — Spec-Driven Development adotado

**Context:** O repositório cresceu como site/portfólio. A empresa precisa de regras permanentes e specs por projeto, para pessoas e agentes de IA.

**Decision:** Adotar SDD com hierarquia: Standard → `.cursor/rules/` → `docs/sdd/` → código. Conflito com implementação existente não se resolve em silêncio.

**Reason:** Evitar retrabalho, scope creep e conhecimento só na memória da fundadora.

**Consequences:** Toda feature futura segue o fluxo de 10 passos do Standard. Esta ADR **não** autoriza refatorar o site agora.

**Status:** ACCEPTED

---

## ADR-002 — Client-Owned Infrastructure

**Context:** Risco de a Vernity hospedar contas, billing e dados de clientes como se fossem seus.

**Decision:** Sempre que tecnicamente possível, contas e infra individual pertencem ao cliente. Vernity recebe só acessos necessários. Cliente permanece dono se a relação acabar.

**Reason:** Autonomia, LGPD, ética comercial e redução de lock-in.

**Consequences:** Onboarding inclui transferência/criação de propriedades no nome do cliente. Pode aumentar tempo de implantação (documentar no escopo).

**Status:** ACCEPTED

---

## ADR-003 — Direct API First

**Context:** Intermediários (Twilio, n8n, CRMs all-in-one) podem ser úteis, mas viram dependência e custo oculto.

**Decision:** Priorizar APIs oficiais. Intermediários somente com justificativa técnica/comercial documentada. Twilio não é padrão.

**Reason:** Menos lock-in, ownership no cliente, superfície de falha menor.

**Consequences:** Código legado (ex.: GHL) pode divergir. Remoção/substituição exige ADR de implementação e análise [TO BE ANALYZED]. **Não alterar agora.**

**Status:** ACCEPTED

---

## ADR-004 — Cost by Design

**Context:** APIs, Meta, hosting e IA geram custo variável. Subsídio silencioso destrói margem.

**Decision:** Antes de serviço externo, responder o questionário de custo do Standard. Quem paga e quem é dono ficam explícitos. Sem subsídio silencioso.

**Reason:** Profitability (pilar 02) e transparência com o cliente.

**Consequences:** Algumas features “grátis na demo” não entram no produto. Preços de terceiros: [RESEARCH REQUIRED] na venda.

**Status:** ACCEPTED

---

## ADR-005 — Measurement by Design

**Context:** Presença digital sem métricas combinadas com o negócio vira opinião.

**Decision:** Definir objetivo, conversões, eventos, UTMs, coleta, dashboard e limites de atribuição **antes** de implementar. Só eventos aplicáveis.

**Reason:** Princípio “medir o que o digital traz”.

**Consequences:** Analytics não é “ligar o GA no final”. Eventos atuais: [TO BE ANALYZED]. Não implementar agora.

**Status:** ACCEPTED

---

## ADR-006 — Dashboard como componente central

**Context:** Relatórios nativos (GA, Meta) são técnicos e incompletos para o dono do negócio.

**Decision:** Dashboard Vernity é parte central do produto, em linguagem empresarial, modular (CORE + OPTIONAL), com coleta agendada e dados normalizados — sem puxar todas as APIs a cada view.

**Reason:** Autonomia digital e valor recorrente honesto.

**Consequences:** Escopo e custo de APIs a definir. **Não implementar agora.** Stack: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-007 — Google Calendar / Scheduling no Vernity Core

**Context:** Muitos clientes precisam de agenda, confirmação e lembrete, não só de um site.

**Decision:** Quando aplicável, scheduling é Core: Site → Scheduling → Google Calendar do cliente → automação → confirmação → lembrete. Google Cloud/Calendar do cliente.

**Reason:** Operação real do negócio, não só marketing.

**Consequences:** Não é obrigatório para todo pacote se o cliente não agenda. Inclusão no Presence: [TO BE DEFINED]. **Não implementar agora.**

**Status:** ACCEPTED

---

## ADR-008 — Infrastructure Isolation by Client

**Context:** Multi-tenant ingênuo mistura tokens e billing.

**Decision:** Não misturar desnecessariamente credenciais, tokens, dados, automações, contas ou billing. Falha A não compromete B.

**Reason:** Segurança, LGPD, confiança.

**Consequences:** Pode custar mais que um único bot compartilhado. Trade-off documentado por projeto.

**Status:** ACCEPTED

---

## ADR-009 — Digital Autonomy by Design

**Context:** Cliente típico não deve operar OAuth, GTM ou JSON para usar o que comprou.

**Decision:** UX e treino (Academy + Client Guide) para acesso, agenda, dashboard, tarefas comuns e autoajuda. Jargão interno não é UI.

**Reason:** Reduz Support Load e honra o posicionamento.

**Consequences:** Mais investimento em produto/docs do que em “explicar no WhatsApp da fundadora”.

**Status:** ACCEPTED

---

## ADR-010 — Recurring Revenue sem vendor lock-in

**Context:** Recorrência pode ser confundida com prender o cliente na infra da Vernity.

**Decision:** Implementation + Recurring + Expansion. Care não cria dependência artificial. Cliente dono das contas. Features fora do Care são expansão, não “brinde”.

**Reason:** Ética e escala.

**Consequences:** Escopo de Care precisa ser explícito. Preço Care: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-011 — Modular Architecture

**Context:** Cada site do zero não escala. “Só mudar a cor” não é produto.

**Decision:** Evoluir para Vernity Starter: reutilizar estrutura, SEO, analytics, dashboard, scheduling, QA, a11y, security, docs. Personalizar marca, conteúdo, nicho, identidade, serviços, estratégia e features necessárias.

**Reason:** Operational scalability e qualidade.

**Consequences:** Refactors grandes só com pedido + ADR. **Não modularizar o repo nesta etapa.**

**Status:** ACCEPTED

---

## ADR-012 — Quality Gate obrigatório

**Context:** Ship por “compilou” gera retrabalho e risco.

**Decision:** Pipeline BUILD → … → QUALITY GATE → PRODUCTION. Falha crítica bloqueia. DoD do Standard §27.

**Reason:** Qualidade como requisito.

**Consequences:** Releases mais lentos e mais previsíveis. Browsers-alvo: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-013 — No Single Point of Vanessa

**Context:** Conhecimento só na fundadora impede escala e férias.

**Decision:** Documentar arquitetura, integrações, serviços, config, eventos, deploy, recuperação e decisões. Proibido secret em doc.

**Reason:** Continuidade da empresa.

**Consequences:** Tempo de documentação entra no Done. Suporte humano não é o primeiro nível.

**Status:** ACCEPTED

---

## ADR-014 — Vernity Presence piso comercial provisório R$ 4.500

**Context:** Precisa de âncora comercial sem fingir unit economics fechado.

**Decision:** Implantação Presence **a partir de R$ 4.500**, provisório, sujeito a validação de escopo, margem e unit economics. **Não hardcoded** no produto/site sem aprovação.

**Reason:** Scope & profitability; evitar preço público prematuro.

**Consequences:** Propostas usam o piso com ressalva. Escopo incluso: [TO BE DEFINED]. Confirmado em 2026-09-03: **não publicar preços no site** nesta fase. O valor é registrado **apenas no SDD** (este ADR, [`02-BUSINESS-MODEL.md`](02-BUSINESS-MODEL.md), [`01-BRAND-POSITIONING.md`](01-BRAND-POSITIONING.md), [`18-CONTENT-GUIDELINES.md`](18-CONTENT-GUIDELINES.md), [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md), [`products/solutions/presence.md`](products/solutions/presence.md)) e em `VERNITY-STANDARD.md` como referência comercial — **nunca** em `.cursor/rules/`, que contém apenas regra técnica permanente (ADR-020). Revisar o piso não deve exigir alterar regra de engenharia.

**Status:** ACCEPTED

---

## ADR-015 — Domínio canônico oficial `https://vernityweb.com.br`

**Context:** O repositório misturava `https://vernityweb.com` (`src/data/site.ts`, robots, sitemap), `https://vernityweb.com.br` (Open Graph da homepage) e o placeholder `https://**.com` (`src/app/seo.config.ts`). Isso quebra canonical, `metadataBase`, OG e Schema.org.

**Decision:** O domínio canônico oficial é **`https://vernityweb.com.br`**. `www.vernityweb.com.br` é variante/redirect, nunca canonical concorrente. Toda referência interna (metadata, canonical, schema, sitemap, robots, OG) usa o canonical oficial.

**Reason:** Um único canonical evita diluição de indexação e identidade inconsistente.

**Consequences:** Referências internas corrigidas na Etapa 03. Configuração de redirect `www` → apex e verificação de propriedade no Search Console são **HUMAN ACTION REQUIRED** (fora do código). `noreply@vernityweb.com` nas functions legadas permanece [TO BE ANALYZED] porque depende do domínio verificado no provedor de e-mail.

**Status:** ACCEPTED (2026-09-03)

---

## ADR-016 — Vercel como plataforma oficial de deploy

**Context:** Coexistem `netlify.toml` (com `publish = ".next"` e plugin Next), `netlify/functions/contact.js`, uma pasta `api/` descrita como "API functions for Vercel" e `output: 'export'` no `next.config.ts`. O DNS de `www.vernityweb.com.br` foi confirmado externamente resolvendo via `vercel-dns`.

**Decision:** **Vercel** é a plataforma oficial de deploy. Netlify passa a ser legado. Nenhuma dependência nova de Netlify entra no desenho arquitetural.

**Reason:** DNS já aponta para Vercel; manter dois modelos de deploy duplica custo cognitivo, risco de divergência e superfície de falha.

**Consequences:** Arquivos Netlify **não foram removidos nesta etapa** (ver [`16-TECHNICAL-ARCHITECTURE.md`](16-TECHNICAL-ARCHITECTURE.md)): `netlify/functions/contact.js` é hoje o único backend de formulário escrito, e remover antes da nova arquitetura de leads poderia derrubar o formulário caso ainda exista deploy Netlify ativo. Remoção fica condicionada à confirmação humana e à ADR-017. Nenhum DNS foi alterado.

**Status:** ACCEPTED (2026-09-03)

---

## ADR-017 — Direção da arquitetura de captura de leads

**Context:** Hoje o formulário envia `POST /api/contact`; existem duas implementações paralelas (`api/contact.js` e `netlify/functions/contact.js`) gravando em Google Sheets e notificando por SendGrid, e `src/lib/services/contact.ts` simula sucesso sem enviar nada. Com `output: 'export'` o Next não expõe rota de API própria.

**Decision:** Direção aprovada (sem implementação nesta etapa): **um único endpoint server-side na Vercel**, com validação no servidor, geração de `id` e `createdAt`, captura de origem/UTM, consentimento explícito, **persistência estruturada** em banco portável e notificação por e-mail transacional. Sem CRM pago e sem infraestrutura complexa nesta fase.

**Reason:** Atende Measurement by Design e evolução para dashboard/CRM sem lock-in, mantendo custo inicial baixo e propriedade dos dados.

**Consequences:** Exige remover `output: 'export'` (ver ADR-019) e escolher provedores. Especificação completa, comparação de opções e pendências em [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md). Contas, chaves e billing: **HUMAN ACTION REQUIRED** — nenhuma conta ou credencial foi criada.

**Status:** ACCEPTED (direção) — implementação PENDING

---

## ADR-018 — Posicionamento institucional da marca no site

**Context:** O site fala em primeira pessoa ("Sobre Mim", "Meu Portfólio", "Transformo ideias"), expõe LinkedIn e GitHub pessoais como links institucionais e carregava dados mortos de uma landing page de auditoria ADA em inglês.

**Decision:** A marca pública é **Vernity Web** e o site comunica **empresa de soluções digitais**. Linguagem de currículo, candidatura a vagas, experiência profissional individual e portfólio pessoal saem do site. Cases exigem conteúdo verdadeiro e autorização.

**Reason:** Coerência com o Standard e com a oferta de ecossistemas digitais.

**Consequences:** Etapa 03 removeu dados mortos e claims falsos. IA e copy **especificadas** na 04A ([`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md), ADR-021); `src/` ainda não reescrito. LinkedIn e GitHub pessoais no rodapé permanecem até decisão humana ([`18-CONTENT-GUIDELINES.md`](18-CONTENT-GUIDELINES.md)).

**Status:** ACCEPTED (2026-09-03)

---

## ADR-019 — Modo de saída do Next.js (`output: 'export'`)

**Context:** `next.config.ts` usa `output: 'export'` (site estático) e `images.unoptimized: true`. Não existe rota de API no Next; o formulário chama `/api/contact`, que só funciona se o host oferecer uma função externa equivalente. A direção de leads (ADR-017) exige código server-side, e a plataforma oficial é Vercel (ADR-016).

**Decision proposta:** **REMOVE IN NEXT IMPLEMENTATION STEP** — retirar `output: 'export'` junto com a implementação da arquitetura de leads, não antes e não isoladamente.

**Reason:** Export estático impede Route Handlers, validação server-side, persistência e notificação no mesmo deploy, além de desligar a otimização de imagens da Vercel. Remover agora, sem o endpoint novo, mudaria o artefato de build sem entregar valor e sem QA de deploy.

**Consequences:** Enquanto `export` permanecer, o formulário depende de função externa (Netlify) e pode estar quebrado em produção — **verificação humana necessária**. Ao remover, revisar `images.unoptimized`, o script `build:static`/`fix-paths` e o Quality Gate de release.

**Status:** PROPOSED — aguarda aprovação humana

---

## ADR-020 — Productized Services Architecture

**Context:** A oferta da Vernity estava descrita apenas como capacidades técnicas (sites, SEO, agenda, automações, dashboard) e uma única oferta com preço provisório (Presence, ADR-014). Sem catálogo, cada venda vira escopo novo: estimativa imprevisível, margem incerta, entrega não replicável e suporte sem fronteira. Vender "horas de desenvolvimento" contraria os pilares 01, 02 e 26 do Standard.

**Decision:** A Vernity adota **arquitetura de serviços produtizados**: produtos de entrada com escopo fechado, soluções de maior escopo, serviços recorrentes e expansões — convivendo com **soluções customizadas** quando a necessidade não couber no padronizado. Cada produto tem Product Spec própria em `docs/sdd/products/`, derivada de [`products/PRODUCT-SPEC-TEMPLATE.md`](products/PRODUCT-SPEC-TEMPLATE.md), com escopo, fora de escopo, custos externos, mensuração, documentação, treinamento, fronteira de suporte e riscos.

Regras que acompanham a decisão:

- Nenhum produto entra no catálogo comercial sem passar pelo **Product Profitability Gate**.
- Toda spec declara **External Costs** e **Client Ownership** (ADR-002, ADR-004).
- Toda spec declara mensuração e nível de atribuição; ROI só com Level 3 (ADR-005).
- **Preço é variável comercial**, não regra técnica: fica fora de `.cursor/rules` e não é publicado no site nesta fase.
- O Product Ladder é lógica de evolução, **não** caminho obrigatório nem upsell automático.
- Exclusões de produto são **critério de qualificação e direcionamento**, não rejeição do lead: havendo produto Vernity correspondente, a spec o nomeia; não havendo, registra "avaliação necessária", sem forçar direcionamento (aprovado em 2026-09-03).

**Reason:** Escopo fechado torna a entrega replicável, a margem previsível e o suporte limitado, permitindo crescer receita sem crescimento proporcional da carga operacional (Standard §26, §30). Manter Custom no catálogo preserva flexibilidade comercial sem contaminar os produtos padronizados.

**Consequences:** Catálogo e 13 Product Specs criados em `docs/sdd/products/` com status ARCHITECTURE APPROVED e unit economics [TO BE DEFINED] — **nenhum produto passou pelo gate com dado real**. [`02-BUSINESS-MODEL.md`](02-BUSINESS-MODEL.md), [`03-PRODUCT-ARCHITECTURE.md`](03-PRODUCT-ARCHITECTURE.md), [`04-SITE-ARCHITECTURE.md`](04-SITE-ARCHITECTURE.md) e [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md) passam a referenciar o catálogo. `23-LEAD-CAPTURE.md` prevê `productInterest` com identificadores estáveis, **sem implementação no formulário**. Preço, nomes comerciais finais e escopo fechado de cada produto continuam **HUMAN ACTION REQUIRED**.

**Correção de governança (2026-09-03, autorizada):** `.cursor/rules/vernity-core.mdc` citava o piso de R$ 4.500 como regra permanente. O valor foi removido da regra e substituído pelo princípio "preço é decisão comercial variável, não regra técnica". Nenhuma outra regra em `.cursor/rules/` cita valor. Referências em `docs/sdd/` e em `VERNITY-STANDARD.md` permanecem — ali o preço é registro comercial, não regra de engenharia.

**Status:** ACCEPTED (2026-09-03)

---

## ADR-021 — Information Architecture do site oficial (aquisição empresarial)

**Context:** O site ainda é um portfólio em âncoras (Sobre / Serviços / Portfólio / Contato). O catálogo tem 13 produtos (ADR-020). Sem IA, a tentação é listar os 13 com peso igual ou criar uma URL por SKU — ruim para o visitante não técnico, para SEO (thin/canibalização) e para conversão.

**Decision:** A arquitetura pública do `vernityweb.com.br` é de **aquisição empresarial**, especificada em [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md):

- Comunicação: Encontrar → Converter → Automatizar → Medir → Evoluir (não é nova taxonomia de produto).
- Home responde o quê / problema / para quem / resultado / método / tipos de solução / medição / prova / próximo passo — **sem** 13 cards equivalentes.
- Descoberta por **necessidade**; `productInterest` é mapeamento interno.
- Sitemap: lançamento enxuto (`/`, `/solucoes`, `/contato`, `/como-trabalhamos`, `/privacidade`); filhas de produto só com conteúdo e intenção; sem city pages em massa; blog só com estoque.
- CTA primário: diagnóstico / conversa. Sem preço no site. Sem ROI inventado.
- **Nenhuma interface nesta etapa.**

**Reason:** Alinha ADR-018 (marca empresa) com ADR-020 (produtos) sem forçar o catálogo na UI e sem stuffing.

**Consequences:** Copy e rotas atuais **divergem** desta spec até a etapa de implementação. Hero e algumas URLs da segunda onda dependem de decisão humana (§R da IA). Pesquisa de volume de busca: [RESEARCH REQUIRED] antes de expandir o sitemap.

**Status:** ACCEPTED (especificação) — implementação da IA na Home: Etapa 04B. Refino 04A.1: 2026-09-04.

### Refinamento 04A.1 (2026-09-04) — não substitui esta ADR

**Context:** Revisão humana da Home e da estratégia comercial pediu precisão de ICP, alcance e SEO sem reabrir a IA nem verticalizar a marca.

**Decision (aditivo):**

1. Marca institucional **ampla** — H1 permanece; a Vernity não é agência de um nicho.
2. **ICP prioritário de aquisição:** profissionais autônomos e negócios de serviços especializados cuja contratação depende de descoberta + autoridade + confiança + clareza + contato. Lista de segmentos em [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §04A.1 = prioridade, **não** exclusividade.
3. Alcance: Torres/RS e região (local) · RS (regional) · Brasil remoto (nacional). Sem limitar a marca a Torres.
4. Torres/RS permanece localização real (NAP). Sem páginas de cidade artificiais.
5. SEO futuro: problema + intenção + segmento quando relevante + produto transversal. Sem SKUs verticais.
6. Proibido thin content, doorway, troca de profissão em páginas clone.
7. Pesquisa externa obrigatória antes de expandir SEO/páginas. Clusters A–D = **RESEARCH REQUIRED**.

**Reason:** Crescimento orgânico no ICP sem reduzir a marca a uma vertical e sem granja de URLs.

**Consequences:** Home continua transversal (04B não reescrita nesta etapa). Catálogo ADR-020 intacto. Nenhuma página, keyword ou volume aprovados aqui.

**Status:** ACCEPTED (2026-09-04)

---

## ADR-022 — Conversa inicial via Google Calendar Appointment Scheduling (site próprio)

**Context:** O site institucional precisa de uma jornada profissional para reservar conversa comercial (30 min, Google Meet), sem duplicar calendário no Next.js e sem expor automação (n8n / WhatsApp) no frontend. ADR-007 descreve scheduling **de cliente** no Core; esta decisão cobre a **agenda comercial da Vernity** no site próprio.

**Decision:**

1. Rota `/agendar/` é página de conversão Vernity (experiência, copy, mensuração). Não é página de produto `/solucoes/agendamento`.
2. **Fonte de verdade de disponibilidade, formulário, confirmação e Google Meet:** Google Calendar Appointment Scheduling (URL pública já configurada: “Conversa inicial | Vernity Web”).
3. Frontend **não** gerencia slots, não coleta nome/e-mail/telefone e não implementa calendário próprio.
4. Integração no site: CTA Vernity que abre a URL oficial em nova aba. Sem iframe, sem widget azul do Google como CTA principal, sem script global no layout.
5. n8n e WhatsApp de confirmação/lembrete ficam **fora deste repositório**. O site não conhece webhook, OAuth nem secrets.
6. WhatsApp no site permanece canal de contato imediato; a agenda é intenção de reunião.

**Reason:** Sincronização nativa, Meet incluso, menor manutenção, sem duplicar dados de reserva no frontend.

**Consequences:** Conversão Level 2 da reserva só é confiável depois (Calendar → automação). Não disparar `schedule_completed` só porque a agenda abriu. Sem schema Appointment inventado.

**Status:** ACCEPTED (2026-09-14)

---

## ADR-023 — Narrativa da Home (refatoração estratégica, Etapa 2)

**Context:** A Home concentrava posicionamento, ICP, pilares e conversão numa ordem em que “para quem” e os pilares vinham antes de explicar o que a Vernity faz. A refatoração estratégica aprovou uma narrativa única, sem publicar ainda as 12 rotas previstas e sem ligar GA4.

**Decision:**

1. Ordem da Home: Hero → problemas → o que a Vernity faz → como as peças se conectam → pilares → para quem → prova (sem cases inventados) → começar sem jargão → como trabalhamos → o projeto é seu → acompanhamento → CTA.
2. Hero Motion, identidade preto/vermelho e CTAs do Hero **não** mudam nesta etapa (Etapa 3).
3. Sem páginas novas (`/sites`, `/contato`, etc.). Âncoras `#solucoes`, `#metodo`, `#diagnostico` permanecem.
4. Prova pública sem números, clientes ou depoimentos inventados.
5. Acompanhamento em linguagem comum (visitas, origem, páginas, contato). Sem tratar acesso como venda. Sem GA4/Pixel nesta etapa.
6. URLs da lista de até 12 páginas = etapas seguintes, só com conteúdo suficiente.

**Reason:** O visitante precisa entender o que a empresa faz antes de se ver no ICP ou no método.

**Status:** ACCEPTED (2026-09-17)

---

## ADR-024 — URLs comerciais da refatoração (`/sites` em vez de hub `/solucoes`)

**Context:** A Etapa 04A (ADR-021) especificou um hub `/solucoes` e filhas de produto. A refatoração estratégica aprovada em 2026-09-17 define páginas comerciais enxutas por intenção: `/sites`, `/presenca-no-google`, `/automacao`, `/integracoes`, `/mensuracao`. A Etapa 13 cria a primeira dessas rotas.

**Decision:**

1. Publicar `/sites/` como página comercial de sites (benefício primeiro; sem lista técnica; sem SKU).
2. Não criar `/solucoes` nesta etapa. O hub da 04A fica suspenso até decisão humana se as cinco páginas comerciais o substituem.
3. Demais URLs comerciais só nas etapas 14–17, com conteúdo próprio (sem thin content). `/presenca-no-google/` publicada na Etapa 14. `/automacao/` publicada na Etapa 15. `/integracoes/` publicada na Etapa 16. `/mensuracao/` publicada na Etapa 17. `/contato/` publicada na Etapa 18 (formulário → WhatsApp; POST de lead da 23-LEAD-CAPTURE permanece pendente por `output: export`). `/privacidade/` publicada na Etapa 19 (ADR-025).

**Reason:** Intenção distinta por URL, alinhada ao plano aprovado; evita duplicar um índice vazio.

**Status:** ACCEPTED (2026-09-18)

---

## ADR-025 — Política de privacidade pública; sem termos nem banner de cookies nesta etapa

**Context:** A IA (ADR-021) exige `/privacidade` antes de opt-in público. `/termos` só se houver contratação pelo site. Cookies de tracking estão desligados. O formulário de `/contato/` envia pelo WhatsApp (Etapa 18).

**Decision:**

1. Publicar `/privacidade/` descrevendo o fluxo real (WhatsApp, Google Calendar, hospedagem, `needInterest` na sessão). Sem inventar CNPJ, base legal nomeada, DPO ou prazo de arquivo em sistema inexistente.
2. Não criar `/termos`: contrato não fecha neste site.
3. Não criar banner nem página só de cookies: não há cookie de medição/publicidade da Vernity.
4. Checkbox de aceite no formulário, não pré-marcado, com link para a política. Aceite e horário seguem no texto do WhatsApp.

**Reason:** Cumprir transparência sem fingir conformidade jurídica completa nem pedir consentimento para rastreamento que não existe.

**Status:** ACCEPTED (2026-09-18)

---

## ADR-026 — Sem biblioteca `/conteudo` até haver estoque

**Context:** A IA (ADR-021) só autoriza `/conteudo` com ≥4 artigos úteis prontos. A Etapa 23 da refatoração pede conteúdo futuro. Publicar índice vazio ou “em breve” cria thin content.

**Decision:**

1. Não criar rota `/conteudo` nem posts nesta etapa.
2. Guardar a fila editorial em [`25-CONTENT-BACKLOG.md`](25-CONTENT-BACKLOG.md).
3. Publicar biblioteca só com pedido explícito + quatro textos prontos, cada um ligado a uma URL comercial já no ar.

**Reason:** SEO e entrega: benefício ao leitor, não quantidade de URLs.

**Status:** SUPERSEDED IN PART (2026-09-18) — a proibição de índice vazio permanece; a biblioteca foi autorizada com 12 artigos em ADR-027.

---

## ADR-027 — Biblioteca `/conteudo` com 12 artigos; `/blog` não é canônico

**Context:** ADR-026 impedia `/conteudo` sem estoque. O plano editorial com 12 artigos completos foi autorizado para implementação local. O plano citava `/blog`; a spec vigente e o pedido de implementação fixam `/conteudo`.

**Decision:**

1. Rota oficial: `/conteudo/` (índice) e `/conteudo/[slug]/` (artigos). Canonical absoluto nesse caminho. Breadcrumb: Conteúdo.
2. `/blog` e `/blog/[slug]` não são indexáveis; redirecionam em caráter permanente para `/conteudo` equivalente (compatibilidade; o site nunca publicou `/blog`).
3. Sitemap lista só `/conteudo` e os 12 artigos. Sem `/blog` no sitemap.
4. Textos públicos vêm do plano editorial, sem substituir artigo por resumo e sem preço fixo.
5. Deploy, Vercel produção, merge e push para branch protegida **não** fazem parte desta decisão. Publicação externa só com aprovação explícita após revisão no localhost.

**Reason:** Cumprir o estoque mínimo da IA (≥4) com pedido explícito; evitar conteúdo duplicado; preservar a URL já especificada no SDD.

**Status:** ACCEPTED (2026-09-18) — implementação local autorizada; deploy pendente.

---

## ADR-028 — GA4 no site próprio da Vernity; sem segunda tag e sem banner novo

**Context:** O fluxo Web no GA4 já existe (`G-4814XG2NBL` na conta da Vernity). O código tinha `analytics.ts` e `NEXT_PUBLIC_GA_ID`, mas `initialize()` não era chamado. ADR-025 não criou banner porque não havia cookie de medição. Pedido explícito: ligar GA4 neste projeto, sem GTM duplicado, sem Pixel, sem novo banner e sem alterar textos legais neste ajuste.

**Decision:**

1. Carregar só gtag.js a partir de `NEXT_PUBLIC_GA_ID` (build-time no export estático). Não hardcodar o ID. Não ligar GTM nem Meta Pixel.
2. `page_view` manual com `send_page_view: false`. `whatsapp_click` com `origin` genérico. `generate_lead` só após envio válido do formulário. Sem PII no GA4.
3. Não criar banner de cookies neste ajuste. O checkbox de `/contato/` não vale como consentimento de estatísticas.
4. Atualizar `/privacidade/` (finalidade, cookies do Google, retenção) **antes** do próximo deploy. Conta GA4: Vernity, site próprio.

**Reason:** Mensuração Level 1 pedida para o site da empresa, sem segunda tag e sem fingir um CMP que o site não tem.

**Status:** ACCEPTED (2026-10-29) — item 2 (`generate_lead`) e o atraso da política: emendados em ADR-029.

---

## ADR-029 — Intenção de contato, política alinhada ao GA4, sem opt-in

**Context:** O formulário público só abre o WhatsApp; não há backend nem resposta de recebimento. ADR-028 previa `generate_lead` e pedia atualizar `/privacidade/` antes do deploy. O texto público ainda negava cookies de medição.

**Decision:**

1. Evento do formulário válido: `contact_intent` (`origin: contato`). Não usar `generate_lead` até existir confirmação de recebimento.
2. Não disparar `whatsapp_click` no envio do formulário. `whatsapp_click` fica nos atalhos diretos.
3. Publicar na política o uso de GA4, a finalidade de medição, cookies de medição e a distinção do formulário. Sem inventar prazo de retenção, anonimização completa ou conformidade jurídica.
4. Atualizar a política **não** implementa consentimento. Continua sem banner/CMP. O GA4 segue carregando sem opt-in quando `NEXT_PUBLIC_GA_ID` está no build.
5. Conferir no painel GA4 (humano) se a medição otimizada de mudanças de histórico duplica `page_view`. Sem acesso ao painel nesta implementação.

**Reason:** Semântica honesta de conversão; texto público alinhado ao comportamento; não fingir que privacidade de cookies está resolvida.

**Status:** ACCEPTED (2026-10-29) — o carregamento sem opt-in e a ausência de aviso foram substituídos pelo ADR-030.

---

## ADR-030 — Aviso simples de estatísticas; GA4 só após aceite

**Context:** Pedido explícito de controle proporcional a site institucional. ADR-025/028/029 tinham evitado banner porque a medição ainda não existia ou carregava sem pergunta.

**Decision:**

1. Aviso discreto no rodapé, sem bloquear o site: Aceitar estatísticas, Recusar estatísticas (mesmo peso) e link para `/privacidade/`.
2. Preferência em `localStorage` (escolha, data, versão). Sem PII. Rodapé: Preferências de cookies.
3. Sem escolha ou recusa: não carregar gtag, não enviar, descartar fila. Aceite: uma tag, Consent Mode básico, só `analytics_storage` liberado. Publicidade negada. Page view da página atual; sem replay do passado.
4. Retirada: interrompe envio, grava recusa, apaga cookies `_ga*` deste site, recarrega se a tag já estava na página.
5. Sem `NEXT_PUBLIC_GA_ID`: não pedir estatísticas. Fechar aviso / navegar / formulário ≠ aceite.
6. Manter `page_view`, `whatsapp_click`, `contact_intent`. Sem `generate_lead`.

**Reason:** Medir só com autorização, com controle simples e reversível.

**Status:** ACCEPTED (2026-10-29)

---


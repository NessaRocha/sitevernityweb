# 04 — Site Architecture

**Standard:** pilares 06, 11, 13. Código atual **não** deve ser alterado nesta etapa.

## Estado confirmado (as-is)

App Next.js (App Router). Homepage em `src/app/page.tsx`:

1. `#hero` — `Banner`
2. `#about` — `Profile`
3. `#services` — `Services`
4. `#portfolio` — `Projects`
5. `#contact` — `Connect`
6. `Footer`

Navegação âncora: Início, Sobre, Serviços, Portfólio, Contato (`src/data/navigation.ts`).

Outras rotas confirmadas no glob: `src/app/contato/sucesso/page.tsx`, templates `a11yalt`. Mapa completo de rotas: [TO BE ANALYZED].

SEO: `src/app/seo.config.ts`, `src/views/homepage/seo.ts`, `src/data/site.ts`.  
`layout.tsx`: `lang` corrigido para `pt-BR` na Etapa 03 (conteúdo é PT-BR).

Rotas reais: `/`, `/contato/sucesso/`, `/templates/a11yalt/`. O `sitemap.xml` listava `/faq` (rota inexistente) — removido na Etapa 03. A permanência pública de `/templates/a11yalt/` (conteúdo legado em inglês sobre ADA) é decisão humana pendente; a URL saiu do sitemap, mas a rota continua existindo.

Organização pretendida pelas regras legadas: `src/views`, `src/sections`, `src/components/ui`. Caminhos nas regras antigas citam `landingpage/src/...` — [TO BE ANALYZED] se ainda batem com a raiz atual.

## Destino (to-be) — não implementar agora

O site oficial deve comunicar **empresa de soluções digitais**, não portfólio pessoal permanente.

Arquitetura de informação futura (páginas, funil, blog, área de cliente/dashboard): [TO BE DEFINED].

IA futura deve:

- mapear intenção de busca;
- headings e URLs semânticos;
- links internos;
- sitemap / robots;
- não keyword stuffing.

Ver [`06-SEO-SPEC.md`](06-SEO-SPEC.md) e [`18-CONTENT-GUIDELINES.md`](18-CONTENT-GUIDELINES.md).

### Catálogo de produtos na IA futura (registro, não decisão)

Com o catálogo aprovado (ADR-020), a arquitetura de informação futura deverá considerar:

- **produtos de entrada** — Diagnóstico, SEO Start, Landing, Agenda, Agenda+, Automate;
- **soluções** — Presence, Growth, Flow, Custom;
- **recorrência** — Care, Growth recorrente, Flow Care;
- **conversão** — conversão principal por página, não CTA genérico;
- **diagnóstico** — porta de entrada de baixo atrito, com destino próprio;
- **formulários de interesse** — identificação de qual produto interessa, via identificadores estáveis ([`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md)).

**URLs finais, agrupamento de páginas e hierarquia: [TO BE DEFINED] na Etapa 04, junto com SEO.** Nenhuma página foi criada ou alterada aqui. Preço não entra no site nesta fase.

Catálogo: [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md).

## Conflito explícito

Spec de posicionamento (empresa) **≠** copy e IA atuais (pessoa). Resolução = ADR de implementação futura, **não** mudança silenciosa.

# 04 — Site Architecture

**Standard:** pilares 06, 11, 13. Código atual **não** deve ser alterado nesta etapa.

## Estado confirmado (as-is, após Etapa 04B)

App Next.js (App Router). Homepage comercial em `src/app/page.tsx`:

1. `#hero` — posicionamento
2. `#problemas`
3. `#para-quem`
4. `#pilares` — Encontrar / Converter / Automatizar / Medir / Evoluir
5. `#solucoes` — tipos + necessidades
6. `#mensuracao`
7. `#prova`
8. `#metodo`
9. `#diagnostico`

Navegação MVP por **âncoras na Home**. Rotas `/solucoes`, `/como-trabalhamos`, `/contato` ainda não existem.

Outras rotas: `/agendar/` (conversão comercial — Google Calendar Appointment Scheduling), `/contato/sucesso/`, `/templates/a11yalt/` (fora da navegação comercial).

Outras rotas confirmadas no glob: `src/app/agendar/page.tsx`, `src/app/contato/sucesso/page.tsx`, templates `a11yalt`. Mapa completo de rotas: [TO BE ANALYZED].

SEO: `src/app/seo.config.ts`, `src/views/homepage/seo.ts`, `src/data/site.ts`, JSON-LD em `src/lib/entity-schema.ts`.  
`layout.tsx`: `lang` corrigido para `pt-BR` na Etapa 03 (conteúdo é PT-BR).

Rotas reais: `/`, `/agendar/`, `/contato/sucesso/`, `/templates/a11yalt/`. O `sitemap.xml` listava `/faq` (rota inexistente) — removido na Etapa 03. `/agendar/` entrou no sitemap (2026-09-14). A permanência pública de `/templates/a11yalt/` (conteúdo legado em inglês sobre ADA) é decisão humana pendente; a URL saiu do sitemap; a rota existe com `noindex`. 404 custom (`src/app/not-found.tsx`) em PT-BR; `/servicos` e city pages continuam inexistentes.

Organização pretendida pelas regras legadas: `src/views`, `src/sections`, `src/components/ui`. Caminhos nas regras antigas citam `landingpage/src/...` — [TO BE ANALYZED] se ainda batem com a raiz atual.

## Destino (to-be) — especificado na Etapa 04A, não implementar agora

O site oficial comunica **empresa de soluções digitais**, não portfólio pessoal permanente.

Arquitetura de informação, sitemap, Home, CTAs, SEO por URL e descoberta por necessidade: [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) (ADR-021).

Comunicação (não taxonomia de produto): Encontrar → Converter → Automatizar → Medir → Evoluir. Catálogo ADR-020 **não** foi reorganizado.

Lançamento previsto (URLs): `/`, `/solucoes`, `/contato`, `/como-trabalhamos`, `/privacidade`. Sem 13 páginas de produto iguais; sem city pages em massa.

Ver [`06-SEO-SPEC.md`](06-SEO-SPEC.md) e [`18-CONTENT-GUIDELINES.md`](18-CONTENT-GUIDELINES.md).

Catálogo: [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md). Preço não entra no site nesta fase. **Nenhuma página foi criada ou alterada na 04A.**

## Conflito explícito

Spec de posicionamento e IA (empresa, ADR-021) **≠** copy e rotas atuais (pessoa). Resolução = etapa de implementação, **não** mudança silenciosa.

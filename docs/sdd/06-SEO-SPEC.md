# 06 — SEO Spec

**Standard:** pilar 06. Regra operacional: `.cursor/rules/vernity-seo.mdc`.

## Princípio

SEO by Design. Beneficia **primeiro** o usuário. Sem keyword stuffing.

## Checklist de arquitetura (quando aplicável)

- Intenção de busca e arquitetura de informação
- HTML semântico e headings
- `title`, `description`, canonical
- Open Graph
- URLs estáveis e descritivas
- Links internos
- sitemap e robots
- Schema.org
- Imagens (alt, peso, formato)
- Conteúdo útil
- Mobile e performance (sinais de experiência)
- Indexação (Search Console do **cliente** quando for projeto de cliente)

## Confirmado neste repositório

- `src/app/seo.config.ts` e `src/views/homepage/seo.ts` existem (regras antigas descrevem dois níveis).
- `siteConfig.seo` em `src/data/site.ts` (title/description/keywords atuais ainda no tom de desenvolvimento web / portfólio).
- JSON-LD da entidade na homepage: grafo `Organization` (`#organization`) + `WebSite` (`#website`) + `ProfessionalService` (`#business`) em `<script type="application/ld+json">` (`src/lib/entity-schema.ts`). Sem `MarketingAgency`. Sem schema em `metadata.other`.
- `layout.tsx` `lang="pt-BR"` (Etapa 03).
- Keywords no config incluem tecnologias (React, Next.js, WordPress): substituir na implementação da IA — temas em [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §G–H. Sem inventar volume de busca. [RESEARCH REQUIRED] serps da segunda onda de URLs.

## Etapa 03 — o que foi resolvido

- Canonical oficial `https://vernityweb.com.br/` (ADR-015 + `trailingSlash`). Home e sitemap usam a barra final. Páginas internas declaram a própria URL; o layout **não** impõe canonical da Home.
- `lang="pt-BR"`.
- Schema.org: removidos certificações, avaliações e produto inexistentes; substituído por dados factuais. `WebPage` nas rotas internas indexáveis; grafo da entidade na Home.
- Sitemap: só rotas públicas reais. `robots.txt` bloqueia `/templates/` e `/contato/sucesso/`. Sem `Crawl-delay`.
- Links internos: páginas comerciais apontam para irmãs e para contato; Home liga `#mensuracao` a `/mensuracao/` (Etapa 21). Sem stuffing de âncoras.

OG image institucional: `/assets/images/og-image.png` (Open Graph e Twitter). Canonical permanece apex (`https://vernityweb.com.br`, ADR-015). Pendente: host de produção `www` vs apex (não alterar canonical automaticamente), verificação no Search Console (**HUMAN ACTION REQUIRED**). Description da Home alinhada ao alcance Torres/RS + Brasil, sem lista de cidades.

Local SEO: NAP Torres/RS (real). `areaServed` no JSON-LD da Home: Torres, Rio Grande do Sul e Brasil — mesmo alcance do copy. Telefone e local visíveis no rodapé e em `/contato/` (Etapa 22). Sem páginas de cidade artificiais; sem geo/rua/CEP no schema enquanto não houver endereço de atendimento público. Páginas por profissão só após pesquisa. Clusters futuros: **RESEARCH REQUIRED**.

## Projetos de cliente

SEO do cliente vive nas propriedades **do cliente** (Search Console, GA4). Vernity configura com acesso mínimo.

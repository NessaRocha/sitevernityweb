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
- JSON-LD na homepage via `next/script`.
- `layout.tsx` `lang="pt-BR"` (Etapa 03).
- Keywords no config incluem tecnologias (React, Next.js, WordPress): substituir na implementação da IA — temas em [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §G–H. Sem inventar volume de busca. [RESEARCH REQUIRED] serps da segunda onda de URLs.

## Etapa 03 — o que foi resolvido

- Canonical oficial `https://vernityweb.com.br` (ADR-015) aplicado em `metadataBase`, `alternates.canonical`, `robots.txt` e `sitemap.xml`.
- `lang="pt-BR"`.
- Schema.org: removidos certificações, avaliações e produto inexistentes; substituído por dados factuais.
- Sitemap: removida rota inexistente `/faq`.

Pendente: OG image real (`config.seo.ogImage` aponta para `/assets/images/og-image.jpg`, arquivo que **não existe** em `public/`), redirect `www` → apex, verificação no Search Console (**HUMAN ACTION REQUIRED**), revisão da `description` da homepage (lista longa de cidades, risco de keyword stuffing).

Arquitetura de informação institucional: definida na Etapa 04A; ICP e aquisição SEO refinados na **04A.1** ([`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md)). Local SEO: NAP Torres/RS (real); alcance nacional **sem** páginas de cidade artificiais; páginas por profissão só após pesquisa. Clusters futuros: **RESEARCH REQUIRED**.

## Projetos de cliente

SEO do cliente vive nas propriedades **do cliente** (Search Console, GA4). Vernity configura com acesso mínimo.

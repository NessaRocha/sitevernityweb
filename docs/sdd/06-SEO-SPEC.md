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
- `layout.tsx` `lang="en"` vs. conteúdo PT — **não corrigir agora**; registrar antes de mudar.
- Keywords no config incluem tecnologias (React, Next.js, WordPress): revisar na futura copy empresarial sem stuffing. [TO BE DEFINED] conjunto de intenções da empresa.

Sitemap, robots.txt, canonicals, OG image real (`config.seo.ogImage`): [TO BE ANALYZED]. Search Console / propriedade do domínio: [TO BE DEFINED] (Client Ownership: contas do dono do site).

## Projetos de cliente

SEO do cliente vive nas propriedades **do cliente** (Search Console, GA4). Vernity configura com acesso mínimo.

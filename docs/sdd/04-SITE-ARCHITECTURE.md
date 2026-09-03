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
`layout.tsx`: `lang="en"` com conteúdo predominantemente em português — conflito a registrar antes de qualquer correção.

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

## Conflito explícito

Spec de posicionamento (empresa) **≠** copy e IA atuais (pessoa). Resolução = ADR de implementação futura, **não** mudança silenciosa.

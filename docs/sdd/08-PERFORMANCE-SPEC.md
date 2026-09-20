# 08 — Performance Spec

**Standard:** pilar 08.

## Princípio

Performance by Design. Priorizar Core Web Vitals: **LCP, INP, CLS**.

## Considerar

Imagens; WebP/AVIF quando adequado; lazy loading; fontes; JS/CSS; scripts de terceiros; caching; code splitting; loading strategy.

`src/lib/config.ts` `performance`: quality 85; formats webp/avif; sizes 640–1536; lazy threshold 0.1 / rootMargin 50px.  
`layout.tsx`: `display: "swap"` nas fontes; Geist Mono sem preload (não é LCP). Logo/favicon **não** são preloaded.  
Home: preload do LCP (`hero-motion` WebP, `media` mobile/desktop) só na Home. Imagem do Hero com `fetchPriority="high"` e `decoding="sync"`.  
CSS global: sem `transition: all` em `*`. Reveal da Home: um `IntersectionObserver` compartilhado.  
Scripts de terceiros (GHL, analytics IDs vazios no config): cada um precisa de custo de performance + privacidade antes de ligar. Não ligar nesta etapa.

Budgets numéricos: [TO BE DEFINED] após baseline em produção. Medição atual: [TO BE ANALYZED] (existem `README_PERF.md`, `PERF_CHANGES.md`, `docs/lighthouse-optimization.md` — conteúdo legado, não reexecutado nesta etapa).

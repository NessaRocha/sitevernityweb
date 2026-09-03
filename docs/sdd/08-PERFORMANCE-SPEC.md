# 08 — Performance Spec

**Standard:** pilar 08.

## Princípio

Performance by Design. Priorizar Core Web Vitals: **LCP, INP, CLS**.

## Considerar

Imagens; WebP/AVIF quando adequado; lazy loading; fontes; JS/CSS; scripts de terceiros; caching; code splitting; loading strategy.

Budgets numéricos: [TO BE DEFINED] após baseline em produção. Medição atual: [TO BE ANALYZED] (existem `README_PERF.md`, `PERF_CHANGES.md`, `docs/lighthouse-optimization.md` — conteúdo legado, não reexecutado nesta etapa).

## Confirmado (as-is)

`src/lib/config.ts` `performance`: quality 85; formats webp/avif; sizes 640–1536; lazy threshold 0.1 / rootMargin 50px.  
`layout.tsx`: preload de logo/hero/favicon; `display: "swap"` nas fontes; dns-prefetch/preconnect (inclui `api.leadconnectorhq.com` — third-party; impacto [TO BE ANALYZED]).

Scripts de terceiros (GHL, analytics IDs vazios no config): cada um precisa de custo de performance + privacidade antes de ligar. Não ligar nesta etapa.

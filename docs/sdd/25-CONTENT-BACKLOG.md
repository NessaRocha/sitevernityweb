# 25 — Content backlog

**Status:** ACCEPTED (12 artigos implementados em `/conteudo`, revisão local) · **Date:** 2026-09-18  
**Etapa:** publicação local da biblioteca · ADR-026 + ADR-027  
**Standard:** pilares 01, 06, 11, 22. Plano: [`docs/content/PLANO-EDITORIAL-BLOG-VERNITY-12-ARTIGOS.md`](../content/PLANO-EDITORIAL-BLOG-VERNITY-12-ARTIGOS.md).

## Regra

Houve **autorização explícita** para publicar os 12 artigos do plano. A rota adotada é **`/conteudo/`** e **`/conteudo/[slug]/`**. `/blog` **não** é rota canônica (só redirect de compatibilidade).

A publicação **real** (produção) continua condicionada à **aprovação visual no localhost**. Preços fixos permanecem proibidos. Deploy permanece proibido nesta etapa.

Artigo ≠ página comercial. Não reescrever `/sites/` ou `/presenca-no-google/` com outro H1.

## Fila publicada (local)

Os 12 textos do plano estão no código (`src/data/content/articles.json`). A fila C01–C06 da Etapa 23 foi superada por este lote.

## Publicação

Pedido desta etapa: implementação local + Quality Gate de build. URL: `/conteudo/[slug]/`. CTA: conversa (`/contato/` ou `/agendar/`) e páginas comerciais já no ar. Sem GA4 ligado só para o conteúdo.

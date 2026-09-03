# 20 — Implementation Plan

**Esta etapa: zero implementação de produto.** Apenas fundação documental (v1.0.0, 2026-09-02).

## Fase 0 — Fundação SDD (atual)

- [x] `VERNITY-STANDARD.md`
- [x] `docs/sdd/*`
- [x] `.cursor/rules/vernity-*.mdc`
- [ ] Código do site — **não alterar**

## Fases futuras (não iniciar sem pedido + ADR se conflitar com código)

Ordem sugerida; datas e esforço: [TO BE DEFINED].

1. Resolver conflitos de regras Cursor antigas vs. `vernity-*.mdc`.
2. Baseline [TO BE ANALYZED]: rotas, formulários, GHL, analytics, a11y, performance, `lang`, copy.
3. ADR de reposicionamento do site oficial (IA, conteúdo, SEO) — só então alterar páginas.
4. Measurement plan do site Vernity (eventos aplicáveis) + contas próprias.
5. Privacy/LGPD pública.
6. Dashboard (arquitetura de dados, custo, ownership).
7. Scheduling Core (Calendar do cliente).
8. Starter / modularização sem big-bang não pedido.
9. Academy + Client Guide.
10. Care comercial (escopo, preço, métricas internas).

Cada fase: ler Standard → rules → SDD → critério de aceite → lista de arquivos → impacto → escopo só → testes → docs.

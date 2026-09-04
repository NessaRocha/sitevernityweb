# 20 — Implementation Plan

**Esta etapa: zero implementação de produto.** Apenas fundação documental (v1.0.0, 2026-09-02).

## Fase 0 — Fundação SDD (concluída em 2026-09-02)

- [x] `VERNITY-STANDARD.md`
- [x] `docs/sdd/*`
- [x] `.cursor/rules/vernity-*.mdc`

## Fase 1 — Auditoria (concluída em 2026-09-02)

Levantamento técnico do repositório real, sem alteração funcional.

## Fase 2 — Decisões + higiene crítica (concluída em 2026-09-03)

- [x] ADR-015 canonical, ADR-016 Vercel, ADR-017 leads, ADR-018 posicionamento, ADR-019 output mode (proposta)
- [x] Claims falsos removidos do Schema.org e dos dados mortos
- [x] Domínio canônico consistente
- [x] Acessibilidade crítica pequena
- [x] Mapa LGPD e achados de segurança
- [x] [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md)

## Fase 3 — Information Architecture (04A, documentação concluída em 2026-09-03)

- [x] [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) + ADR-021

## Fase 4 — Home comercial (04B, 2026-09-03)

- [x] Nova Home (hero aprovado, pilares, soluções por necessidade, método, diagnóstico)
- [ ] Expansão para `/solucoes`, `/como-trabalhamos`, `/contato`, `/privacidade` — **aguarda revisão humana**

## Fases futuras (não iniciar sem pedido + ADR se conflitar com código)

Ordem sugerida; datas e esforço: [TO BE DEFINED].

1. Decisões humanas da IA (hero, nav, diagnóstico pago/grátis) — [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §R.
2. Copy institucional segundo a IA; política de privacidade.
3. Implementar sitemap de lançamento (`/`, `/solucoes`, `/contato`, `/como-trabalhamos`, `/privacidade`) sem 13 páginas de produto.
4. Confirmar formulário em produção; aprovar ADR-019; leads (ADR-017) com necessidade → `productInterest`.
5. Aposentar Netlify e contato duplicado depois que os leads estiverem no ar.
6. Design System (tokens, botão, formulário, contraste, foco).
7. Segunda onda de URLs + SEO de conteúdo; measurement plan do site (§L da IA).
8. Dashboard (arquitetura de dados, custo, ownership).
9. Scheduling Core (Calendar do cliente).
10. Starter / modularização; Academy + Client Guide; Care comercial.
11. Resolver regras Cursor antigas vs. `vernity-*.mdc`.

Cada fase: ler Standard → rules → SDD → critério de aceite → lista de arquivos → impacto → escopo só → testes → docs.

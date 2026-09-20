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
- [x] `/como-trabalhamos/` e `/projetos/` (refatoração 2026-09-17)
- [x] `/sites/` (Etapa 13, ADR-024) — hub `/solucoes` da 04A permanece suspenso
- [x] `/presenca-no-google/` (Etapa 14)
- [x] `/automacao/` (Etapa 15)
- [x] `/integracoes/` (Etapa 16)
- [x] `/mensuracao/` (Etapa 17)
- [x] `/contato/` (Etapa 18) — envio via WhatsApp até existir endpoint de lead
- [x] `/privacidade/` (Etapa 19) — política do site atual; sem `/termos`; sem banner de cookies
- [x] SEO técnico (Etapa 20) — canonical por URL, sitemap/robots, JSON-LD das páginas que faltavam, sem meta keywords
- [x] Logo `vernity_logo.webp` (Etapa 20A) — grafia da marca no arquivo público
- [x] Links internos (Etapa 21) — páginas comerciais ligam às irmãs; Home `#mensuracao` → `/mensuracao/`
- [x] SEO local (Etapa 22) — NAP visível (Torres/RS + telefone); sem city pages; sem geo inventada
- [x] Conteúdo futuro (Etapa 23) — backlog em `25-CONTENT-BACKLOG.md`; biblioteca `/conteudo/` implementada localmente (ADR-027)
- [x] Acessibilidade (Etapa 24) — skip para `main`, foco visível, Escape no menu, formulário, reduced-motion; sem claim WCAG
- [x] Performance (Etapa 25) — preload do Hero só na Home; sem `transition: all` global; observer único no reveal; Geist Mono sem preload
- [x] Mobile first (Etapa 26) — H1 quebra em 360px; CTAs em largura total no celular; hover só com ponteiro fino; rodapé livre do WhatsApp fixo
- [x] Documentação interna (Etapa 27) — `docs/business/*` e `docs/legal/*`; não substitui contrato
- [x] Matriz dos serviços (Etapa 28) — `docs/business/MATRIZ-SERVICOS.md`; não publicada no site
- [x] Regra para novos projetos (Etapa 29) — `docs/business/NOVO-PROJETO.md`; 13 pontos antes da proposta
- [x] Revisão de copy (Etapa 30) — jargão e eco no texto público; Hero intacto
- [x] Validação final (Etapa 31) — lint, typecheck, build estático; Quality Gate documentado; sem deploy automático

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

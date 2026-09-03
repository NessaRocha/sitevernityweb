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

## Fases futuras (não iniciar sem pedido + ADR se conflitar com código)

Ordem sugerida; datas e esforço: [TO BE DEFINED].

1. Confirmar se o formulário funciona em produção; aprovar ADR-019 e implementar leads (endpoint, persistência, notificação, consentimento).
2. Política de privacidade pública + consentimento no formulário.
3. Aposentar Netlify e o código de contato duplicado depois que os leads estiverem no ar.
4. Information Architecture e copy institucional (fim do tom de portfólio).
5. Design System (tokens, botão, formulário, contraste, foco).
6. SEO de conteúdo e páginas institucionais.
7. Measurement plan (eventos aplicáveis) + contas próprias.
8. Dashboard (arquitetura de dados, custo, ownership).
9. Scheduling Core (Calendar do cliente).
10. Starter / modularização; Academy + Client Guide; Care comercial.
11. Resolver regras Cursor antigas vs. `vernity-*.mdc`.

Cada fase: ler Standard → rules → SDD → critério de aceite → lista de arquivos → impacto → escopo só → testes → docs.

# 22 — Changelog

## Version 1.2.0

**Date:** 2026-09-03

- Arquitetura de produtos criada em [`products/`](products/): catálogo, template de spec e 13 Product Specs (6 entrada, 4 soluções, 3 recorrência)
- ADR-020 (Productized Services Architecture) ACCEPTED
- [`02-BUSINESS-MODEL.md`](02-BUSINESS-MODEL.md), [`03-PRODUCT-ARCHITECTURE.md`](03-PRODUCT-ARCHITECTURE.md), [`04-SITE-ARCHITECTURE.md`](04-SITE-ARCHITECTURE.md) e [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md) passam a referenciar o catálogo
- `productInterest` previsto no modelo de lead, com identificadores estáveis — **não implementado** no formulário
- Preço não publicado; unit economics [TO BE DEFINED]
- **Somente documentação SDD.** Nenhuma alteração em `src/`, `public/`, configuração ou dependências

## Version 1.1.0

**Date:** 2026-09-03

- Decisões humanas registradas: marca institucional, domínio canônico, Vercel, direção de leads, sem preço público
- ADR-015 (canonical), ADR-016 (Vercel), ADR-017 (leads), ADR-018 (posicionamento) ACCEPTED; ADR-019 (output mode) PROPOSED
- Novo [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md)
- Mapa de dados pessoais e achados de segurança em [`09-SECURITY-PRIVACY.md`](09-SECURITY-PRIVACY.md)
- Higiene crítica no código: claims falsos, domínio canônico, acessibilidade pequena
- **Sem** dashboard, agenda ou automações

## Version 1.0.0

**Date:** 2026-09-02

- Initial Vernity Standard (`VERNITY-STANDARD.md`)
- SDD foundation (`docs/sdd/`)
- Cursor rules foundation (`.cursor/rules/vernity-*.mdc`)
- Business, quality, measurement and scalability principles
- ADRs 001–014 ACCEPTED
- **Nenhuma alteração funcional no site**

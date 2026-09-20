# 00 — Project Context

**Projeto:** vernityweb (site oficial / base de produto da Vernity Web)  
**Repositório:** [VanessaRochaVernity/vernityweb](https://github.com/VanessaRochaVernity/vernityweb)  
**Standard:** [`../../VERNITY-STANDARD.md`](../../VERNITY-STANDARD.md) v1.0.0  
**Data desta fundação:** 2026-09-02

## O que este repositório é hoje

Site Next.js da Vernity Web, ainda com **arquitetura e conteúdo de portfólio/pessoal** (primeira pessoa, seções Sobre/Portfólio/Contato). Confirmado em código: `src/app/page.tsx`, `src/data/site.ts`, `src/data/navigation.ts`, `src/views/homepage/data.ts`.

**Nenhuma alteração funcional nesta etapa.** Fundação SDD apenas.

## O que a Vernity é (destino)

Empresa de soluções digitais. Não vende apenas sites. Projeta ecossistemas digitais sob demanda do cliente (ver Standard, seção Missão).

Princípios centrais: produto para usuário + negócio + busca + formas de acesso; e **mensuração** do que o digital traz ao negócio.

## Hierarquia das fontes de verdade

1. [`VERNITY-STANDARD.md`](../../VERNITY-STANDARD.md)
2. [`.cursor/rules/`](../../.cursor/rules/)
3. `docs/sdd/` (este conjunto)
4. Código existente

Conflito código × spec aprovada → registrar em [`21-DECISIONS.md`](21-DECISIONS.md) **antes** de implementar.

## Índice SDD

| Doc | Assunto |
| --- | --- |
| [01-BRAND-POSITIONING.md](01-BRAND-POSITIONING.md) | Posicionamento de marca |
| [02-BUSINESS-MODEL.md](02-BUSINESS-MODEL.md) | Modelo de negócio e ofertas |
| [03-PRODUCT-ARCHITECTURE.md](03-PRODUCT-ARCHITECTURE.md) | Arquitetura de produto (Core / módulos) |
| [04-SITE-ARCHITECTURE.md](04-SITE-ARCHITECTURE.md) | Arquitetura atual e futura do site |
| [05-DESIGN-SYSTEM.md](05-DESIGN-SYSTEM.md) | Design system |
| [06-SEO-SPEC.md](06-SEO-SPEC.md) | SEO |
| [07-ACCESSIBILITY-SPEC.md](07-ACCESSIBILITY-SPEC.md) | Acessibilidade |
| [08-PERFORMANCE-SPEC.md](08-PERFORMANCE-SPEC.md) | Performance |
| [09-SECURITY-PRIVACY.md](09-SECURITY-PRIVACY.md) | Segurança e LGPD |
| [10-QUALITY-QA.md](10-QUALITY-QA.md) | Qualidade e QA |
| [11-MEASUREMENT-ANALYTICS.md](11-MEASUREMENT-ANALYTICS.md) | Mensuração, UTMs, atribuição |
| [12-DASHBOARD-SPEC.md](12-DASHBOARD-SPEC.md) | Vernity Dashboard |
| [13-AUTOMATION-INTEGRATIONS.md](13-AUTOMATION-INTEGRATIONS.md) | Agenda, automações, APIs |
| [14-SCALABILITY.md](14-SCALABILITY.md) | Custo, isolamento, escala |
| [15-DIGITAL-AUTONOMY.md](15-DIGITAL-AUTONOMY.md) | Autonomia digital e treinamento |
| [16-TECHNICAL-ARCHITECTURE.md](16-TECHNICAL-ARCHITECTURE.md) | Arquitetura técnica |
| [17-COMPONENT-RULES.md](17-COMPONENT-RULES.md) | Regras de componentes |
| [18-CONTENT-GUIDELINES.md](18-CONTENT-GUIDELINES.md) | Conteúdo e tom |
| [19-DELIVERY-CARE.md](19-DELIVERY-CARE.md) | Entrega, Quality Gate, Care |
| [20-IMPLEMENTATION-PLAN.md](20-IMPLEMENTATION-PLAN.md) | Plano (sem execução nesta etapa) |
| [21-DECISIONS.md](21-DECISIONS.md) | ADRs |
| [22-CHANGELOG.md](22-CHANGELOG.md) | Changelog da fundação |
| [23-LEAD-CAPTURE.md](23-LEAD-CAPTURE.md) | Arquitetura de captura de leads |
| [24-INFORMATION-ARCHITECTURE.md](24-INFORMATION-ARCHITECTURE.md) | IA e arquitetura comercial do site (Etapa 04A) |
| [25-CONTENT-BACKLOG.md](25-CONTENT-BACKLOG.md) | Biblioteca `/conteudo/` (ADR-027); deploy só após aprovação |
| [../business/](../business/) · [../legal/](../legal/) | Operação interna; matriz; ficha de projeto novo (Etapas 27–29) |
| [products/PRODUCT-CATALOG.md](products/PRODUCT-CATALOG.md) | Catálogo de produtos e Product Ladder |
| [products/PRODUCT-SPEC-TEMPLATE.md](products/PRODUCT-SPEC-TEMPLATE.md) | Template reutilizável de Product Spec |
| [products/entry/](products/entry/) · [products/solutions/](products/solutions/) · [products/recurring/](products/recurring/) | Specs por produto |

## Identidade pública confirmada no código (as-is)

| Campo | Valor no código | Nota |
| --- | --- | --- |
| Nome | Vernity Web | Confirmado |
| URL canônica | `https://vernityweb.com.br` | Decidido em ADR-015 (2026-09-03); referências internas corrigidas |
| Hosting | Vercel | Decidido em ADR-016; DNS confirmado externamente |
| Autor no config | `Vernity Web` | Institucional por ADR-018 |
| E-mail | `contato@vernityweb.com.br` | Endereço comercial institucional (substitui o Hotmail público) |
| Telefone / WhatsApp | `+55 (51) 98220-2895` / `5551982202895` | Fonte: `src/data/site.ts` |
| Local | Torres/RS (NAP); alcance Torres, Rio Grande do Sul e Brasil | Schema `areaServed` alinhado ao copy; sem páginas de cidade |
| Redes | Instagram `@vernityweb`; perfil Google Meu Negócio no rodapé e no schema `sameAs` | LinkedIn e GitHub pessoais ainda no `footerLinks.social` legado, não no rodapé visível |

Razão social, CNPJ, marca registrada: [TO BE DEFINED].

## Fora de escopo desta etapa

Não alterar componentes, páginas, CSS, conteúdo, rotas, `package.json`, dependências, banco, APIs, deploy. Não implementar dashboard, agenda ou analytics. Não refatorar código.

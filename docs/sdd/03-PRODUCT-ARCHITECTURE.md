# 03 — Product Architecture

**Standard:** pilares 16, 18, 19, 20, 32. ADRs 006, 007, 011.

## Visão

Produto Vernity = **ecossistema modular**, não um site estático isolado.

Este documento descreve a arquitetura **técnica** de produto (Core e módulos). A arquitetura **comercial** — catálogo, escopo fechado, recorrência e expansão — está em [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md) (ADR-020). Os módulos abaixo são os blocos técnicos que os produtos do catálogo combinam.

Caminho: evoluir para um **Vernity Starter** reutilizável (estrutura, SEO, analytics, dashboard, scheduling, QA, a11y, security, documentation), personalizado por cliente.

## Vernity Core (quando aplicável ao cliente)

| Módulo | Papel | Nesta etapa |
| --- | --- | --- |
| Presença (site / LP) | Canal público | Site legado existe; não alterar agora |
| SEO | Descoberta | Spec em [`06-SEO-SPEC.md`](06-SEO-SPEC.md) |
| Measurement | Eventos, UTMs, KPIs | Spec em [`11-MEASUREMENT-ANALYTICS.md`](11-MEASUREMENT-ANALYTICS.md) |
| Dashboard | Linguagem de negócio | Spec em [`12-DASHBOARD-SPEC.md`](12-DASHBOARD-SPEC.md) — **não implementar** |
| Scheduling | Site → Calendar do cliente → confirmação/lembrete | Spec em [`13-AUTOMATION-INTEGRATIONS.md`](13-AUTOMATION-INTEGRATIONS.md) — **não implementar** |
| Quality / a11y / performance / security | Requisitos de entrega | Specs 07–10 |

## Módulos opcionais

Instagram · Facebook · LinkedIn · TikTok · YouTube · Blog · CRM · Revenue · Automations (e outros sob demanda).

Não exibir o que o cliente não usa. Não ligar APIs “por completo” sem valor e custo documentados.

## Reutilizar vs. personalizar

**Reutilizar:** estrutura, SEO, analytics, dashboard, scheduling, QA, a11y, security, documentation.  
**Personalizar:** marca, conteúdo, nicho, identidade, serviços, estratégia, funcionalidades necessárias.

## Integrações

Direct API First (ADR-003). Intermediários só com justificativa. Contas do cliente (ADR-002). Isolamento por cliente (ADR-008).

Stack concreta de dashboard, filas e CRM: [TO BE DEFINED]. Código legado (formulários, GHL, Netlify functions): [TO BE ANALYZED] vs. Direct API First — ver [`16-TECHNICAL-ARCHITECTURE.md`](16-TECHNICAL-ARCHITECTURE.md).

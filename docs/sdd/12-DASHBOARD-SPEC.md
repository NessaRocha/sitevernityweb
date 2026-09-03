# 12 — Dashboard Spec

**Standard:** pilar 16. ADR-006. **Não implementar nesta etapa.**

## Papel

Dashboard é **componente central** do produto Vernity. Linguagem empresarial.

| Evitar | Preferir |
| --- | --- |
| Session source / medium | De onde vieram suas visitas |
| Key event rate | Quantas visitas viraram contatos |

## Módulos

**CORE:** Overview · Acquisition · Conversion · SEO · Scheduling  

**OPTIONAL:** Instagram · Facebook · LinkedIn · TikTok · YouTube · Blog · CRM · Revenue · Automations  

Não mostrar módulos irrelevantes.

## Dados

Não consultar todas as APIs externas a cada abertura.

```
API → coleta agendada → cache/storage (se necessário) → dados normalizados → dashboard
```

Frequência proporcional. Sem infraestrutura complexa prematura.

Freshness (quão “ao vivo”): [TO BE DEFINED] por módulo. Stack (ETL, DB, auth do dashboard): [TO BE DEFINED]. Custo de APIs (Meta, Google): quem paga = cliente da propriedade, salvo decisão documentada. [RESEARCH REQUIRED] quotas e preços no momento da implementação.

ROI no dashboard só com atribuição Level 3 ([`11-MEASUREMENT-ANALYTICS.md`](11-MEASUREMENT-ANALYTICS.md)).

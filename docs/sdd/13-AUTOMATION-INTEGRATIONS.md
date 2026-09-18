# 13 — Automations & Integrations

**Standard:** pilares 18, 19, 20, 21. ADRs 003, 007.

**Não implementar agenda, WhatsApp Business API, nem automações nesta etapa.**

## Direct API First

Priorizar APIs oficiais. Sem intermediário sem necessidade documentada.

- Google Calendar: integração oficial; Calendar e Google Cloud **do cliente** no produto de agenda do cliente.
- Site institucional Vernity (ADR-022): Appointment Scheduling **da Vernity** via URL pública. Frontend não gerencia disponibilidade. n8n, se usado para WhatsApp depois, **não** entra neste repositório e **não** é exposto no frontend.
- Meta/WhatsApp: infraestrutura oficial da empresa cliente quando aplicável.
- Twilio: **não** padrão; só com justificativa.
- n8n e similares: ferramenta de implementação, **não** requisito de produto.

## Scheduling (Vernity Core quando aplicável)

```
Site → Scheduling → Google Calendar do cliente → Automation → Confirmation → Reminder
```

## WhatsApp / Meta

Conta, Meta Business, billing e consumo: **cliente**. Vernity implementa/configura/testa. Nunca prometer mensagem gratuita. Políticas e preços da Meta mudam. [RESEARCH REQUIRED] no momento da venda.

## Automações

Isoladas · documentadas · observáveis · recuperáveis · testáveis. Sem poço de credenciais multi-cliente.

## Observability (proporcional)

Uptime; erros; automações falhas; formulários falhos; 404; logs; falhas de API; freshness do dashboard.

## Legado neste repo

Docs e código mencionam GoHighLevel / LeadConnector, Google Sheets, Netlify functions, `SimpleContactForm`. Isso **pode conflitar** com Direct API First.

Situação levantada em 2026-09-03:

- `SimpleContactForm` → `POST /api/contact`: **ACTIVE** na interface; funcionamento em produção **INVESTIGATE** (ver ADR-019).
- `netlify/functions/contact.js` (Sheets + SendGrid): **LEGACY**, único backend escrito hoje.
- `api/contact.js`: duplicata para Vercel, **INVESTIGATE** (dependências fora do `package.json` raiz).
- `GhlFormIframe` + `preconnect` para `api.leadconnectorhq.com`: **LEGACY**, não renderizado na home.
- `sendContactForm` em `src/lib/services/contact.ts`: simula sucesso, não é usado — **SAFE TO REMOVE** em etapa de limpeza.

Substituição só após a arquitetura de leads ([`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md), ADR-017). Nada foi removido na Etapa 03.

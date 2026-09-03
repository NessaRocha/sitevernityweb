# 13 — Automations & Integrations

**Standard:** pilares 18, 19, 20, 21. ADRs 003, 007.

**Não implementar agenda, WhatsApp Business API, nem automações nesta etapa.**

## Direct API First

Priorizar APIs oficiais. Sem intermediário sem necessidade documentada.

- Google Calendar: integração oficial; Calendar e Google Cloud **do cliente**.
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

Docs e código mencionam GoHighLevel / LeadConnector, Google Sheets, Netlify functions, `SimpleContactForm`. Isso **pode conflitar** com Direct API First. [TO BE ANALYZED] fluxos atuais. Substituição só após ADR. Não remover agora.

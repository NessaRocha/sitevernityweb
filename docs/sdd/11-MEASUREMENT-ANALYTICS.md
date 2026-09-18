# 11 — Measurement & Analytics

**Standard:** pilares 14, 15, 17. Regra: `.cursor/rules/vernity-measurement.mdc`. ADR-005.

## Measurement by Design

Antes de implementar, definir:

- objetivo de negócio
- conversão principal
- conversões secundárias
- eventos
- KPIs
- origem
- UTMs
- método de coleta
- dashboard
- limitações da atribuição

Usar **somente** eventos aplicáveis.

## Catálogo de eventos (referência; não implementar agora)

`click_whatsapp` · `click_phone` · `click_email` · `click_cta` · `start_form` · `submit_form` · `schedule_start` · `schedule_complete` · `appointment_confirmed` · `appointment_cancelled` · `appointment_rescheduled` · `appointment_attended` · `appointment_no_show`

Eventos do site oficial Vernity (empresa): definidos na Etapa 04A — `click_cta`, `solution_interest`, `product_interest`, `click_whatsapp`, `start_form`, `submit_form`, `case_interaction`, `content_to_commercial`, `scheduling_interest`, `contact_conversion`. Detalhe e params: [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §L.

**Implementado no HTML (data-event / data-placement), sem GA4 ligado neste repo:**

- `scheduling_interest` — CTA interno para `/agendar/` (diagnóstico, rodapé)
- `schedule_google_open` — abertura da URL pública do Google Calendar
- `whatsapp_from_schedule_click` — WhatsApp a partir de `/agendar/`
- `schedule_page_view` — só se `gtag` já existir na página

**Não disparar** `schedule_complete` / `schedule_completed` só porque a agenda abriu. Confirmação real: Google Calendar (e automação posterior, fora do frontend).

Implementação atual `src/lib/services/analytics.ts` e pixels: [TO BE ANALYZED]. IDs no config podem estar vazios.

## Atribuição — não prometer perfeição

| Nível | Dados | Comunicação permitida |
| --- | --- | --- |
| LEVEL 1 — DIGITAL | visita / interação / conversão digital | métricas digitais |
| LEVEL 2 — LEAD | origem + lead identificado | jornada até lead |
| LEVEL 3 — REVENUE | lead + venda confirmada + valor | receita / ROI |

Sem evidência Level 3, **não** inferir receita nem ROI financeiro.

Contas GA4, GTM, Search Console, Meta: **do cliente** (ou da Vernity no site próprio, com ownership claro). Propriedade a verificar no Search Console é o canonical `https://vernityweb.com.br` (ADR-015) — criação/verificação é HUMAN ACTION REQUIRED.

Os UTMs também precisam ser capturados no lead, não só no analytics: ver [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md).

## UTM Standard

Parâmetros: `utm_source` · `utm_medium` · `utm_campaign` · `utm_content`.

Fontes (minúsculas, sem espaços): `instagram` · `facebook` · `linkedin` · `tiktok` · `youtube` · `google` · `newsletter` · `partner`.

Convenção:

- `utm_source`: canal/plataforma (lista acima ou documentar nova).
- `utm_medium`: tipo (`organic`, `paid`, `social`, `email`, `referral`, `cpc`). [TO BE DEFINED] lista fechada final.
- `utm_campaign`: `yyyy-mm_objetivo_nome` em kebab-case. [TO BE DEFINED] se outro padrão.
- `utm_content`: criativo ou variação (`bio-link`, `ad-a`, `reel-cta`).

Não usar acentos nem espaços. Não inventar campanhas no código.

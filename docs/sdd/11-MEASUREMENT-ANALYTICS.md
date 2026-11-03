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

**GA4 (site próprio Vernity Web):** fluxo Web `https://www.vernityweb.com.br`, variável `NEXT_PUBLIC_GA_ID` (gtag.js, obrigatória no **build** do export estático). Sem GTM e sem Meta Pixel. O ID não vai hardcoded no código. Loader: `src/components/analytics/Ga4Root.tsx` + `src/lib/ga4.ts`. `src/lib/services/analytics.ts` **não** injeta script.

Consentimento (ADR-030): aviso no rodapé; `localStorage` `vernity_analytics_consent` (escolha, data ISO, versão). Sem escolha ou recusa: **não** carrega gtag, **não** envia eventos, descarta fila. Aceite: uma tag, Consent Mode básico (`analytics_storage` granted; publicidade negada). Retirada: recusa persistida, cookies `_ga*` apagados, recarrega se a tag já tinha sido carregada. Sem ID: GA4 off e **sem** aviso. Fechar o aviso, navegar ou enviar o formulário **não** é aceite.

Eventos enviados ao GA4:

| Evento | Gatilho | Parâmetros |
| --- | --- | --- |
| `page_view` | primeira carga e troca de rota no App Router | `page_title`, `page_path`, `page_location` (origem + path; **sem** query nem hash) |
| `whatsapp_click` | clique em link/botão direto de WhatsApp | `origin`: `hero` \| `contato` \| `rodape` |
| `contact_intent` | formulário de `/contato/` válido, honeypot vazio, abertura do WhatsApp | `origin`: `contato` |

`send_page_view: false` no `gtag('config')`. Eventos antes do script ficam numa fila JS e saem depois do `config`. Voltar à mesma rota depois de outra página gera novo `page_view`. Re-render da mesma rota não gera extra.

**Não usar** `generate_lead` neste site: não há POST nem confirmação de recebimento. Abrir o WhatsApp é intenção, não lead confirmado (ADR-029).

O envio do formulário **não** dispara `whatsapp_click`. Marcações HTML (`data-event` / `data-placement`) permanecem; não disparam sozinhas. `schedule_page_view` continua só se `gtag` existir.

**Não disparar** `schedule_complete` / `schedule_completed` só porque a agenda abriu.

O checkbox de `/contato/` não é consentimento de estatísticas. Aviso e rodapé: ADR-030.

**Conferir no painel GA4 (humano, sem acesso da implementação):**
- Administração → fluxos de dados → Web → medição otimizada de mudanças de histórico: pode duplicar `page_view`.
- Cliques de saída: podem capturar URL de WhatsApp com texto. O código remove query desses parâmetros se o evento passar pelo `gtag`; desligar cliques de saída no fluxo reduz o risco. Não verificado neste painel.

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

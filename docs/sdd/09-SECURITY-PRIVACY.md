# 09 — Security & Privacy

**Standard:** pilares 09, 10. Regra: `.cursor/rules/vernity-security.mdc`.

## Segurança

Proporcional ao risco. OWASP como referência quando aplicável.

**Nunca:** expor secrets; commitar tokens; credenciais no frontend; confiar em input.

Considerar: validação; sanitização; XSS; CSRF; authn/authz; headers; CSP; rate limiting; dependências; HTTPS; least privilege.

Inventário de headers, CSP, rate limit, auth: [TO BE ANALYZED]. Funções Netlify / `api/` e formulários: [TO BE ANALYZED] (existem docs em `docs/` sobre formulário, Google Sheets, GHL — **não** copiar secrets).

Não criar credenciais. Não inventar secrets. Não documentar valores secretos.

## Isolamento

Credenciais, tokens, dados, automações, contas e billing **por cliente**. Falha A ↛ B. Ver [`14-SCALABILITY.md`](14-SCALABILITY.md).

## LGPD / privacidade

Documentar para cada fluxo: dados coletados; finalidade; armazenamento; compartilhamento; retenção; cookies; analytics; consentimento quando necessário.

Mínimo necessário. Dados sensíveis: atenção extra (ex.: saúde em projetos de clínica — [TO BE DEFINED] por cliente).

GA4: `NEXT_PUBLIC_GA_ID` via gtag.js somente após aceite (ADR-030). GTM e Meta Pixel **não** ligados. Base escolhida para estatísticas: consentimento. Checkbox de `/contato/` continua só para o lead.

## Mapa de dados pessoais (atualizado na Etapa 19, 2026-09-18)

| Fluxo | Dados | Finalidade | Destino | Terceiros | Retenção |
| --- | --- | --- | --- | --- | --- |
| Formulário `/contato/` | nome, negócio, canal, problema, aceite + horário ISO no texto | responder contato comercial | WhatsApp (`wa.me`); **sem** POST ao servidor | Meta | conversa no WhatsApp (fora do site) |
| Necessidade da Home | id `needInterest` | continuar o assunto no diagnóstico/contato | `sessionStorage` + query `need` | nenhum | sessão do navegador |
| Função legada `api/contact` / Netlify | nome, e-mail, mensagem, IP | legado; **não** está no fluxo público | planilha / e-mail (código morto) | Google Sheets, SendGrid | **desconhecida**; não usar |
| Cliques em WhatsApp (`wa.me`) | telefone/conversa no app | contato direto | Meta/WhatsApp | Meta | fora do controle do site |
| `mailto:` | e-mail do visitante ao iniciar contato | contato direto | cliente de e-mail do usuário | nenhum | n/a |
| Agenda `/agendar/` | o que a pessoa preenche no Google | marcar conversa | Google Calendar | Google | política do Google |
| Analytics (GA4 gtag) | path, title, `origin` de CTA; **sem** campos do formulário; cookies do GA4 | mensuração Level 1 | GA4 da Vernity | Google | política do Google (não inventar prazo aqui) |
| Iframe GoHighLevel | CRM | captura de lead | LeadConnector | GoHighLevel | componente legado; **não** usado nas páginas públicas |
| `useLocalStorage` | preferências (tema etc.) | UX | navegador | nenhum | **não** usado nas páginas públicas atuais |

Cookies de medição: cookies do GA4 **só depois do aceite**. Aviso simples + Preferências de cookies no rodapé (ADR-030). Pixel Meta: inativo.

## Gaps de privacidade

1. Página pública `/privacidade/`: descreve estatísticas opcionais, consentimento, recusa no rodapé e o Google no Analytics. Não substitui parecer jurídico.
2. Consentimento no formulário: **checkbox + link** (não pré-marcado) só para responder o contato. Estatísticas: aviso próprio (ADR-030).
3. Coleta de IP no servidor do formulário: **não ocorre** no fluxo público (export estático). Hospedagem pode ter logs técnicos (declarado na política).
4. Destino dos leads públicos: WhatsApp, não planilha. Pipeline 23-LEAD-CAPTURE permanece pendente.
5. Base legal nomeada, prazo de retenção em sistema próprio, CNPJ, encarregado: **ainda [TO BE DEFINED]**; a política não inventa esses campos.
6. Consentimento de estatísticas implementado de forma simples (não é CMP pago). Prazo de retenção no Google, CNPJ e DPO: **[TO BE DEFINED]**. Medição otimizada de cliques de saída no painel GA4: conferir (pode capturar URL de WhatsApp com texto).

## Achados de segurança (2026-09-03)

| Severidade | Onde | Impacto | Ação recomendada |
| --- | --- | --- | --- |
| Alta | `api/contact.js` e `netlify/functions/contact.js` — nome/mensagem interpolados no HTML do e-mail | injeção de HTML no e-mail recebido | escapar entrada ao construir o e-mail na nova arquitetura de leads |
| Média | mesmas funções — `Access-Control-Allow-Origin: *` (também em `netlify.toml`) | qualquer origem pode postar no endpoint | restringir origem e aplicar rate limit |
| Média | ausência de rate limit e anti-spam | abuso/spam | honeypot + limite por janela (§5 de `23-LEAD-CAPTURE.md`) |
| Média | cabeçalhos de segurança declarados em `metadata.other` (`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) | viram `<meta>`, não cabeçalhos HTTP reais | definir cabeçalhos na plataforma ao sair do export estático |
| Baixa | dependências de `api/` e `netlify/functions/` (`google-spreadsheet`, `@sendgrid/mail`) fora do `package.json` raiz | não auditadas no lockfile principal | resolver junto da decisão de leads; **não** rodar upgrade automático agora |

Secrets: nenhum valor de credencial encontrado no repositório; apenas leitura de `process.env`. Não há arquivo `.env*` versionado e `.gitignore` cobre `.env*` e `.vercel`.

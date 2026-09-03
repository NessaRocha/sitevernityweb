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

GA4 / GTM / Meta Pixel IDs no config via env (`NEXT_PUBLIC_*`) — ligar implica cookies e, em muitos casos, consentimento. Não implementar nesta etapa.

## Mapa de dados pessoais (levantado em 2026-09-03)

| Fluxo | Dados | Finalidade | Destino | Terceiros | Retenção |
| --- | --- | --- | --- | --- | --- |
| Formulário de contato (`SimpleContactForm` → `POST /api/contact`) | nome, e-mail, mensagem | responder contato comercial | função serverless legada | Google Sheets, SendGrid (código legado) | **desconhecida** |
| Função legada de contato | acrescenta **IP** e timestamp | não declarada ao titular | planilha e e-mail | idem | **desconhecida** |
| Cliques em WhatsApp (`wa.me`) | telefone/conversa no app | contato direto | Meta/WhatsApp | Meta | fora do controle do site |
| `mailto:` e `tel:` | e-mail/telefone do visitante ao iniciar contato | contato direto | cliente de e-mail/telefone do usuário | nenhum | n/a |
| Analytics (`analytics.ts`) | pageview/eventos, cookies GA e Pixel | mensuração | GA4 / Meta | Google, Meta | **inativo hoje** (IDs vazios; `initialize()` não é chamado) |
| Iframe GoHighLevel | dados do formulário do CRM | captura de lead | LeadConnector | GoHighLevel | não usado na home (componente legado; `preconnect` ainda no `layout.tsx`) |
| `localStorage` (hook `useLocalStorage`) | preferências | UX | navegador do usuário | nenhum | local |

Cookies próprios de tracking: **nenhum ativo hoje**. Por isso **não** foi criado banner de cookies nesta etapa — seria consentimento para algo que não existe.

## Gaps de privacidade (bloqueiam publicação de política)

1. Página pública de política de privacidade: **não existe**.
2. Consentimento no formulário: **não existe** (nem checkbox, nem link).
3. Coleta de IP no servidor sem finalidade declarada nem retenção.
4. Destino dos leads é e-mail e planilha pessoais — ver [`23-LEAD-CAPTURE.md`](23-LEAD-CAPTURE.md).
5. Base legal, prazo de retenção, encarregado/canal do titular: [TO BE DEFINED] com decisão humana; não inventar texto jurídico.
6. Se GA4/Pixel forem ligados, reavaliar consentimento **antes** do deploy.

## Achados de segurança (2026-09-03)

| Severidade | Onde | Impacto | Ação recomendada |
| --- | --- | --- | --- |
| Alta | `api/contact.js` e `netlify/functions/contact.js` — nome/mensagem interpolados no HTML do e-mail | injeção de HTML no e-mail recebido | escapar entrada ao construir o e-mail na nova arquitetura de leads |
| Média | mesmas funções — `Access-Control-Allow-Origin: *` (também em `netlify.toml`) | qualquer origem pode postar no endpoint | restringir origem e aplicar rate limit |
| Média | ausência de rate limit e anti-spam | abuso/spam | honeypot + limite por janela (§5 de `23-LEAD-CAPTURE.md`) |
| Média | cabeçalhos de segurança declarados em `metadata.other` (`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) | viram `<meta>`, não cabeçalhos HTTP reais | definir cabeçalhos na plataforma ao sair do export estático |
| Baixa | dependências de `api/` e `netlify/functions/` (`google-spreadsheet`, `@sendgrid/mail`) fora do `package.json` raiz | não auditadas no lockfile principal | resolver junto da decisão de leads; **não** rodar upgrade automático agora |

Secrets: nenhum valor de credencial encontrado no repositório; apenas leitura de `process.env`. Não há arquivo `.env*` versionado e `.gitignore` cobre `.env*` e `.vercel`.

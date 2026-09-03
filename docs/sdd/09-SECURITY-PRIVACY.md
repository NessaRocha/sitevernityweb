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

Inventário deste site (formulário, WhatsApp, pixels): [TO BE ANALYZED]. Política de privacidade pública: [TO BE DEFINED]. Base legal e DPO: [TO BE DEFINED] / [RESEARCH REQUIRED] conforme enquadramento da empresa.

GA4 / GTM / Meta Pixel IDs no config via env (`NEXT_PUBLIC_*`) — ligar implica cookies e, em muitos casos, consentimento. Não implementar nesta etapa.

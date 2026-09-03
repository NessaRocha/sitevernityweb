# 16 — Technical Architecture

**Standard:** pilares 13, 20, 21. Código **as-is**; sem refatoração nesta etapa.

## Confirmado

- Next.js `15.4.6`, React `19.1.0` (`package.json` name `landingpage`).
- TypeScript, Tailwind 4, ESLint `eslint-config-next`.
- App Router em `src/app/`.
- Dados: `src/data/`, views `src/views/homepage/`.
- Serviços: `src/lib/services/` (contact, analytics).
- Pastas `api/` e `netlify/functions/` existem.
- Deploy legado documentado como Netlify (`docs/netlify-migration-success.md`). Estado atual de hosting: [TO BE ANALYZED].

## Destino

Arquitetura modular (Starter). Direct API First. Isolamento por cliente. Observabilidade proporcional.

Banco, auth, filas, ambiente de dashboard: [TO BE DEFINED].  
Papel futuro de GHL / Sheets / Netlify functions vs. APIs oficiais: [TO BE ANALYZED] + ADR antes de remover.

Não adicionar dependências nesta etapa. Não alterar `package.json`.

## Relação com regras antigas

`.cursor/rules/project_architecture.mdc` descreve views/sections/components e SEO em dois níveis. Manter como **legado operacional do site atual** até ADR de reorganização. Conflito de paths `landingpage/src`: [TO BE ANALYZED].

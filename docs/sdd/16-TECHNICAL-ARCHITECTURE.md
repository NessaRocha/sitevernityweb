# 16 — Technical Architecture

**Standard:** pilares 13, 20, 21. Código **as-is**; sem refatoração nesta etapa.

## Confirmado

- Next.js `15.4.6`, React `19.1.0` (`package.json` name `landingpage`).
- TypeScript, Tailwind 4, ESLint `eslint-config-next`.
- App Router em `src/app/`.
- Dados: `src/data/`, views `src/views/homepage/`.
- Serviços: `src/lib/services/` (contact, analytics).
- Pastas `api/` e `netlify/functions/` existem.
- Plataforma oficial de deploy: **Vercel** (ADR-016). Netlify é legado.

## Deploy — classificação (2026-09-03)

| Item | Classificação | Nota |
| --- | --- | --- |
| Vercel (DNS de `www.vernityweb.com.br` via `vercel-dns`) | ACTIVE | plataforma oficial |
| `netlify.toml` (`publish = ".next"`, plugin Next, CORS `*`) | CONFLICTING | `publish` incompatível com `output: 'export'`, que gera `out/` |
| `netlify/functions/contact.js` | LEGACY / INVESTIGATE | único backend de formulário escrito hoje |
| `api/contact.js` (“for Vercel”) | INVESTIGATE | dependências em `api/package.json`, fora do lockfile raiz |
| `public/_redirects` (`/* → /index.html 200`) | CONFLICTING | regra de SPA que quebraria rotas do export estático no Netlify; inerte na Vercel |
| `public/_headers` (cache) | LEGACY | sintaxe Netlify; na Vercel o cache vem da plataforma |
| `output: 'export'` | CONFLICTING | ver ADR-019 |
| `docs/netlify-migration-success.md` e afins | LEGACY | documentação histórica |

Nada de Netlify foi removido nesta etapa: a remoção só é segura depois de a nova arquitetura de leads existir e de confirmar que não há deploy Netlify servindo o formulário. Nenhum DNS ou configuração remota foi alterado.

## Modo de saída do Next

`output: 'export'` recebeu recomendação **REMOVE IN NEXT IMPLEMENTATION STEP** (ADR-019), junto com a implementação de leads — não isoladamente. Enquanto permanecer: sem Route Handlers, sem otimização de imagem da Vercel (`images.unoptimized: true`) e `/api/contact` dependente de função externa.

## Destino

Arquitetura modular (Starter). Direct API First. Isolamento por cliente. Observabilidade proporcional.

Banco, auth, filas, ambiente de dashboard: [TO BE DEFINED].  
Papel futuro de GHL / Sheets / Netlify functions vs. APIs oficiais: [TO BE ANALYZED] + ADR antes de remover.

Não adicionar dependências nesta etapa. Não alterar `package.json`.

## Relação com regras antigas

`.cursor/rules/project_architecture.mdc` descreve views/sections/components e SEO em dois níveis. Manter como **legado operacional do site atual** até ADR de reorganização. Conflito de paths `landingpage/src`: [TO BE ANALYZED].

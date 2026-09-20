# 23 — Lead Capture Architecture

**Standard:** pilares 01, 04, 09, 10, 14, 20. ADR-017 (direção), ADR-016 (Vercel), ADR-019 (output mode), ADR-020 (produtos).  
**Status:** especificação. **Nada implementado nesta etapa.**

## 1. Objetivo

Transformar contato do site em **lead estruturado**, com origem conhecida, notificação confiável e dados portáveis — base para dashboard, CRM e automações futuras, sem CRM pago agora.

Conversão principal do site: envio de formulário qualificado (especificação futura, ADR-017). **Paralelo (2026-09-14):** conversa comercial via `/agendar/` + Google Calendar Appointment Scheduling (ADR-022). Não substitui o pipeline de formulário; não duplica coleta de dados no Next.js.

## 2. Fluxo aprovado

```
Site (formulário)
  → validação no cliente (UX)
  → POST endpoint server-side (Vercel)
  → validação no servidor (fonte de verdade)
  → anti-spam
  → montagem do lead (id, createdAt, origem, UTM, consentimento)
  → persistência estruturada
  → notificação por e-mail
  → resposta/confirmação ao usuário
```

Persistência **antes** da notificação: um e-mail que falha não pode perder o lead.

## 3. Modelo de dados inicial

| Campo | Tipo | Obrigatório | Nota |
| --- | --- | --- | --- |
| `id` | string (UUID) | sim | gerado no servidor |
| `createdAt` | timestamp UTC | sim | gerado no servidor |
| `name` | string | sim | |
| `email` | string | sim | validado |
| `phone` | string | não | formato BR [TO BE DEFINED] |
| `company` | string | não | negócio do lead |
| `productInterest` | enum (id estável) | não | qual produto interessa — ver §3.1 |
| `serviceInterest` | string livre | não | texto do usuário quando não houver produto correspondente; **não** substitui `productInterest` |
| `message` | text | sim | |
| `source` | string | sim | ex.: `website` |
| `page` | string | sim | rota de origem |
| `referrer` | string | não | quando disponível |
| `utmSource` | string | não | ver [`11-MEASUREMENT-ANALYTICS.md`](11-MEASUREMENT-ANALYTICS.md) |
| `utmMedium` | string | não | |
| `utmCampaign` | string | não | |
| `utmContent` | string | não | |
| `utmTerm` | string | não | |
| `consentPrivacy` | boolean + timestamp | sim | opt-in explícito, não pré-marcado |
| `status` | enum | sim | `new` → [TO BE DEFINED] demais estados |

Não coletar dado sem uso definido. IP e user agent: **só** se justificados como antifraude, com retenção curta declarada ([`09-SECURITY-PRIVACY.md`](09-SECURITY-PRIVACY.md)).

### 3.1 `productInterest`

Identifica qual produto do catálogo (ADR-020) motivou o contato, alimentando qualificação, dashboard e priorização comercial.

**Regra:** gravar o **identificador estável**, nunca o rótulo comercial. Nome comercial muda; histórico de lead não pode quebrar por causa disso. Labels ficam em configuração, fora do banco e fora do endpoint.

Valores previstos: `diagnostic` · `seo-start` · `landing` · `agenda` · `agenda-plus` · `automate` · `presence` · `growth` · `flow` · `custom` · `care` · `growth-recurring` · `flow-care` · `other`.

Fonte da lista: [`products/PRODUCT-CATALOG.md`](products/PRODUCT-CATALOG.md) (seção "Convenção de identificadores"). Valor desconhecido chegando ao servidor é rejeitado ou normalizado para `other` — nunca gravado cru.

Origem do valor: **não** pedir ao visitante que escolha “SEO Start / Flow / Presence”. Na IA (Etapa 04A) o visitante escolhe **necessidade**; o sistema mapeia para o `id` — [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md) §I e §K.

Também: inferência pela página de origem (`/solucoes/seo` → `seo-start`, etc.). Campo opcional: contato sem produto definido continua válido.

### 3.2 `needInterest` (UX)

Identificador da necessidade falada pelo usuário (`found`, `contacts`, `automate`, `schedule`, `results`, `complete`, `unsure`). Label pode mudar; o id de necessidade é estável para mensuração.

Persistir `needInterest` **e** o `productInterest` mapeado: o mapeamento comercial pode evoluir sem apagar o que a pessoa disse. Schema: [TO BE DEFINED] na implementação (campo novo vs. só `productInterest`). Valor desconhecido → `unsure` / `other`, nunca cru.

**Não implementado.** O formulário atual não tem estes campos. Implementação: ADR-017 + copy da IA.

## 4. Validação

Cliente: feedback imediato, sem ser a única barreira.  
Servidor (obrigatório): campos exigidos, formato de e-mail, tamanho máximo por campo, normalização (trim, e-mail minúsculo), rejeição de payload fora do schema, `Content-Type` correto, método `POST`.

Erros devolvem mensagem utilizável pela UI e por leitor de tela, ligados ao campo.

## 5. Anti-spam

Camadas mínimas, na ordem: honeypot; tempo mínimo de preenchimento; limite de tamanho; rate limit por IP/janela; origem esperada (sem CORS `*`).

CAPTCHA: **não** na primeira versão (atrito + terceiro + privacidade). Só se houver spam real medido. [TO BE DEFINED]

## 6. Consentimento

Checkbox não pré-marcado em `/contato/`, com link para `/privacidade/` (Etapa 19). O texto do WhatsApp inclui aceite e horário ISO. Persistência `consentPrivacy` em banco: quando existir endpoint (esta spec §7). Sem política, o checkbox não existia.

## 7. Persistência

Requisitos: dados **da Vernity** (site próprio), exportáveis, consultáveis por período/origem, sem lock-in, custo inicial nulo ou baixo, compatíveis com Vercel.

Comparação em §16. Recomendação em §19.

## 8. Notificação

E-mail transacional para o endereço comercial da Vernity, com os campos do lead e resposta direta ao e-mail do lead. Sem HTML interpolando entrada do usuário sem escape (falha existente hoje nas functions legadas). Confirmação ao usuário (tela e/ou e-mail): [TO BE DEFINED].

## 9. Observabilidade

Registrar sucesso/falha por etapa (persistência, e-mail) sem gravar conteúdo sensível em log; contador de erros; alerta para falha de e-mail; verificação periódica de que o formulário funciona em produção (hoje inexistente).

## 10. Falhas e retry

Persistência falha → responder erro honesto e não fingir sucesso.  
E-mail falha com lead persistido → responder sucesso e registrar pendência de notificação.  
Retry: no máximo curto e idempotente por `id`. Fila só quando houver volume que justifique.

## 11. Segurança

Segredos só em variáveis de ambiente do host, nunca no cliente nem em Markdown. Endpoint sem CORS aberto. Rate limit. Escape em todo HTML de e-mail. Sem devolver detalhe interno de erro ao cliente. Princípio do menor privilégio na credencial de banco.

## 12. LGPD

Finalidade: responder a contato comercial. Base legal e retenção: [TO BE DEFINED] com apoio humano ([`09-SECURITY-PRIVACY.md`](09-SECURITY-PRIVACY.md)). Direitos do titular (acesso, correção, exclusão) precisam de um caminho operacional — mesmo manual — documentado no CLIENT GUIDE.

## 13. Exportação

Exportação CSV/JSON sob demanda desde o primeiro dia. Sem exportação, não há portabilidade nem migração para CRM.

## 14. Evolução para CRM

O modelo de dados acima é o contrato. CRM futuro consome os mesmos campos. Nenhum CRM pago entra sem ADR de custo (ADR-004) e sem Direct API First (ADR-003).

## 15. Evolução para dashboard

`source`, `utm*`, `createdAt`, `status` e `productInterest` alimentam os módulos Acquisition e Conversion de [`12-DASHBOARD-SPEC.md`](12-DASHBOARD-SPEC.md) — `productInterest` é o que permite ler demanda por produto. Atribuição fica em Level 2 (lead) até haver dado de venda — nunca inferir receita.

## 16. Opções avaliadas (contexto real: Next 15 + Vercel + volume baixo)

**Persistência**

| Opção | Vercel | Custo inicial | Portabilidade | LGPD/dados | Risco |
| --- | --- | --- | --- | --- | --- |
| Postgres gerenciado (Neon/Vercel Postgres) | nativo | free tier | alta (SQL padrão, dump) | dados da Vernity | precisa conta + connection string |
| Supabase | boa | free tier | alta (Postgres) | idem | mais superfície do que o necessário agora |
| Google Sheets (atual) | via API | grátis | média (CSV) | planilha pessoal hoje | limites de API, sem schema, ruim para dashboard |
| Airtable / Notion | boa | free tier limitado | média | terceiro | lock-in e custo ao crescer |
| Vercel KV/Blob | nativo | free tier | baixa p/ consulta | ok | ruim para consulta relacional |
| Só e-mail (sem banco) | trivial | zero | nenhuma | — | perde histórico; inviabiliza dashboard |

**Notificação por e-mail**

| Opção | Custo inicial | Observação |
| --- | --- | --- |
| Resend | free tier | DX simples em Next/Vercel; exige domínio verificado |
| SendGrid (já no código legado) | free tier | reaproveita conta se existir; API key hoje ausente |
| Amazon SES | muito baixo por volume | configuração e reputação mais trabalhosas |
| SMTP do provedor de e-mail da empresa | incluso se já houver | depende do plano de e-mail corporativo |

Critério aplicado: compatibilidade com Vercel, custo de crescimento, portabilidade, LGPD e complexidade operacional — não popularidade.

## 17. Dependências externas

Domínio verificado no provedor de e-mail; banco gerenciado; variáveis de ambiente na Vercel; endereço comercial de destino. Nenhuma conta foi criada por agente.

## 18. Custos

Free tiers cobrem o volume atual esperado. Sem estimativa de volume real, qualquer projeção de custo seria invenção: [RESEARCH REQUIRED] no momento da contratação, incluindo o que acontece ao ultrapassar o tier (ADR-004).

## 19. Recomendação

Route Handler único em Next (`POST`) rodando como função na Vercel + **Postgres gerenciado** para persistência + **um** provedor de e-mail transacional com domínio próprio verificado. Sem CRM, sem fila, sem CAPTCHA na primeira versão.

Requer ADR-019 aprovada (remover `output: 'export'`).

## 20. Decisões humanas pendentes

- Endereço comercial de destino dos leads (hoje o código legado usa e-mail pessoal).
- Provedor de banco e provedor de e-mail (criar contas e chaves).
- Manter ou aposentar Google Sheets e as functions Netlify.
- Campos obrigatórios finais; necessidade visível (`needInterest`) + mapeamento interno `productInterest`; inferência por página; se `serviceInterest` livre continua existindo.
- Texto de consentimento e política de privacidade.
- Retenção e base legal.
- Confirmar se o formulário funciona hoje em produção.

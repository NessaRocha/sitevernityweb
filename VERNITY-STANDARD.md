# VERNITY STANDARD v1.0

**Status:** ACCEPTED  
**Versão:** 1.0.0  
**Data:** 2026-09-02  
**Escopo:** Regras permanentes e princípios globais da Vernity. Não substitui especificações de projeto em `docs/sdd/`.

Este documento é a fonte de verdade nº 1. Agentes de IA e pessoas devem lê-lo antes de implementar qualquer mudança futura. Nesta etapa o Standard **não autoriza** alteração visual, funcional ou estrutural no site existente.

---

## Hierarquia das fontes de verdade

1. **`VERNITY-STANDARD.md`** — princípios globais permanentes.
2. **`.cursor/rules/`** — regras operacionais obrigatórias para agentes de IA.
3. **`docs/sdd/`** — especificações deste projeto (`vernityweb`).
4. **Código existente** — implementação atual.

Quando houver conflito entre código existente e uma especificação **aprovada**, **não alterar silenciosamente**. Registrar a decisão em [`docs/sdd/21-DECISIONS.md`](docs/sdd/21-DECISIONS.md) **antes** da implementação.

Índice SDD: [`docs/sdd/00-PROJECT-CONTEXT.md`](docs/sdd/00-PROJECT-CONTEXT.md).

---

## Missão

A Vernity Web deixa de ser um site pessoal/portfólio e passa a ser uma **empresa de soluções digitais**.

A Vernity **não vende apenas sites**. Projeta **ecossistemas digitais** que combinam, conforme a necessidade do cliente:

sites e landing pages; SEO; presença digital; analytics; mensuração; dashboards; Google Calendar; agendamento; confirmações; lembretes; automações; integrações; sistemas web; acessibilidade; performance; segurança; qualidade de software; documentação; treinamento; autonomia digital.

### Princípios centrais

> Um produto Vernity deve funcionar para o usuário, para o negócio, para os mecanismos de busca e para diferentes formas de acesso.

> Não basta estar no digital. É necessário conseguir medir o que ele está trazendo para o negócio.

---

## 01 — Business & Value

A Vernity não vende tecnologia por tecnologia.

Antes de implementar qualquer funcionalidade, responder:

1. Qual problema resolve?
2. Para quem?
3. Qual resultado esperado?
4. Como será medido?
5. É realmente necessária?

Priorizar resultado empresarial e experiência do usuário.

Detalhe de projeto: [`docs/sdd/02-BUSINESS-MODEL.md`](docs/sdd/02-BUSINESS-MODEL.md).

---

## 02 — Scope & Profitability

Nenhuma funcionalidade entra automaticamente só porque é tecnicamente possível.

Avaliar: valor percebido; tempo de implantação; complexidade; custo; manutenção; suporte; escalabilidade; margem; risco.

Evitar scope creep. Mudanças fora do escopo devem ser registradas (decisão + impacto comercial).

**Preço provisório (não hardcoded no produto/site sem aprovação):**

- Vernity Presence: implantação **a partir de R$ 4.500**.
- Referência comercial provisória. Sujeita a validação de escopo, margem e unit economics (ADR-014).

---

## 03 — Client Ownership

Sempre que tecnicamente possível, contas e infraestrutura individual **pertencem ao cliente**.

Exemplos: domínio; hospedagem; Google Cloud; Google Calendar; GA4; Google Tag Manager; Search Console; Meta Business; Instagram; Facebook; WhatsApp Business; YouTube; LinkedIn; TikTok; banco dedicado; infraestrutura dedicada.

A Vernity recebe **apenas os acessos necessários**.

O cliente deve continuar proprietário da solução mesmo se encerrar a relação com a Vernity.

---

## 04 — Cost by Design

Antes de introduzir qualquer serviço externo, verificar:

- existe custo?
- existe free tier?
- uso comercial é permitido?
- quais limites?
- o que acontece ao ultrapassar?
- existe cobrança automática?
- quanto custa escalar?
- quem paga?
- quem é proprietário?
- existe lock-in?
- existe alternativa?

Custos variáveis individuais do cliente **não devem ser silenciosamente subsidiados** pela Vernity (Meta/WhatsApp, APIs, domínio, hospedagem dedicada, banco, armazenamento, processamento, IA, serviços premium).

Detalhe: [`docs/sdd/14-SCALABILITY.md`](docs/sdd/14-SCALABILITY.md).

---

## 05 — Scalability by Design

Projetar para crescer receita **sem** crescimento proporcional da carga operacional.

Isolar clientes. Evitar ponto único de falha. Reutilizar módulos (Vernity Starter), não copiar projetos inteiros sem critério.

Métricas internas futuras (não inventar valores): MRR, ARPA, Churn, Gross Margin, Support Load, Implementation Hours, Rework Rate, Autonomy Rate, Expansion Revenue.

---

## 06 — SEO by Design

SEO existe desde a arquitetura, não como camada posterior.

Quando aplicável: intenção de busca; arquitetura de informação; HTML semântico; headings; title; description; canonical; Open Graph; URLs; links internos; sitemap; robots; Schema.org; imagens; conteúdo; mobile; performance; indexação.

Evitar keyword stuffing. SEO deve beneficiar **primeiro** o usuário.

Spec: [`docs/sdd/06-SEO-SPEC.md`](docs/sdd/06-SEO-SPEC.md).

---

## 07 — Accessibility by Design

Acessibilidade é **requisito**, não melhoria opcional.

Usar **WCAG vigente** como referência. [RESEARCH REQUIRED] versão e conformidade-alvo deste produto (ex.: 2.2 AA).

Considerar: HTML semântico; teclado; foco; contraste; labels; alt text; mensagens de erro; nomes acessíveis; formulários; reduced motion; áreas de toque; leitores de tela; zoom; responsividade; não depender apenas de cor.

ARIA complementa HTML semântico; **não o substitui**.

Spec: [`docs/sdd/07-ACCESSIBILITY-SPEC.md`](docs/sdd/07-ACCESSIBILITY-SPEC.md).

---

## 08 — Performance by Design

Priorizar Core Web Vitals: LCP, INP, CLS.

Considerar: imagens; WebP/AVIF quando adequado; lazy loading; fontes; JavaScript; CSS; third-party scripts; caching; code splitting; loading strategy.

Criar performance budgets quando apropriado. Números-alvo deste site: [TO BE DEFINED] após baseline. [TO BE ANALYZED] medições atuais.

Spec: [`docs/sdd/08-PERFORMANCE-SPEC.md`](docs/sdd/08-PERFORMANCE-SPEC.md).

---

## 09 — Security by Design

Segurança proporcional ao risco. OWASP como referência quando aplicável.

Nunca: expor secrets; commitar tokens; colocar credenciais no frontend; confiar cegamente em inputs.

Considerar: validação; sanitização; XSS; CSRF; autenticação; autorização; headers; CSP; rate limiting; dependências; HTTPS; least privilege.

Spec: [`docs/sdd/09-SECURITY-PRIVACY.md`](docs/sdd/09-SECURITY-PRIVACY.md).

---

## 10 — Privacy & LGPD

Documentar: quais dados são coletados; finalidade; armazenamento; compartilhamento; retenção; cookies; analytics; consentimento quando necessário.

Atenção adicional a dados sensíveis. Coletar apenas o necessário.

Inventário deste projeto: [TO BE ANALYZED] no código e no hosting atuais.

---

## 11 — UX & Responsive Design

O produto deve funcionar em diferentes formas de acesso (dispositivos, teclado, zoom, conexão).

Estados obrigatórios quando houver interação: loading, vazio, erro, sucesso.

Não tratar mobile como “depois”.

---

## 12 — Software Quality / QA

Código compilando **não** significa tarefa concluída.

Verificar, quando aplicável: requisito; funcionalidade; regressão; console; links; formulários; loading; erro; sucesso; responsividade; acessibilidade; SEO; performance; browsers relevantes.

Critérios de aceite são obrigatórios em especificações de feature.

Spec: [`docs/sdd/10-QUALITY-QA.md`](docs/sdd/10-QUALITY-QA.md).

---

## 13 — Code Quality & Architecture

- Implementar somente o escopo aprovado.
- Não refatorar o que não foi pedido.
- Não adicionar dependências sem justificativa (custo, lock-in, manutenção).
- Não alterar arquitetura global silenciosamente.
- Preferir módulos reutilizáveis (caminho a um Vernity Starter).
- Personalização de cliente = marca, conteúdo, nicho, identidade, serviços, estratégia e funcionalidades necessárias — **não** “só trocar cores”.

Spec: [`docs/sdd/16-TECHNICAL-ARCHITECTURE.md`](docs/sdd/16-TECHNICAL-ARCHITECTURE.md), [`docs/sdd/17-COMPONENT-RULES.md`](docs/sdd/17-COMPONENT-RULES.md).

---

## 14 — Measurement by Design

Antes da implementação, definir: objetivo de negócio; conversão principal; conversões secundárias; eventos; KPIs; origem; UTMs; método de coleta; dashboard; limitações da atribuição.

Usar **somente** eventos aplicáveis ao projeto. Catálogo de exemplo (não implementar nesta etapa):

`click_whatsapp` · `click_phone` · `click_email` · `click_cta` · `start_form` · `submit_form` · `schedule_start` · `schedule_complete` · `appointment_confirmed` · `appointment_cancelled` · `appointment_rescheduled` · `appointment_attended` · `appointment_no_show`

Spec: [`docs/sdd/11-MEASUREMENT-ANALYTICS.md`](docs/sdd/11-MEASUREMENT-ANALYTICS.md).

---

## 15 — Analytics & Attribution

Não prometer atribuição perfeita.

| Nível | Significado | O que pode ser dito |
| --- | --- | --- |
| LEVEL 1 — DIGITAL | visita / interação / conversão digital | volume e comportamento digital |
| LEVEL 2 — LEAD | origem + lead identificado | origem até contato identificado |
| LEVEL 3 — REVENUE | lead + venda confirmada + valor | receita e ROI financeiro |

ROI financeiro **somente** com dados suficientes para Level 3. Nunca inferir receita sem evidência.

UTM padrão: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`. Fontes possíveis: instagram, facebook, linkedin, tiktok, youtube, google, newsletter, partner. Naming: [`docs/sdd/11-MEASUREMENT-ANALYTICS.md`](docs/sdd/11-MEASUREMENT-ANALYTICS.md).

---

## 16 — Vernity Dashboard

Dashboard é **componente central** do produto (não um extra opcional de marketing interno).

Linguagem **empresarial**. Evitar jargão técnico desnecessário.

Exemplos:

- Em vez de “Session source / medium” → “De onde vieram suas visitas”
- Em vez de “Key event rate” → “Quantas visitas viraram contatos”

Módulos CORE: Overview, Acquisition, Conversion, SEO, Scheduling.  
Módulos OPTIONAL: Instagram, Facebook, LinkedIn, TikTok, YouTube, Blog, CRM, Revenue, Automations.

Não mostrar módulos irrelevantes ao cliente.

Arquitetura de dados: API → coleta agendada → cache/storage quando necessário → dados normalizados → dashboard. Não consultar todas as APIs externas a cada abertura. Frequência proporcional. Não criar infraestrutura complexa prematuramente.

Spec: [`docs/sdd/12-DASHBOARD-SPEC.md`](docs/sdd/12-DASHBOARD-SPEC.md). **Não implementar nesta etapa.**

---

## 17 — Conversion / CRO

CTAs, formulários e jornadas devem ter objetivo mensurável.

Não otimizar “ palpite”. Hipótese → métrica → teste quando o volume justificar.

---

## 18 — Scheduling

Agenda faz parte do **Vernity Core** quando aplicável ao cliente.

Arquitetura desejada:

Site → Scheduling → Google Calendar **do cliente** → Automation → Confirmation → Reminder.

Google / Google Cloud devem pertencer à empresa cliente.

Spec: [`docs/sdd/13-AUTOMATION-INTEGRATIONS.md`](docs/sdd/13-AUTOMATION-INTEGRATIONS.md). **Não implementar nesta etapa.**

---

## 19 — Automations & Integrations

Automações devem ser: isoladas; documentadas; observáveis; recuperáveis; testáveis.

Evitar centralizar credenciais de vários clientes.

Não criar dependência desnecessária de n8n, Twilio ou qualquer fornecedor. Ferramentas são **decisões de implementação**, não parte obrigatória do produto.

---

## 20 — Direct API First

Priorizar integrações oficiais. Não adicionar intermediários sem necessidade.

Exemplos: Google Calendar → integração oficial. Meta/WhatsApp → infraestrutura oficial apropriada da empresa cliente quando aplicável.

Twilio **não** é dependência padrão. Uso somente com justificativa técnica/comercial documentada.

WhatsApp / Meta: conta, Meta Business, billing e consumo **pertencem ao cliente**. Vernity implementa, configura e testa. Nunca prometer mensagens gratuitas. Custos e políticas da Meta podem mudar. [RESEARCH REQUIRED] tabelas vigentes no momento da venda.

---

## 21 — Observability & Reliability

Quando proporcional ao projeto: uptime; error monitoring; failed automations; failed forms; 404; logs; API failures; dashboard freshness.

Falhas importantes devem ser detectáveis.

---

## 22 — Digital Autonomy by Design

O usuário comum **não** deve precisar compreender: API, OAuth, webhook, JSON, tokens, GTM, eventos internos, deploy, banco, infraestrutura.

O usuário deve conseguir: acessar; operar agenda; compreender dashboard; executar tarefas comuns; resolver problemas simples; encontrar ajuda.

Spec: [`docs/sdd/15-DIGITAL-AUTONOMY.md`](docs/sdd/15-DIGITAL-AUTONOMY.md).

---

## 23 — Documentation & Training

Entrega considera usuários com baixa maturidade digital.

Priorizar: linguagem simples; vídeos curtos; passo a passo; screenshots quando necessários; ajuda contextual; FAQ; troubleshooting.

Dois níveis:

- **VERNITY ACADEMY** — conteúdo reutilizável.
- **CLIENT GUIDE** — conteúdo específico do projeto.

Nenhuma solução deve depender de conhecimento apenas na memória da fundadora (**No Single Point of Vanessa**). Documentar arquitetura, integrações, serviços, configuração, eventos, deploy, recuperação e decisões. **Nunca** armazenar secrets na documentação.

---

## 24 — Delivery & Quality Gates

Antes de produção:

BUILD → FUNCTIONAL QA → RESPONSIVE → ACCESSIBILITY → SEO → PERFORMANCE → SECURITY → ANALYTICS → CONTENT → QUALITY GATE → PRODUCTION

Falha crítica impede release.

Spec: [`docs/sdd/19-DELIVERY-CARE.md`](docs/sdd/19-DELIVERY-CARE.md), [`docs/sdd/10-QUALITY-QA.md`](docs/sdd/10-QUALITY-QA.md).

---

## 25 — Recurring Operations

Modelo: **Implementation Revenue + Recurring Revenue + Expansion Revenue**.

Recorrência **não** significa criar dependência artificial (vendor lock-in).

Pode envolver: monitoring; maintenance; analytics; SEO; optimization; automation health; technical evolution.

Novas funcionalidades ficam **fora do Care** quando ultrapassarem o escopo do Care.

---

## 26 — Operational Scalability

Princípio de suporte: *uma pergunta recorrente não deve ser respondida manualmente para sempre.*

Quando dúvidas se repetirem: (1) verificar problema de UX; (2) melhorar produto; (3) melhorar documentação; (4) criar tutorial; (5) automatizar quando adequado. Suporte humano é **último** nível, não o primeiro.

Isolamento: nunca misturar desnecessariamente credenciais, tokens, dados, automações, contas ou billing de clientes diferentes. Falha do Cliente A não deve comprometer Cliente B.

---

## 27 — Definition of Done

Uma tarefa só pode ser marcada como DONE quando os itens **aplicáveis** estiverem atendidos:

- [ ] requisito implementado
- [ ] critérios de aceite atendidos
- [ ] sem erros relevantes de console
- [ ] responsividade validada
- [ ] acessibilidade validada
- [ ] SEO validado
- [ ] performance avaliada
- [ ] segurança considerada
- [ ] analytics validado
- [ ] estados de erro tratados
- [ ] testes executados
- [ ] documentação atualizada
- [ ] nenhuma mudança indevida fora do escopo

---

## Regras para agentes de IA (obrigatório)

Antes de implementar qualquer feature futura:

1. Ler este Standard.
2. Ler as regras relevantes em `.cursor/rules/`.
3. Ler os documentos SDD relevantes.
4. Identificar o requisito.
5. Identificar critérios de aceite.
6. Informar quais arquivos pretende alterar.
7. Avaliar impacto (negócio, custo, SEO, a11y, segurança, mensuração, autonomia).
8. Implementar somente o escopo.
9. Testar.
10. Atualizar documentação relevante.

Não realizar refatorações não solicitadas.  
Não adicionar dependências sem justificar.  
Não alterar arquitetura global silenciosamente.  
Não escolher serviços pagos sem documentar custo, pagador e ownership.  
Não criar credenciais.  
Não inventar secrets.

Regras operacionais: [`vernity-core.mdc`](.cursor/rules/vernity-core.mdc).

---

## Isolation by Client

Nunca projetar infraestrutura que misture desnecessariamente credenciais, tokens, dados, automações, contas ou billing de diferentes clientes.

---

## Modularity (Vernity Starter)

Reutilizar: estrutura; SEO; analytics; dashboard; scheduling; QA; accessibility; security; documentation.

Personalizar: marca; conteúdo; nicho; identidade; serviços; estratégia; funcionalidades necessárias.

---

## Relação com o código atual

O repositório `vernityweb` hoje opera como **site/landing** com tom de portfólio pessoal. Este Standard descreve o **destino da empresa**. Código existente permanece até ADRs de implementação. Ver [`docs/sdd/04-SITE-ARCHITECTURE.md`](docs/sdd/04-SITE-ARCHITECTURE.md) e [`docs/sdd/20-IMPLEMENTATION-PLAN.md`](docs/sdd/20-IMPLEMENTATION-PLAN.md).

Changelog: [`docs/sdd/22-CHANGELOG.md`](docs/sdd/22-CHANGELOG.md).

# 21 — Decisions (ADR)

Status inicial de todos os itens abaixo: **ACCEPTED** (2026-09-02), salvo nota. Novas decisões entram aqui **antes** de implementação que conflite com o código.

Formato: Context · Decision · Reason · Consequences · Status.

---

## ADR-001 — Spec-Driven Development adotado

**Context:** O repositório cresceu como site/portfólio. A empresa precisa de regras permanentes e specs por projeto, para pessoas e agentes de IA.

**Decision:** Adotar SDD com hierarquia: Standard → `.cursor/rules/` → `docs/sdd/` → código. Conflito com implementação existente não se resolve em silêncio.

**Reason:** Evitar retrabalho, scope creep e conhecimento só na memória da fundadora.

**Consequences:** Toda feature futura segue o fluxo de 10 passos do Standard. Esta ADR **não** autoriza refatorar o site agora.

**Status:** ACCEPTED

---

## ADR-002 — Client-Owned Infrastructure

**Context:** Risco de a Vernity hospedar contas, billing e dados de clientes como se fossem seus.

**Decision:** Sempre que tecnicamente possível, contas e infra individual pertencem ao cliente. Vernity recebe só acessos necessários. Cliente permanece dono se a relação acabar.

**Reason:** Autonomia, LGPD, ética comercial e redução de lock-in.

**Consequences:** Onboarding inclui transferência/criação de propriedades no nome do cliente. Pode aumentar tempo de implantação (documentar no escopo).

**Status:** ACCEPTED

---

## ADR-003 — Direct API First

**Context:** Intermediários (Twilio, n8n, CRMs all-in-one) podem ser úteis, mas viram dependência e custo oculto.

**Decision:** Priorizar APIs oficiais. Intermediários somente com justificativa técnica/comercial documentada. Twilio não é padrão.

**Reason:** Menos lock-in, ownership no cliente, superfície de falha menor.

**Consequences:** Código legado (ex.: GHL) pode divergir. Remoção/substituição exige ADR de implementação e análise [TO BE ANALYZED]. **Não alterar agora.**

**Status:** ACCEPTED

---

## ADR-004 — Cost by Design

**Context:** APIs, Meta, hosting e IA geram custo variável. Subsídio silencioso destrói margem.

**Decision:** Antes de serviço externo, responder o questionário de custo do Standard. Quem paga e quem é dono ficam explícitos. Sem subsídio silencioso.

**Reason:** Profitability (pilar 02) e transparência com o cliente.

**Consequences:** Algumas features “grátis na demo” não entram no produto. Preços de terceiros: [RESEARCH REQUIRED] na venda.

**Status:** ACCEPTED

---

## ADR-005 — Measurement by Design

**Context:** Presença digital sem métricas combinadas com o negócio vira opinião.

**Decision:** Definir objetivo, conversões, eventos, UTMs, coleta, dashboard e limites de atribuição **antes** de implementar. Só eventos aplicáveis.

**Reason:** Princípio “medir o que o digital traz”.

**Consequences:** Analytics não é “ligar o GA no final”. Eventos atuais: [TO BE ANALYZED]. Não implementar agora.

**Status:** ACCEPTED

---

## ADR-006 — Dashboard como componente central

**Context:** Relatórios nativos (GA, Meta) são técnicos e incompletos para o dono do negócio.

**Decision:** Dashboard Vernity é parte central do produto, em linguagem empresarial, modular (CORE + OPTIONAL), com coleta agendada e dados normalizados — sem puxar todas as APIs a cada view.

**Reason:** Autonomia digital e valor recorrente honesto.

**Consequences:** Escopo e custo de APIs a definir. **Não implementar agora.** Stack: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-007 — Google Calendar / Scheduling no Vernity Core

**Context:** Muitos clientes precisam de agenda, confirmação e lembrete, não só de um site.

**Decision:** Quando aplicável, scheduling é Core: Site → Scheduling → Google Calendar do cliente → automação → confirmação → lembrete. Google Cloud/Calendar do cliente.

**Reason:** Operação real do negócio, não só marketing.

**Consequences:** Não é obrigatório para todo pacote se o cliente não agenda. Inclusão no Presence: [TO BE DEFINED]. **Não implementar agora.**

**Status:** ACCEPTED

---

## ADR-008 — Infrastructure Isolation by Client

**Context:** Multi-tenant ingênuo mistura tokens e billing.

**Decision:** Não misturar desnecessariamente credenciais, tokens, dados, automações, contas ou billing. Falha A não compromete B.

**Reason:** Segurança, LGPD, confiança.

**Consequences:** Pode custar mais que um único bot compartilhado. Trade-off documentado por projeto.

**Status:** ACCEPTED

---

## ADR-009 — Digital Autonomy by Design

**Context:** Cliente típico não deve operar OAuth, GTM ou JSON para usar o que comprou.

**Decision:** UX e treino (Academy + Client Guide) para acesso, agenda, dashboard, tarefas comuns e autoajuda. Jargão interno não é UI.

**Reason:** Reduz Support Load e honra o posicionamento.

**Consequences:** Mais investimento em produto/docs do que em “explicar no WhatsApp da fundadora”.

**Status:** ACCEPTED

---

## ADR-010 — Recurring Revenue sem vendor lock-in

**Context:** Recorrência pode ser confundida com prender o cliente na infra da Vernity.

**Decision:** Implementation + Recurring + Expansion. Care não cria dependência artificial. Cliente dono das contas. Features fora do Care são expansão, não “brinde”.

**Reason:** Ética e escala.

**Consequences:** Escopo de Care precisa ser explícito. Preço Care: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-011 — Modular Architecture

**Context:** Cada site do zero não escala. “Só mudar a cor” não é produto.

**Decision:** Evoluir para Vernity Starter: reutilizar estrutura, SEO, analytics, dashboard, scheduling, QA, a11y, security, docs. Personalizar marca, conteúdo, nicho, identidade, serviços, estratégia e features necessárias.

**Reason:** Operational scalability e qualidade.

**Consequences:** Refactors grandes só com pedido + ADR. **Não modularizar o repo nesta etapa.**

**Status:** ACCEPTED

---

## ADR-012 — Quality Gate obrigatório

**Context:** Ship por “compilou” gera retrabalho e risco.

**Decision:** Pipeline BUILD → … → QUALITY GATE → PRODUCTION. Falha crítica bloqueia. DoD do Standard §27.

**Reason:** Qualidade como requisito.

**Consequences:** Releases mais lentos e mais previsíveis. Browsers-alvo: [TO BE DEFINED].

**Status:** ACCEPTED

---

## ADR-013 — No Single Point of Vanessa

**Context:** Conhecimento só na fundadora impede escala e férias.

**Decision:** Documentar arquitetura, integrações, serviços, config, eventos, deploy, recuperação e decisões. Proibido secret em doc.

**Reason:** Continuidade da empresa.

**Consequences:** Tempo de documentação entra no Done. Suporte humano não é o primeiro nível.

**Status:** ACCEPTED

---

## ADR-014 — Vernity Presence piso comercial provisório R$ 4.500

**Context:** Precisa de âncora comercial sem fingir unit economics fechado.

**Decision:** Implantação Presence **a partir de R$ 4.500**, provisório, sujeito a validação de escopo, margem e unit economics. **Não hardcoded** no produto/site sem aprovação.

**Reason:** Scope & profitability; evitar preço público prematuro.

**Consequences:** Propostas usam o piso com ressalva. Escopo incluso: [TO BE DEFINED].

**Status:** ACCEPTED

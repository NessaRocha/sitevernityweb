# Product Spec Template

Modelo reutilizável para qualquer produto Vernity. **Seções não aplicáveis: marcar `N/A` com o motivo em uma linha.** Não apagar a seção.

Marcadores permitidos: `[TO BE DEFINED]` · `[TO BE MEASURED]` · `[RESEARCH REQUIRED]` · `[TO BE ANALYZED]`. Não inventar dado.

Fonte de verdade: [`../../../VERNITY-STANDARD.md`](../../../VERNITY-STANDARD.md) → `.cursor/rules/` → `docs/sdd/` → código.

---

## 1. Product Identity

Nome comercial · `id` estável · tipo (entry / solution / recurring) · versão · status (DRAFT / ARCHITECTURE APPROVED / COMMERCIALLY APPROVED / ACTIVE / RETIRED) · responsável.

## 2. Problem

Qual problema real do negócio isto resolve. Sem jargão.

## 3. Ideal Customer

Para quem serve.

Em seguida, **"Quando não é este produto"**: cada situação incompatível com o direcionamento correspondente. Exclusão é critério de qualificação, **não** rejeição do lead — havendo produto adequado, nomeá-lo; não havendo, registrar **avaliação necessária**, sem forçar direcionamento. Redirecionar não afrouxa escopo nem critérios de qualificação (ver [`PRODUCT-CATALOG.md`](PRODUCT-CATALOG.md)).

## 4. Outcome

Resultado esperado, em linguagem de negócio. Sem promessa não comprovável (posição no Google, receita, conformidade jurídica).

## 5. Scope

O que está incluído, item a item.

## 6. Out of Scope

O que **não** está incluído. Seção obrigatória: é ela que evita scope creep e retrabalho não pago.

## 7. Inputs

O que a Vernity precisa receber do cliente para começar (acessos, conteúdo, decisões, aprovações).

## 8. Dependencies

Dependências de outros produtos, de terceiros e de decisões pendentes.

## 9. Architecture

Desenho técnico proporcional ao produto. Direct API First (ADR-003). Sem intermediário sem justificativa.

## 10. Client Ownership

Quais contas, dados e infraestrutura ficam no nome do cliente. Quais acessos a Vernity recebe e como são revogados (ADR-002).

## 11. External Costs

Classificar: `NONE EXPECTED` · `OPTIONAL` · `CLIENT-PAID` · `USAGE-BASED` · `TO BE DEFINED`.

Quem paga, quem é dono, o que acontece ao ultrapassar limite, existe lock-in, existe alternativa (ADR-004).

## 12. Security

Superfície de risco, validação, secrets, permissões mínimas, dependências.

## 13. Privacy / LGPD

Dados pessoais tratados, finalidade, retenção, compartilhamento, consentimento quando necessário.

## 14. Accessibility

Requisitos aplicáveis. Não declarar conformidade WCAG sem evidência e sem nível-alvo definido.

## 15. SEO

Aplicável quando há superfície pública. Sem keyword stuffing, sem promessa de ranking.

## 16. Performance

Requisitos e limites. Medição real exigida antes de afirmar resultado.

## 17. Measurement

Objetivo de negócio · conversão principal · conversões secundárias · eventos · KPIs · baseline · métricas pós-implementação · nível de atribuição (1 digital / 2 lead / 3 receita).

## 18. Analytics

Onde os dados são coletados, em qual conta (do cliente), e como chegam ao dashboard.

## 19. QA

O que é verificado antes da entrega. Quality Gate do Standard §24.

## 20. Acceptance Criteria

Critérios objetivos de aceite. Sem isto o produto não pode ser marcado como entregue.

## 21. Documentation

O que fica documentado e onde. Nunca secrets em documentação.

## 22. Training

O que o cliente aprende a fazer sozinho e em qual formato.

## 23. Handoff

Como a entrega é transferida: acessos, propriedade, materiais, checklist final.

## 24. Support

O que está coberto após a entrega e por quanto tempo.

## 25. Maintenance

O que precisa de manutenção contínua e sob qual produto recorrente isso cai.

## 26. Scalability

O que se reutiliza em outros clientes (caminho do Vernity Starter) e o que é sempre específico.

## 27. Profitability

Tempo de implantação, custo, margem, replicabilidade, risco. Passa ou não no Product Profitability Gate.

## 28. Risks

Riscos técnicos, comerciais, operacionais e de expectativa.

## 29. Expansion Opportunities

Próximos passos naturais **quando o cliente precisar** — não upsell automático.

## 30. Open Decisions

Decisões humanas pendentes, explicitamente listadas.

## 31. Change History

| Versão | Data | Mudança |
| --- | --- | --- |
| 1.0.0 | aaaa-mm-dd | Criação |

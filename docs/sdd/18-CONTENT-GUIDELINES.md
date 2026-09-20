# 18 — Content Guidelines

**Standard:** pilares 01, 06, 11, 22.

## Destino

- Marca **empresa**, não diário pessoal.
- pt-BR para o mercado atual, salvo peça internacional aprovada.
- Dashboard e Care: linguagem de negócio.
- SEO: intenção e clareza; sem stuffing.
- Sem prometer atribuição Level 3, mensagens WhatsApp grátis, ou conformidade legal sem evidência.
- Preço Presence (R$ 4.500) **não** vai ao site sem aprovação.

## Tratado na Etapa 03

- Dados mortos da landing ADA em inglês (`homepage/data.ts`: `hero`, `features`, `cta`) removidos — não eram renderizados e carregavam estatística sem fonte e marca `**`.
- Certificações e métricas inventadas retiradas do Schema.org.
- `lang="pt-BR"`; autor institucional.

## Information Architecture (Etapa 04A)

Especificação de copy, Home, sitemap e tom comercial: [`24-INFORMATION-ARCHITECTURE.md`](24-INFORMATION-ARCHITECTURE.md). Comunicação: Encontrar / Converter / Automatizar / Medir / Evoluir. Visitante fala necessidade, não SKU.

**Ainda no código (rotas antigas / legado):** `Banner`, `Profile`, `Services`, `Projects`, `Connect` não são usados na Home. `/templates/a11yalt/` fora da navegação.

**Decisão humana:** LinkedIn e GitHub **pessoais** no rodapé; e-mail pessoal; cases Domma Electra e Cristian Hendler (autorização + fatos). Hero: três propostas na §E da IA.

Preços: **não publicar no site** nesta fase (ADR-014). Sem claims de ROI.

## Revisão de copy (Etapa 30)

Público: benefício primeiro; jargão só depois (SEO, n8n, API). Sem ROI/tráfego no texto visível. Jornadas em linguagem de uso (Contato, Acompanhar — não Converter/Medir no título). Hero: H1 de marca; apoio único e CTA secundário concretos (pedido 2026-09-18).

## Conteúdo futuro (Etapa 23)

Fila e regra de publicação: [`25-CONTENT-BACKLOG.md`](25-CONTENT-BACKLOG.md) (ADR-026, ADR-027). Biblioteca em `/conteudo/` com 12 artigos; deploy só após aprovação.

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

## Pendente (Information Architecture / conteúdo)

Copy em primeira pessoa ("Sobre Mim", "Meu Portfólio", "Transformo ideias"), `src/data/sections.ts` duplicado e não usado, títulos duplicados na área de contato.

**Decisão humana:** LinkedIn e GitHub **pessoais** no rodapé como links institucionais; e-mail pessoal como contato comercial; cases Domma Electra e Cristian Hendler dependem de conteúdo verdadeiro e autorização, com URLs reais no lugar de `"#"`. Nada disso foi alterado.

Preços: **não publicar no site** nesta fase (ADR-014).

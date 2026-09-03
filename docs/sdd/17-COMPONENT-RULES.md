# 17 — Component Rules

**Standard:** pilares 11, 13, 32.

## Regras futuras (quando houver implementação)

- Escopo mínimo; sem refatoração não pedida.
- Preferir composição reutilizável (Starter).
- Todo componente interativo: estados loading / erro / sucesso quando fizer sentido.
- Acessível por padrão (nome, teclado, foco).
- Não vazar secrets. Sem tokens no client.
- Terceiros (iframe, pixel, chat): justificar performance, privacidade e custo.
- Dados de negócio e copy em `src/data` / views — não espalhar strings mágicas sem critério. [TO BE ANALYZED] duplicação atual entre `sections.ts` e `homepage/data.ts`.

## Inventário

Lista canônica de componentes e props: [TO BE ANALYZED]. Não alterar componentes agora.

## Relação com regras antigas

`.cursor/rules/creating_section.mdc` e `variables.mdc` continuam no repo. Em conflito com este SDD, prevalece Standard → `vernity-*.mdc` → SDD → código, com ADR se for mudar código.

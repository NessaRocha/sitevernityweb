# Custos de terceiros (operação interna)

**Público:** equipe Vernity. **Não** substitui orçamento. Preços de plataformas **mudam** — conferir na venda ([RESEARCH REQUIRED] na data).

**Princípio:** valor da Vernity ≠ conta de domínio, hospedagem, Meta, API, e-mail, servidor.

A Vernity **não subsidia em silêncio** consumo do cliente.

## Quem paga e quem é dono

Sempre que a plataforma permitir:

| Item | Dono da conta | Quem paga o recorrente |
| --- | --- | --- |
| Domínio | cliente | cliente |
| Hospedagem / VPS | cliente | cliente |
| Google (Workspace, Cloud, Calendar, Search Console) | cliente | cliente |
| Meta / WhatsApp Business | cliente | cliente (conversa, API, número) |
| E-mail profissional | cliente | cliente |
| Analytics / tags (quando existirem) | cliente | cliente |
| APIs e mensageria | cliente | cliente (volume) |

A Vernity cobra implantação, configuração e, se contratado, Care. Exceção só com ADR e texto claro na proposta.

## Como classificar na spec do produto

| Classificação | Significado |
| --- | --- |
| `NONE EXPECTED` | Sem custo externo esperado naquele escopo |
| `OPTIONAL` | Só se o cliente pedir extra |
| `CLIENT-PAID` | Existe e o cliente paga na conta dele |
| `USAGE-BASED` | Sobe com volume |
| `TO BE DEFINED` | Ainda não dá para fechar |

Detalhe por SKU: cada Product Spec, seção External Costs.

## O que explicar **antes** de contratar

1. O que a Vernity cobra (implantação / recorrência Care).
2. O que o cliente vai pagar a terceiros.
3. Se a solução precisa ficar ligada o tempo todo (servidor, n8n, fila).
4. O que acontece se o volume crescer (overage, cobrança automática).
5. Se dá para sair da ferramenta sem perder o negócio (lock-in).

## Site da própria Vernity (este repositório)

Hospedagem atual: Vercel (ADR-016), conta do projeto. Não misturar billing de clientes neste projeto.

WhatsApp e Google Calendar da Vernity no site institucional são **da Vernity**, não do cliente final.

## Proibido

- Dizer que WhatsApp ou API “não tem custo”
- Esconder VPS / Cloudflare / Meta na conversa comercial
- Colocar cartão da Vernity na conta do cliente “só para acelerar” sem registro
- Inventar valor de tabela de terceiro neste repositório

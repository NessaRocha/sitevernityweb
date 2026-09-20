# Antes de vender — 13 pontos

**Obrigatório** para qualquer solução nova (cliente novo ou expansão). Sem estes pontos preenchidos, **não fecha** proposta.

Não substitui contrato. Não vai para o site. Sem senha, token ou cartão neste arquivo.

Copiar o bloco **Ficha** para o repositório/pasta **daquele** cliente (não misturar clientes). Fonte: matriz [`MATRIZ-SERVICOS.md`](MATRIZ-SERVICOS.md) + Product Spec do SKU.

## Regra

Se um item for “não se aplica”, escrever **por quê**. Em branco não vale.

Preço da Vernity é decisão comercial daquela venda — registrar na proposta, não como constante técnica.

---

## Os 13 pontos

1. **Problema** — Uma frase do cliente, em linguagem dele. Não o nome do SKU.
2. **Entrega** — O que entra no ar / no relatório, em itens. SKU do catálogo (`id`) e o que **não** entra.
3. **Proprietário das contas** — Domínio, hosting, Google, Meta, e-mail, analytics: nome de quem. Preferência: **cliente**. Exceção só escrita.
4. **Serviços externos** — Lista do que a solução usa (Google, Meta, VPS, API, e-mail…).
5. **Quem paga cada serviço** — Vernity vs. cliente vs. não há. Sem “a gente vê depois”.
6. **Custos recorrentes** — O que cobra todo mês/ano, mesmo baixo. Inclui Meta/WhatsApp se houver mensagem.
7. **Infraestrutura permanente** — Precisa ficar ligada 24h? Servidor, fila, n8n? Se sim: onde, de quem é a conta, o que acontece se desligar.
8. **Manutenção** — Care / Flow Care / Growth recorrente / nada / outro. Limite do que é correção vs. expansão. SLA: só se já estiver definido por escrito; senão [TO BE DEFINED] nesta ficha, sem inventar.
9. **Dados pessoais** — Quais campos, para quê, onde ficam. Saúde/clínica: atenção extra. Não inventar base legal.
10. **Terceiros com acesso** — Google, Meta, hospedagem, Vernity (nível de acesso). Isolar este cliente dos outros.
11. **Documentação** — O que será entregue (guia, fluxos, eventos usados). Secrets **fora** do doc.
12. **Treinamento** — Quem aprende o quê, em linguagem de uso. Academy genérica vs. guia deste projeto.
13. **Pós-entrega** — Canal para dúvida; o que a Vernity ainda faz; o que o cliente opera sozinho; como encerrar sem perder as contas.

---

## Ficha (copiar)

```text
Cliente / apelido interno:
Data:
SKU (id do catálogo): diagnostic | seo-start | landing | agenda | agenda-plus | automate | presence | growth | flow | custom | care | growth-recurring | flow-care | other
Página pública de apoio (se houver):

1. Problema:
2. Entrega (incluso / não incluso):
3. Dono das contas (domínio, hosting, Google, Meta, e-mail, analytics):
4. Serviços externos:
5. Quem paga cada um:
6. Custos recorrentes (o que, quem, o que muda com volume):
7. Infra permanente (sim/não; conta; se desligar o que para):
8. Manutenção (produto + limite; expansão é proposta nova):
9. Dados pessoais (campos, finalidade, onde, retenção se souber):
10. Terceiros e acessos da Vernity (mínimo, revogável):
11. Documentação a entregar:
12. Treinamento:
13. Pós-entrega e saída:

Confirmado com o cliente (data):
Pronto para proposta: sim / não
```

## Bloqueios (não vender assim)

- SKU Custom sem escopo escrito
- Automação de processo que ainda muda toda semana
- WhatsApp “incluso sem custo”
- Ranking, clientes ou ROI sem evidência
- Tracking ligado “só para testar”
- Conta do cliente no cartão da Vernity sem registro
- Care para pagar dívida técnica herdada sem escopo próprio

## Depois que existir pasta do cliente

Atualizar a ficha se o escopo mudar. Mudança de terceiro, dado pessoal ou quem paga = nova conversa, não “ajuste silencioso”.

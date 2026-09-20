# Serviços (operação interna)

**Público:** equipe Vernity. **Não** publicar no site. **Não** substitui proposta, contrato nem o catálogo.

**Fonte de produtos:** [`../sdd/products/PRODUCT-CATALOG.md`](../sdd/products/PRODUCT-CATALOG.md) (ADR-020).  
**Matriz (o que inclui / não inclui / quem paga):** [`MATRIZ-SERVICOS.md`](MATRIZ-SERVICOS.md).  
**Antes de vender:** [`NOVO-PROJETO.md`](NOVO-PROJETO.md) (13 pontos).

## Como falar com o cliente

Primeiro o problema e o benefício. Nome de produto e nome técnico depois, se precisarem.

No site institucional a oferta aparece por **intenção** (`/sites/`, `/presenca-no-google/`, `/automacao/`, `/integracoes/`, `/mensuracao/`), não como os 13 SKUs do catálogo.

## Mapa rápido: problema → caminho

| O cliente descreve | Caminho interno (catálogo) | Página pública de apoio |
| --- | --- | --- |
| Não sei o que preciso | Diagnóstico Digital | `/contato/`, `/agendar/` |
| Preciso de uma página que gere contato | Landing | `/sites/` |
| Preciso de presença completa | Presence | `/sites/`, `/presenca-no-google/` |
| Site existe, busca está bagunçada | SEO Start | `/presenca-no-google/` |
| Quero marcar horário | Agenda | `/agendar/` (exemplo da própria Vernity) |
| Confirmação e lembrete | Agenda+ | `/automacao/` |
| Uma rotina repetida | Automate | `/automacao/` |
| Várias ferramentas desconectadas | Flow | `/integracoes/` |
| Quero acompanhar o que acontece | Growth / Care, conforme base | `/mensuracao/` |
| Fora do padronizado | Custom | conversa, não página de SKU |
| Manter o que já existe | Care / Flow Care / Growth recorrente | não vender como “site novo” |

Exclusão de um produto **redireciona**; não é “não atendemos”.

## O que a Vernity entrega em qualquer serviço

Projetar, configurar, integrar, testar, documentar e orientar. Contas e cobrança de terceiros: preferência no nome do cliente.

## O que nunca é o produto

- Horas soltas de desenvolvimento como oferta principal
- “n8n”, “API”, “VPS” como o que se vende
- Primeiro lugar no Google, clientes garantidos, ROI sem evidência Level 3
- Mensagem WhatsApp “grátis” (billing Meta do cliente)

## Preço

Decisão comercial variável. Piso interno de Presence e demais valores: só no SDD (`02-BUSINESS-MODEL.md`, ADR-014). **Não** colocar preço no site nem neste arquivo como constante de produto.

## Qualidade

Quality Gate e Definition of Done: [`../sdd/19-DELIVERY-CARE.md`](../sdd/19-DELIVERY-CARE.md). Código compilando não encerra a entrega.

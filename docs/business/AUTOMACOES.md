# Automações (operação interna)

**Público:** equipe Vernity. n8n e equivalentes são **meio**, não produto. Direct API First (`13-AUTOMATION-INTEGRATIONS.md`).

## O que vendemos

Rotina que deixa de ser copiada à mão: confirmação, lembrete, cancelamento, agenda atualizada, aviso interno — **no tamanho do negócio**.

Não afirmar que qualquer processo pode ser automatizado. Processo instável ou sem API: avaliar (pode ser Flow, Custom, ou “ainda não”).

## Exemplo (não pacote)

Cliente agenda → recebe confirmação → recebe lembrete → confirma ou cancela → agenda atualiza.

## Tecnologia (depois do benefício)

Pode aparecer na documentação técnica do projeto: n8n, VPS, Cloudflare, APIs oficiais, Meta/WhatsApp, Google Calendar. A escolha pode mudar. Não vender “n8n”.

n8n **não** entra no repositório do site institucional e **não** vai no frontend (ADR-022 / regra de isolamento).

## Infra que precisa ficar ligada

Se a rotina depende de servidor ou fila, isso é custo **recorrente do cliente**, apresentado **antes** de fechar. Sempre que possível: conta e cartão do cliente.

WhatsApp: mensagem tem custo Meta; nunca prometer grátis.

## Isolamento

Uma automação, um conjunto de credenciais, um cliente. Falha A não vaza para B. Observar erros e ter como religar (documentado no Client Guide daquele projeto).

## Site Vernity Web

Agenda pública: Google Calendar Appointment Scheduling da **Vernity**. Abrir o link ≠ horário marcado. WhatsApp do site abre conversa; não dispara automação de cliente neste repo.

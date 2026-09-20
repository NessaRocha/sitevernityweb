# Propriedade e acessos (operação interna)

**Público:** equipe Vernity. **Não** é contrato. ADR-002, ADR-010.

## Frase que precisa ser verdade

O projeto é do cliente. A Vernity desenvolve, configura, integra, testa, documenta e orienta.

## O que fica no nome do cliente (sempre que a plataforma permitir)

- Domínio e DNS
- Hospedagem / VPS
- Google (incluindo Calendar e Search Console)
- Meta Business e WhatsApp
- E-mail profissional
- Analytics, GTM, pixels (quando existirem)
- Dados do negócio e backups que a plataforma oferecer

## O que a Vernity pode ter

Acessos **mínimos** para o trabalho, **revogáveis**, nas contas do cliente. Sem poço único de senhas de vários clientes. Sem misturar cliente A com cliente B.

Não criar contas “no nome da Vernity” para o cliente operar o dia a dia, salvo impossibilidade técnica documentada na proposta.

## Entrega de acessos

Na entrega: lista do que foi criado ou configurado, onde entra, o que o cliente precisa guardar. Linguagem de uso (entrar, agenda, mensagens) — não exigir que o cliente saiba OAuth.

Secrets **nunca** neste repositório, em Markdown, no chat público nem no frontend.

## Se o Care acabar

O site, as contas e os dados continuam com o cliente. Encerrar recorrência não é desligar a operação dele nem reter senha como pressão (ADR-010).

## Este site (vernityweb.com.br)

Contas do **projeto Vernity Web** (Vercel, domínio, Calendar da agenda pública, WhatsApp comercial da marca). Isoladas das contas de clientes.

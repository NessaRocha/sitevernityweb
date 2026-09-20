# Privacidade — requisitos internos

**Não é parecer jurídico. Não substitui DPO, contrato de tratamento nem a página `/privacidade/`.**

Página pública: o que o visitante lê hoje. Este arquivo: o que a operação precisa cumprir e o que **ainda falta** nomear.

## Site institucional (estado atual)

| Fluxo | O que acontece | O que não acontece |
| --- | --- | --- |
| `/contato/` | Texto vai para WhatsApp (`wa.me`); honeypot; aceite obrigatório | POST para servidor da Vernity; banco; e-mail automático |
| `/agendar/` | Pessoa preenche no Google | A Vernity não opera a disponibilidade no frontend |
| Home `needInterest` | Fica na sessão do navegador | Não é ficha no servidor |
| GA4 / Pixel / GTM | IDs podem existir no config | **Não ligados** no site público |
| Banner de cookies | — | **Não** (ADR-025): não há cookie de anúncio/medição da Vernity |

Mapa completo: [`../sdd/09-SECURITY-PRIVACY.md`](../sdd/09-SECURITY-PRIVACY.md).

## Regras para qualquer projeto (cliente ou Vernity)

- Só o dado necessário para a finalidade combinada
- Não inventar base legal, CNPJ, encarregado ou prazo de arquivo em sistema que não existe
- Contas e dados do **cliente** no projeto de cliente
- Não ligar tracking “para testar”
- Saúde / clínicas: dado sensível — [TO BE DEFINED] por projeto, não genérico aqui
- Secrets fora do Git e deste Markdown

## Antes de ligar medição

Reescrever `/privacidade/` (e a deste cliente), decidir consentimento, registrar finalidade. Sem isso, não publica.

## Direitos do titular (site Vernity)

Pedido de acesso, correção ou exclusão do que chegou pelo WhatsApp/e-mail: canal `contato@vernityweb.com.br` ou WhatsApp publicado. Não há ficha no servidor do site.

## Pendências (não preencher com chute)

- Base legal nomeada  
- CNPJ / razão social  
- Encarregado / DPO  
- Retenção em sistema próprio de leads (pipeline ainda não implementado)  
- Validação jurídica da política pública  

Quando o pipeline de lead existir, atualizar este arquivo **e** a página pública **antes** de guardar dado no servidor.

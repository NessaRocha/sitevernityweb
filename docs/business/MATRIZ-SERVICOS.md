# Matriz dos serviços (fonte interna)

**Público:** equipe Vernity. **Não** publicar esta matriz no site. **Não** substitui Product Spec, proposta nem contrato.

**Specs:** [`../sdd/products/`](../sdd/products/). Preço: variável (ADR-014 / ADR-020) — **não** está nesta matriz. SLA e limite de “pequena correção” do Care: [TO BE DEFINED].

Ler também: [`SERVICOS.md`](SERVICOS.md), [`CUSTOS-TERCEIROS.md`](CUSTOS-TERCEIROS.md), [`PROPRIEDADE-E-ACESSOS.md`](PROPRIEDADE-E-ACESSOS.md).

## Legenda (vale para todos, salvo exceção na linha)

| Campo | Padrão |
| --- | --- |
| Cliente fornece | Acesso mínimo, conteúdo/decisões do negócio, contas no nome dele |
| Responsabilidade do cliente | Pagar terceiros, aprovar textos e regras, operar o dia a dia, não revogar acesso no meio do trabalho combinado |
| Responsabilidade da Vernity | Escopo escrito, Quality Gate quando houver entrega no ar, documentar, treinar, não reter contas, não prometer ranking/ROI sem evidência |
| Manutenção | Fora do escopo de implantação, salvo Care / Flow Care / Growth recorrente contratado |
| Treinamento | Linguagem de uso; Academy + Client Guide quando o produto tiver operação contínua |

---

## Diagnóstico Digital

| Campo | Conteúdo |
| --- | --- |
| Problema | Sabe que o digital não rende; não sabe por onde começar |
| Vernity entrega | Análise (no que existir), prioridades, plano recomendado, apresentação do relatório |
| Cliente fornece | Acesso de **leitura** ao que já tem (site, Search Console/analytics se houver) |
| Serviços externos | Em geral nenhum novo (`NONE EXPECTED`) |
| Custos recorrentes | Nenhum esperado nesta venda |
| Não incluso | Implementar, corrigir bug, criar conteúdo, configurar contas, parecer jurídico, garantia de resultado |
| Entrega | Relatório + leitura conjunta. Formato/prazo [TO BE DEFINED] |
| Treinamento | Explicar o relatório para ele decidir sozinho |
| Manutenção | Não. Dúvidas sobre o relatório por prazo combinado; sem reanálise infinita |
| Cliente | Não tratar o diagnóstico como “já está fazendo o site” |
| Vernity | Não virar consultoria gratuita; não executar recomendações neste SKU |

## SEO Start

| Campo | Conteúdo |
| --- | --- |
| Problema | Site no ar, mas fundação de busca frágil |
| Vernity entrega | Auditoria e correção técnica (indexação, titles, canonical, sitemap, schema aplicável, Search Console, etc. conforme escopo) |
| Cliente fornece | Código/CMS, Search Console no nome dele, quais páginas importam |
| Serviços externos | Search Console / analytics do cliente |
| Custos recorrentes | Hospedagem/domínio já existentes (`CLIENT-PAID` se ainda não tiver) |
| Não incluso | Conteúdo contínuo, link building, redesign, copy inteira, mídia paga, posição garantida, SEO recorrente (isso é Growth) |
| Entrega | Correções no código do cliente + o que medir a partir daí |
| Treinamento | Como olhar Search Console no essencial |
| Manutenção | Não (Growth ou Care, se quiser continuidade) |
| Cliente | Dono do domínio, hosting e Search Console |
| Vernity | Não garantir primeiro lugar |

## Landing

| Campo | Conteúdo |
| --- | --- |
| Problema | Tem oferta/tráfego e nenhum destino claro para converter |
| Vernity entrega | Uma página com **uma** conversão definida antes de construir; CTA; form e/ou WhatsApp; SEO técnico essencial; eventos aplicáveis |
| Cliente fornece | Oferta definida, marca, domínio/subdomínio, destino do lead |
| Serviços externos | Domínio, hospedagem; WhatsApp API se usar (`USAGE-BASED`); persistência de lead [TO BE DEFINED] |
| Custos recorrentes | Hospedagem; Meta se mensagem oficial |
| Não incluso | Site institucional, blog, fotos/vídeos, gestão de anúncio, várias landings no mesmo preço, A/B contínuo |
| Entrega | Quality Gate → publicação → conferir eventos |
| Treinamento | Onde chega o lead e como mudar texto simples |
| Manutenção | Não (Care se o ativo importar) |
| Cliente | Conteúdo verdadeiro; UTMs se houver campanha |
| Vernity | Uma conversão principal; Level 2 no máximo sem dado de venda |

## Agenda

| Campo | Conteúdo |
| --- | --- |
| Problema | Horário no WhatsApp/papel; conflito e zero visão do digital |
| Vernity entrega | Fluxo de marcar no site → Google Calendar **do cliente**; testes; docs |
| Cliente fornece | Conta Google, regras reais de horário, serviços e durações |
| Serviços externos | Google (conta do cliente). Ferramenta de booking: [TO BE DEFINED] na venda |
| Custos recorrentes | Google Workspace se o cliente já pagar / vier a pagar |
| Não incluso | Confirmação/lembrete (Agenda+), prontuário, pagamento, CRM, operar a agenda no dia a dia |
| Entrega | Configurado, testado, cliente marca um horário de prova |
| Treinamento | Como abrir a agenda e alterar disponibilidade |
| Manutenção | Não (Flow Care se a ponta crítica for mensagem) |
| Cliente | Dono do Calendar; informar regras verdadeiras |
| Vernity | Não gerenciar disponibilidade no frontend do site Vernity como se fosse a agenda do cliente |

## Agenda+

| Campo | Conteúdo |
| --- | --- |
| Problema | Agenda existe; falta e retrabalho de “você vem?” |
| Vernity entrega | Confirmação, lembrete, remarcar/cancelar conforme escopo; WhatsApp/Meta se aplicável; eventos honestos |
| Cliente fornece | Agenda base ok; Meta/WhatsApp **dele**; textos das mensagens; prazos (quando lembra) |
| Serviços externos | Meta/WhatsApp (`CLIENT-PAID` + `USAGE-BASED`); Calendar |
| Custos recorrentes | Conversas Meta; eventual servidor se a rotina precisar ficar ligada |
| Não incluso | Atendimento humano, campanha, cobrança, chatbot de conversa livre, “mensagem grátis” |
| Entrega | Fluxo de exemplo testado ponta a ponta |
| Treinamento | O que a mensagem faz e o que ainda é humano |
| Manutenção | Flow Care se for crítico |
| Cliente | Paga Meta; aprova texto; não desliga a conta no meio |
| Vernity | Nunca prometer mensagem sem custo |

## Automate

| Campo | Conteúdo |
| --- | --- |
| Problema | **Uma** tarefa repetida todo dia, com erro ou dependência de uma pessoa |
| Vernity entrega | Uma automação com trigger, inputs, processo, outputs, falha, medição e dono |
| Cliente fornece | Processo estável mapeado; acessos às ferramentas |
| Serviços externos | APIs, n8n/VPS se necessário — conta do cliente |
| Custos recorrentes | Servidor/API/Meta conforme o desenho, **antes** de fechar |
| Não incluso | “Automatizar tudo”; processo que muda toda semana; sistema fechado sem API; manutenção contínua (Flow Care) |
| Entrega | Fluxo no ar + como saber que quebrou + como religar |
| Treinamento | O que observar no dia a dia, sem exigir JSON |
| Manutenção | Flow Care se for crítico |
| Cliente | Estabilizar o processo antes; dono das credenciais |
| Vernity | Isolar este cliente; documentar para outro fornecedor assumir |

## Presence

| Campo | Conteúdo |
| --- | --- |
| Problema | Presença inteira fraca ou inexistente, peças soltas |
| Vernity entrega | Presença como sistema (IA, site, SEO, a11y, performance, segurança, conversão, mensuração, docs, treino) no escopo escrito |
| Cliente fornece | Domínio, hosting, marca, decisões, Google no nome dele, conteúdo |
| Serviços externos | Domínio, hospedagem; leads [TO BE DEFINED] |
| Custos recorrentes | Domínio e hosting (`CLIENT-PAID`) |
| Não incluso | Conteúdo contínuo, redes, mídia, Agenda/Automate/Flow, Custom, Care/Growth depois da entrega |
| Entrega | Quality Gate → produção → handoff |
| Treinamento | Operar o essencial do site |
| Manutenção | Só se contratar Care |
| Cliente | Dono de código, dados e contas mesmo se sair |
| Vernity | Piso interno de preço **não** vai para o site (ADR-014) |

## Growth (ciclo pontual)

| Campo | Conteúdo |
| --- | --- |
| Problema | Site no ar, parado, decisão no achismo |
| Vernity entrega | Ciclo com hipótese, ação, métrica, leitura |
| Cliente fornece | Analytics/Search Console com volume mínimo; aprovação das mudanças |
| Serviços externos | Contas Google do cliente |
| Custos recorrentes | Nenhum obrigatório neste SKU pontual |
| Não incluso | Mídia paga, social diário, redesign (Presence), sistemas novos, garantia de tráfego |
| Entrega | Relato do ciclo em linguagem de negócio |
| Treinamento | Como ler o que mudou |
| Manutenção | Não (Growth recorrente se quiser continuidade) |
| Cliente | Sem dado suficiente não é Growth — é fundação |
| Vernity | Sem Level 3, sem discurso de receita |

## Flow

| Campo | Conteúdo |
| --- | --- |
| Problema | Várias ferramentas; dado digitado de novo em cada uma |
| Vernity entrega | Integrações/módulos no escopo; cada fluxo com a ficha do Automate |
| Cliente fornece | Ferramentas com API; dono das contas; processo que atravessa sistemas |
| Serviços externos | APIs oficiais; intermediário só com justificativa |
| Custos recorrentes | APIs, VPS, Meta — cliente |
| Não incluso | Reescrever o sistema do cliente; licenças; operação diária; Flow Care; sistema sem API |
| Entrega | Fluxos documentados e observáveis |
| Treinamento | O que está ligado a quê, em linguagem de uso |
| Manutenção | Flow Care |
| Cliente | Licenças e billing |
| Vernity | Direct API First; isolamento por cliente |

## Custom

| Campo | Conteúdo |
| --- | --- |
| Problema | Não cabe no padronizado (sistema, portal, dashboard específico) |
| Vernity entrega | O que o escopo **escrito e aprovado** disser |
| Cliente fornece | Tempo para definir; orçamento compatível; regras de negócio |
| Serviços externos | Quase sempre (`TO BE DEFINED` na proposta: quem paga, lock-in) |
| Custos recorrentes | Infra, banco, APIs, IA — listar **antes** |
| Não incluso | Começar sem escopo; usar Custom quando Landing/Presence/Automate/Flow servem |
| Entrega | A do escopo + Quality Gate + docs + treino |
| Treinamento | Específico da aplicação |
| Manutenção | Combinar (costuma ser Care/Flow Care ou contrato próprio) |
| Cliente | Participar da definição; dono do resultado |
| Vernity | Mesmo padrão de qualidade dos SKUs; não improvisar venda |

## Care

| Campo | Conteúdo |
| --- | --- |
| Problema | Depois do ar, o ativo apodrece em silêncio |
| Vernity entrega | Monitorar e manter **o combinado**; pequenas correções até o limite escrito |
| Cliente fornece | Acesso de manutenção; canal; ativo já sustentável (Care não paga dívida herdada) |
| Serviços externos | Hosting/domínio do cliente; ferramenta de monitor [OPTIONAL] |
| Custos recorrentes | Care (Vernity, preço [TO BE DEFINED]) + hosting do cliente |
| Não incluso | Página nova, redesign, integração nova, SEO/CRO (Growth), automações críticas (Flow Care) |
| Entrega | Recorrência com registro do que foi visto/feito |
| Treinamento | Como avisar incidente |
| Manutenção | Este **é** o produto |
| Cliente | Pode sair; contas continuam dele (ADR-010) |
| Vernity | Fora do limite = expansão, proposta nova |

## Growth recorrente

| Campo | Conteúdo |
| --- | --- |
| Problema | Só “estar no ar” não faz o digital render mais |
| Vernity entrega | Care **mais** ciclos contínuos (SEO, conteúdo, CRO, leitura de canal) conforme escopo |
| Cliente fornece | Base saudável + dado + aprovação |
| Serviços externos | Google do cliente |
| Custos recorrentes | Este contrato + hosting |
| Não incluso | O mesmo que Growth pontual + o que for expansão de produto |
| Entrega | Ciclos com hipótese e leitura |
| Treinamento | Relatório em linguagem de negócio |
| Manutenção | Inclui Care |
| Cliente | Sem fundação, não contratar este SKU |
| Vernity | Recorrência ≠ lock-in |

## Flow Care

| Campo | Conteúdo |
| --- | --- |
| Problema | Automação crítica quebra e ninguém vê |
| Vernity entrega | Olho nos fluxos combinados; falha; logs; correção operacional até o limite |
| Cliente fornece | Fluxos já com tratamento de falha; acessos; Meta/Google no nome dele |
| Serviços externos | APIs e mensageria (`CLIENT-PAID` / `USAGE-BASED`) |
| Custos recorrentes | Este contrato + Meta/API/VPS do cliente |
| Não incluso | Fluxo novo, mudar processo, reescrever por troca de ferramenta, atender WhatsApp humano, pagar a API |
| Entrega | Canal de incidente + o que foi restabelecido |
| Treinamento | Como perceber que parou (o essencial) |
| Manutenção | Este **é** o produto |
| Cliente | Paga consumo; avisa mudança de processo |
| Vernity | Não monitorar o que nunca foi feito direito — isso é Automate/Flow primeiro |

---

## Como usar na venda

1. Qual problema (uma frase do cliente).  
2. Uma linha desta matriz.  
3. Spec completa se for fechar.  
4. Custos de terceiro **na proposta**, com data da pesquisa.  
5. Se não couber: redirecionar, não forçar SKU.

A Etapa 29 está em [`NOVO-PROJETO.md`](NOVO-PROJETO.md): os treze pontos preenchidos **antes** da proposta.

export const homepageContent = {
  hero: {
    h1: "Tecnologia que trabalha pelo seu negócio.",
    supporting:
      "Criamos presença digital, automações e soluções conectadas para o seu negócio ser encontrado, gerar oportunidades e reduzir trabalho manual — com as contas no seu nome.",
    primaryCta: { href: "#diagnostico", label: "Solicitar diagnóstico", placement: "hero" },
    secondaryCta: { href: "#solucoes", label: "Conhecer soluções", placement: "hero" },
  },
  problems: {
    eyebrow: "O que costuma travar",
    title: "O digital existe. O resultado, nem sempre.",
    intro:
      "Muitas vezes o problema não é “faltar um site”. É a presença não gerar contato, a rotina ainda ser manual, ou não ficar claro o que contratar.",
    items: [
      "Quem procura o que você faz não te encontra.",
      "Há Instagram, WhatsApp ou um site, mas isso não vira conversa.",
      "A página não indica o próximo passo — ligar, marcar ou pedir proposta.",
      "Agenda, confirmação e lembrete ainda dependem de alguém lembrar.",
      "A mesma tarefa se repete toda semana, no computador.",
      "As ferramentas não conversam, e os números não explicam o negócio.",
    ],
  },
  audience: {
    eyebrow: "Para quem",
    title: "Feito para quem opera o negócio — não para quem vive de ferramenta.",
    intro:
      "Atendemos de Torres/RS e também à distância. O recorte abaixo é prioridade, não um limite.",
    profiles: [
      "Profissionais autônomos",
      "Pequenos negócios",
      "Empresas de serviços",
      "Clínicas e consultórios",
      "Negócios locais",
      "Quem está começando ou já tem algo no digital, sem time técnico",
    ],
  },
  journeys: {
    eyebrow: "Como ajudamos",
    title: "Cinco formas de a tecnologia servir o negócio.",
    intro:
      "Isso não é uma lista de produtos. É um jeito simples de dizer o que precisa acontecer.",
    items: [
      {
        id: "find",
        title: "Encontrar",
        meaning: "Aparecer para quem já procura o que você oferece.",
      },
      {
        id: "convert",
        title: "Converter",
        meaning: "A visita saber o que fazer e virar um contato real.",
      },
      {
        id: "automate",
        title: "Automatizar",
        meaning: "Agenda, avisos e tarefas repetidas deixarem de depender de memória.",
      },
      {
        id: "measure",
        title: "Medir",
        meaning: "Ver de onde veio a visita e quantas viraram conversa — sem fingir lucro.",
      },
      {
        id: "evolve",
        title: "Evoluir",
        meaning: "Ajustar o que já existe com base no que os números mostram.",
      },
    ],
  },
  solutions: {
    id: "solucoes",
    eyebrow: "Tipos de solução",
    title: "Do tamanho certo — não um pacote único.",
    intro:
      "Você não precisa escolher um nome técnico. Diga o que o negócio precisa agora.",
    levels: [
      {
        title: "Entrada",
        body: "Um recorte objetivo: ser encontrado, uma página de conversão, agenda ou uma rotina automática.",
      },
      {
        title: "Solução completa",
        body: "Presença digital pensada como conjunto: site, busca, contato e mensuração, com você dono das contas.",
      },
      {
        title: "Continuidade",
        body: "Depois da entrega: saúde técnica, acompanhamento e evolução — só se fizer sentido, sem prender o cliente.",
      },
    ],
    needs: [
      { id: "found", label: "Quero ser encontrado" },
      { id: "contacts", label: "Quero gerar mais contatos" },
      { id: "automate", label: "Quero automatizar tarefas" },
      { id: "schedule", label: "Quero organizar agendamentos" },
      { id: "results", label: "Quero entender meus resultados" },
      { id: "complete", label: "Preciso de uma solução completa" },
      { id: "unsure", label: "Não sei o que preciso" },
    ],
  },
  measurement: {
    eyebrow: "Mensuração",
    title: "Não basta colocar no ar. É preciso entender o que acontece.",
    intro:
      "Definimos o que acompanhar antes de construir. O que mostramos ao negócio são números que dá para explicar.",
    canShow: [
      "Visitas",
      "De onde vieram",
      "Cliques em contato",
      "Formulários iniciados e enviados",
      "Conversões digitais combinadas",
    ],
    cannotClaim:
      "Não prometemos faturamento, ROI nem percentuais de crescimento. Receita só entra na conversa quando houver dado de venda — não por estimativa.",
  },
  proof: {
    eyebrow: "Trabalho real",
    title: "Prova com autorização — não com número inventado.",
    body: "Publicamos cases somente com fato verificável e permissão de quem contratou. Enquanto isso, a conversa parte da sua situação atual, não de um placar genérico.",
  },
  method: {
    id: "metodo",
    eyebrow: "Método Vernity",
    title: "Escopo claro, contas no seu nome, entrega que você consegue operar.",
    steps: [
      { title: "Entender", body: "Negócio, problema e o que já existe no digital." },
      { title: "Definir", body: "Solução do tamanho certo — e o que fica de fora." },
      { title: "Implementar", body: "Construir, testar e publicar com qualidade." },
      { title: "Medir", body: "Acompanhar visitas, origem e contatos combinados." },
      { title: "Entregar", body: "Documentar, treinar e deixar a operação com você. Evoluir só se for o caso." },
    ],
  },
  diagnosis: {
    id: "diagnostico",
    eyebrow: "Próximo passo",
    title: "Diagnóstico inicial gratuito — para qualificar, não para substituir o trabalho.",
    body: "É uma conversa para entender o negócio, o problema, a situação atual e o contato. Não é auditoria técnica completa, nem consultoria estratégica, nem um relatório profundo sem contratação.",
    primaryCta: { href: "https://wa.me/5551996138467?text=Ol%C3%A1.%20Gostaria%20de%20solicitar%20um%20diagn%C3%B3stico%20da%20Vernity%20Web.", label: "Falar no WhatsApp", placement: "home_end", external: true },
    secondaryCta: { href: "mailto:nessasim@hotmail.com?subject=Diagnostico%20Vernity%20Web", label: "Enviar e-mail", placement: "home_end" },
  },
} as const;

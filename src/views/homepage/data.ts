import { vernityWhatsAppDiagnosticoUrl } from "@/data/site";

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
    title: "Tecnologia para profissionais que vendem conhecimento, experiência e confiança.",
    specialties: [
      "Psicologia",
      "Medicina",
      "Nutrição",
      "Fisioterapia",
      "Arquitetura",
      "Advocacia",
      "Consultoria",
      "Clínicas e consultórios",
      "Outros serviços especializados",
    ],
    reach: "De Torres/RS, com projetos digitais para todo o Brasil.",
    aside:
      "A marca permanece ampla. Esses contextos são prioridade de conversa — não um recorte exclusivo de saúde nem um limite de quem pode ser atendido.",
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
        title: "Resolver uma necessidade",
        body: "Um recorte objetivo: ser encontrado, uma página de conversão, agenda ou uma rotina automática.",
      },
      {
        title: "Construir uma solução completa",
        body: "Presença digital pensada como conjunto: site, busca, contato e mensuração, com você dono das contas.",
      },
      {
        title: "Continuar evoluindo",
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
    title: "Projetos construídos para problemas reais.",
    body: "Cada conversa parte da situação atual do negócio — o que já existe, o que falta e o próximo passo possível. De Torres/RS e para todo o Brasil.",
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
    title: "Vamos entender o que seu negócio precisa.",
    body: "Conte como sua presença digital funciona hoje e o que você gostaria de melhorar. A conversa inicial nos ajuda a identificar o caminho mais adequado para o seu momento.",
    primaryCta: { href: vernityWhatsAppDiagnosticoUrl, label: "Falar com a Vernity", placement: "home_end", external: true },
    secondaryCta: { href: "mailto:nessasim@hotmail.com?subject=Diagnostico%20Vernity%20Web", label: "Enviar e-mail", placement: "home_end" },
  },
} as const;

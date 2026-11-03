export type ProjectPreview = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectCase = {
  id: string;
  name: string;
  cardName: string;
  category: string;
  cardDescription: string;
  summary: string;
  href: string;
  preview: ProjectPreview;
  challenge: string;
  solution: string;
  implemented: string[];
  inProgress?: string[];
  result: string;
  resultNote?: string;
};

/** Casos públicos com autorização do cliente. Sem posição de ranking nem ROI inventados. */
export const publishedProjects: ProjectCase[] = [
  {
    id: "ribeiro-solucoes-hidraulicas",
    name: "Ribeiro Soluções Hidráulicas",
    cardName: "Ribeiro Soluções Hidráulicas",
    category: "Serviços hidráulicos",
    cardDescription:
      "Serviços e regiões de atendimento organizados para facilitar a consulta e o pedido de orçamento.",
    summary: "Página de serviço hidráulico na Serra Gaúcha, com contato pelo WhatsApp.",
    href: "https://www.ribeirosolucoeshidraulicas.com.br/",
    preview: {
      src: "/assets/images/projects/ribeiro-solucoes-hidraulicas.webp",
      alt: "Captura da página inicial do site da Ribeiro Soluções Hidráulicas",
      width: 1280,
      height: 800,
    },
    challenge:
      "Uma página clara para um serviço específico na Serra Gaúcha: o visitante entender a oferta e pedir atendimento sem rodeio.",
    solution:
      "Página pensada para o Google compreender o serviço e a região, com botão direto para o WhatsApp.",
    implemented: [
      "Página pública focada na prestação de serviço na Serra Gaúcha",
      "Estrutura e conteúdo para o Google entender quem é a empresa, o que oferece e onde atende",
      "Chamada para conversa pelo WhatsApp",
    ],
    result:
      "O site passou a aparecer nas buscas do Google em menos de uma semana no ar. Não publicamos posição no ranking nem percentual de crescimento: isso varia e não é garantia.",
  },
  {
    id: "jessica-chaves",
    name: "Jéssica Chaves Costa",
    cardName: "Jéssica Chaves",
    category: "Psicologia",
    cardDescription:
      "Apresentação profissional, informações sobre os atendimentos e artigos para esclarecer dúvidas sobre saúde emocional.",
    summary: "Site de consultório com WhatsApp e integração com a agenda do Doctoralia.",
    href: "https://jessicachaves.com.br/",
    preview: {
      src: "/assets/images/projects/jessica-chaves.webp",
      alt: "Captura da página inicial do site de Jéssica Chaves",
      width: 1280,
      height: 800,
    },
    challenge:
      "Presença profissional em que a pessoa entenda a abordagem e consiga marcar ou conversar sem vários caminhos.",
    solution:
      "Site de consultório com WhatsApp comum para o primeiro contato e integração com o Doctoralia para horários.",
    implemented: [
      "Site público em jessicachaves.com.br, com identificação profissional (CRP 07/42092)",
      "Contato pelo WhatsApp, sem automação de mensagens",
      "Integração com o Doctoralia para a pessoa ver e escolher horários",
    ],
    result: "Projeto implementado.",
    resultNote:
      "Números de Search Console, analytics e contatos entram aqui quando existirem — sem estimativa.",
  },
  {
    id: "cristian-hendler",
    name: "Cristian Hendler",
    cardName: "Cristian Hendler",
    category: "Psicologia",
    cardDescription:
      "Apresentação dos atendimentos e orientações para quem busca terapia, com contato direto pelo WhatsApp.",
    summary: "Site de consultório em Torres, com blog de saúde mental; agenda do Google e avisos no WhatsApp em implementação.",
    href: "https://cristianhendler.com.br/",
    preview: {
      src: "/assets/images/projects/cristian-hendler.webp",
      alt: "Captura da página inicial do site de Cristian Hendler",
      width: 1280,
      height: 800,
    },
    challenge:
      "Um espaço digital de confiança para quem busca acompanhamento psicológico, com um jeito simples de marcar horário.",
    solution:
      "Site no ar hoje; em seguida, horário no Google Calendar e avisos no WhatsApp, sem mensagem manual a cada consulta.",
    implemented: [
      "Site público em cristianhendler.com.br",
      "Identificação profissional (CRP 07/42111); atendimento presencial em Torres/RS e online",
      "Blog com conteúdos sobre saúde mental, publicados no próprio site",
      "Contato do consultório no próprio site",
    ],
    inProgress: [
      "Agenda pelo Google Calendar Appointment Scheduling, com a conversa em videochamada quando for o caso",
      "Confirmações e lembretes no WhatsApp, no mesmo modelo em configuração na Vernity — a agenda do Google continua sendo a fonte dos horários",
    ],
    result: "Site implementado. Agenda e WhatsApp automático ainda não estão no ar neste caso.",
    resultNote:
      "Quando a agenda e os avisos estiverem publicados, o texto desta página é atualizado. Sem métrica antecipada.",
  },
];

export const homepageProjectIds = [
  "cristian-hendler",
  "jessica-chaves",
  "ribeiro-solucoes-hidraulicas",
] as const;

export const homepageProjects: ProjectCase[] = homepageProjectIds.map((id) => {
  const project = publishedProjects.find((item) => item.id === id);
  if (!project) {
    throw new Error(`Projeto da Home não encontrado: ${id}`);
  }
  return project;
});

export const projectsPageCopy = {
  eyebrow: "Trabalho real",
  title: "Projetos construídos com autorização.",
  intro:
    "Estes sites estão no ar e os clientes autorizaram a publicação aqui. Sem números inventados, sem depoimento que não exista e sem tratar visita como venda.",
  structureNote:
    "Cada caso descreve o desafio, a solução, o que foi implementado e o resultado disponível hoje. O que ainda está em configuração aparece à parte.",
  visitLabel: "Abrir o site (nova aba)",
};

import { methodSteps } from "@/data/method";
import { vernityWhatsAppDiagnosticoUrl } from "@/data/site";

export const homepageContent = {
  hero: {
    h1: "Tecnologia que trabalha pelo seu negócio.",
    supporting: [
      "Ser encontrado, facilitar o contato e gastar menos tempo com o que se repete — sem você precisar virar especialista.",
    ],
    primaryCta: { href: "#diagnostico", label: "Quero melhorar meu negócio", placement: "hero" },
    secondaryCta: { href: "#solucoes", label: "Ver o que a Vernity faz", placement: "hero" },
  },
  problems: {
    eyebrow: "O que costuma travar",
    title: "Seu negócio pode estar perdendo oportunidades sem você perceber.",
    intro: "O digital existe, mas ainda não trabalha pela rotina.",
    items: [
      "Tem Instagram, mas quem pesquisa o seu serviço no Google quase não te encontra.",
      "Tem site, mas ele gera poucos contatos.",
      "Os clientes perguntam de novo as mesmas informações.",
      "Você confirma horários na mão.",
      "Você envia lembretes na mão.",
      "Usa várias ferramentas que não conversam entre si.",
      "Não sabe de onde chegam os seus contatos.",
    ],
    close: "É justamente aí que a Vernity entra.",
  },
  audience: {
    eyebrow: "Para quem",
    title: "Para negócios em que confiança faz diferença na escolha.",
    body: "A Vernity atende principalmente profissionais, consultórios, clínicas e empresas de serviços que precisam ser encontrados, transmitir credibilidade e transformar sua presença digital em uma ferramenta de trabalho.",
    specialties: [
      "Psicologia",
      "Saúde",
      "Odontologia",
      "Nutrição",
      "Fisioterapia",
      "Arquitetura",
      "Advocacia",
      "Beleza",
      "Serviços especializados",
      "Profissionais autônomos",
      "Pequenas empresas",
    ],
    reach: "De Torres/RS, com projetos digitais para todo o Brasil.",
    aside:
      "Esses contextos são prioridade de conversa — não um recorte exclusivo nem um limite de quem pode ser atendido.",
  },
  journeys: {
    eyebrow: "Como ajudamos",
    title: "O que precisa acontecer, em ordem.",
    intro: "Não é um menu de produtos. É o caminho: aparecer, ser entendido, aliviar a rotina e saber o que está funcionando.",
    items: [
      {
        id: "find",
        title: "Encontrar",
        meaning: "Seu negócio precisa aparecer para quem procura o que você oferece.",
      },
      {
        id: "convert",
        title: "Contato",
        meaning: "Quem chega precisa entender rapidamente o que você faz e como falar com você.",
      },
      {
        id: "automate",
        title: "Automatizar",
        meaning: "O que não precisa ser feito manualmente todas as vezes pode funcionar automaticamente.",
      },
      {
        id: "measure",
        title: "Acompanhar",
        meaning: "Você precisa entender de onde as pessoas chegam e o que fazem.",
      },
      {
        id: "evolve",
        title: "Evoluir",
        meaning: "Com informações reais, fica mais fácil decidir o próximo passo.",
      },
    ],
  },
  solutions: {
    id: "solucoes",
    eyebrow: "O que a Vernity faz",
    title: "Cinco frentes, no tamanho do seu momento.",
    intro:
      "Cinco frentes. Você usa as que o momento pede — sem um pacote único.",
    offers: [
      {
        title: "Sites que trabalham pelo negócio",
        body: "Não é só uma página bonita. O site é pensado para apresentar o negócio, transmitir confiança e facilitar o contato.",
        href: "/sites/",
        linkLabel: "Ver o que um site da Vernity cobre",
        points: [
          "Apresentar o que você faz com clareza",
          "Transmitir confiança",
          "Facilitar o próximo passo de contato",
          "Ajudar o Google a entender os serviços",
          "Sustentar outras estratégias digitais, quando fizer sentido",
        ],
      },
      {
        title: "Presença no Google",
        body: "Organizamos o site e o seu conteúdo para que o Google consiga entender quem você é, o que oferece e onde atende.",
        href: "/presenca-no-google/",
        linkLabel: "Como a Vernity explica a presença no Google",
        note: "Esse trabalho também é conhecido como SEO. Não garantimos posição: o resultado depende de vários fatores.",
      },
      {
        title: "Automação",
        body: "Menos tarefas repetitivas. Mais tempo para o que realmente precisa de você.",
        href: "/automacao/",
        linkLabel: "Ver o que pode ser automatizado",
        points: [
          "Confirmação de horários",
          "Lembretes",
          "Cancelamentos",
          "Organização da agenda",
          "Envio de informações",
          "Processos que se repetem na operação",
        ],
      },
      {
        title: "Ferramentas conectadas",
        body: "Site, WhatsApp, agenda e formulários podem trocar informação — só o que a rotina precisa.",
        href: "/integracoes/",
        linkLabel: "Ver como as ferramentas se conectam",
      },
      {
        title: "Acompanhar visitas e contatos",
        body: "Dá para ver visitas, origem, páginas e contatos que forem identificáveis. Visita não é venda.",
        href: "/mensuracao/",
        linkLabel: "Como a Vernity acompanha o que está funcionando",
        points: [
          "Acessos",
          "De onde as pessoas vieram",
          "Páginas visitadas",
          "Ações no site",
          "Contatos que dá para identificar",
        ],
      },
    ],
    levels: [
      {
        title: "Resolver uma necessidade",
        body: "Um recorte objetivo: ser encontrado, uma página de um serviço, agenda ou uma rotina automática.",
      },
      {
        title: "Construir uma solução completa",
        body: "Presença pensada como conjunto: site, busca, contato e acompanhamento, com você dono das contas.",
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
  ecosystem: {
    id: "conjunto",
    eyebrow: "Como pode trabalhar junto",
    title: "As peças se conectam — só as que o seu negócio precisa.",
    intro: "A Vernity liga só o que a operação usa.",
    steps: [
      "Google / redes sociais",
      "Site",
      "Contato",
      "WhatsApp",
      "Agenda",
      "Confirmação / atendimento",
      "Acompanhamento",
    ],
  },
  measurement: {
    eyebrow: "Acompanhamento",
    title: "Saiba de onde as pessoas chegam e se entram em contato.",
    intro: "Definimos o que acompanhar antes de construir. Visitas, origem, páginas e contatos — não faturamento.",
    canShow: [
      "Visitas",
      "De onde vieram",
      "Páginas visitadas",
      "Cliques em contato",
    ],
    cannotClaim:
      "Não prometemos faturamento nem percentual de crescimento. Acesso não é venda.",
  },
  proof: {
    id: "projetos",
    eyebrow: "Trabalho real",
    title: "Projetos construídos para problemas reais.",
    body: "Três sites no ar, publicados com autorização. Cada conversa parte da situação atual do negócio — o que já existe, o que falta e o próximo passo possível.",
    note: "Sem números inventados e sem depoimento que não exista. O que ainda está em configuração — como agenda e WhatsApp no consultório — aparece como próximo passo, não como entrega pronta.",
  },
  noTech: {
    id: "comecar",
    eyebrow: "Por onde começar",
    title: "Você não precisa saber qual tecnologia precisa.",
    intro: "Conte o problema. A Vernity ajuda a encontrar a solução.",
    examples: [
      "Tenho Instagram, mas não tenho uma presença profissional.",
      "Já tenho site, mas ele não traz os contatos que eu esperava.",
      "Nem sei exatamente o que está errado.",
    ],
  },
  ownership: {
    id: "o-projeto-e-seu",
    eyebrow: "Propriedade",
    title: "O projeto é seu.",
    paragraphs: [
      "As contas, domínios e acessos importantes ficam preferencialmente em nome do cliente sempre que a plataforma permitir.",
      "A Vernity desenvolve, configura e integra a solução utilizando os acessos necessários para o projeto.",
      "Na entrega, organizamos os acessos e orientamos sobre o que foi implementado.",
      "Quando a solução utilizar serviços externos com cobrança própria, esses custos são apresentados separadamente e, sempre que possível, contratados diretamente pelo cliente.",
    ],
    close: "Queremos construir tecnologia útil para o seu negócio, não dependência desnecessária.",
  },
  method: {
    id: "metodo",
    eyebrow: "Método Vernity",
    title: "Escopo claro, contas no seu nome, entrega que você consegue operar.",
    steps: methodSteps,
  },
  diagnosis: {
    id: "diagnostico",
    eyebrow: "Próximo passo",
    title: "Vamos entender o que seu negócio precisa.",
    body: "Conte como sua presença digital funciona hoje e o que você gostaria de melhorar.",
    primaryCta: { href: vernityWhatsAppDiagnosticoUrl, label: "Falar com a Vernity", placement: "home_end", external: true },
  },
} as const;

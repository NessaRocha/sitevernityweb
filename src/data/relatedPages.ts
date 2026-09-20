export type RelatedLink = {
  href: string;
  label: string;
};

export const relatedPages: Record<string, RelatedLink[]> = {
  "/sites/": [
    { href: "/presenca-no-google/", label: "Presença no Google" },
    { href: "/conteudo/", label: "Conteúdo" },
  ],
  "/presenca-no-google/": [
    { href: "/sites/", label: "Sites" },
    { href: "/mensuracao/", label: "Acompanhamento" },
  ],
  "/automacao/": [
    { href: "/integracoes/", label: "Ferramentas conectadas" },
    { href: "/agendar/", label: "Agendar conversa" },
  ],
  "/integracoes/": [
    { href: "/automacao/", label: "Automação" },
    { href: "/sites/", label: "Sites" },
  ],
  "/mensuracao/": [
    { href: "/como-trabalhamos/", label: "Como trabalhamos" },
    { href: "/presenca-no-google/", label: "Presença no Google" },
  ],
  "/como-trabalhamos/": [
    { href: "/projetos/", label: "Projetos" },
    { href: "/mensuracao/", label: "Acompanhamento" },
  ],
  "/projetos/": [
    { href: "/sites/", label: "Sites" },
    { href: "/contato/", label: "Contato" },
  ],
  "/agendar/": [
    { href: "/contato/", label: "Formulário de contato" },
    { href: "/como-trabalhamos/", label: "Como trabalhamos" },
  ],
  "/privacidade/": [{ href: "/contato/", label: "Contato" }],
};

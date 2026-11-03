import { vernityWhatsAppDiagnosticoUrl } from "@/data/site";

export const navigationItems = [
  {
    href: "/#solucoes",
    label: "Soluções",
    description: "Caminhos de solução por necessidade",
  },
  {
    href: "/#projetos",
    label: "Projetos",
    description: "Sites publicados",
  },
  {
    href: "/como-trabalhamos/",
    label: "Como trabalhamos",
    description: "Método Vernity",
  },
  {
    href: "/conteudo/",
    label: "Conteúdo",
    description: "Artigos da Vernity Web",
  },
  {
    href: "/contato/",
    label: "Contato",
    description: "Falar com a Vernity",
  },
];

export const primaryCta = {
  href: "/#diagnostico",
  label: "Quero melhorar meu negócio",
};

export const footerLinks = {
  quickLinks: [
    { href: "/#hero", label: "Início" },
    { href: "/#solucoes", label: "Soluções" },
    { href: "/sites/", label: "Sites" },
    { href: "/presenca-no-google/", label: "Presença no Google" },
    { href: "/automacao/", label: "Automação" },
    { href: "/integracoes/", label: "Ferramentas conectadas" },
    { href: "/mensuracao/", label: "Acompanhamento" },
    { href: "/projetos/", label: "Projetos" },
    { href: "/conteudo/", label: "Conteúdo" },
    { href: "/como-trabalhamos/", label: "Como trabalhamos" },
    { href: "/contato/", label: "Contato" },
    { href: "/agendar/", label: "Agendar conversa" },
    { href: "/privacidade/", label: "Privacidade" },
  ],
  social: [
    { platform: "Instagram", url: "https://www.instagram.com/vernityweb/", icon: "instagram" },
    { platform: "WhatsApp", url: vernityWhatsAppDiagnosticoUrl, icon: "whatsapp" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/devvanessarocha/", icon: "linkedin" },
    { platform: "GitHub", url: "https://github.com/NessaRocha", icon: "github" },
  ],
};

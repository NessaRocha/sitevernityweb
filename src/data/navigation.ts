import { vernityWhatsAppDiagnosticoUrl } from "@/data/site";

export const navigationItems = [
  {
    href: "/#solucoes",
    label: "Soluções",
    description: "Caminhos de solução por necessidade",
  },
  {
    href: "/#metodo",
    label: "Como trabalhamos",
    description: "Método Vernity",
  },
  {
    href: "/#diagnostico",
    label: "Contato",
    description: "Falar com a Vernity",
  },
];

export const primaryCta = {
  href: "/#diagnostico",
  label: "Solicitar diagnóstico",
};

export const footerLinks = {
  quickLinks: [
    { href: "/#hero", label: "Início" },
    { href: "/#solucoes", label: "Soluções" },
    { href: "/#metodo", label: "Como trabalhamos" },
    { href: "/#diagnostico", label: "Contato" },
    { href: "/agendar/", label: "Agendar conversa" },
  ],
  social: [
    { platform: "Instagram", url: "https://www.instagram.com/vernityweb/", icon: "instagram" },
    { platform: "WhatsApp", url: vernityWhatsAppDiagnosticoUrl, icon: "whatsapp" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/devvanessarocha/", icon: "linkedin" },
    { platform: "GitHub", url: "https://github.com/NessaRocha", icon: "github" },
  ],
};

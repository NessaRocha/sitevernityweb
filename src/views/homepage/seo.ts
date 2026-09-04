import { siteConfig } from "@/data/site";

export const homepageSEO = {
  title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
  description:
    "A Vernity Web cria presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual. Torres/RS e atendimento remoto.",
  keywords: [
    "Vernity Web",
    "presença digital",
    "soluções digitais",
    "Torres RS",
  ],

  openGraph: {
    title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    description:
      "Presença digital, automações e soluções conectadas para o seu negócio ser encontrado, gerar oportunidades e reduzir trabalho manual.",
    type: "website",
    url: "https://vernityweb.com.br",
  },

  twitter: {
    card: "summary_large_image" as const,
    title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    description:
      "Presença digital, automações e soluções conectadas para o seu negócio ser encontrado, gerar oportunidades e reduzir trabalho manual.",
  },

  jsonLd: {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://vernityweb.com.br/#business",
    name: "Vernity Web",
    url: "https://vernityweb.com.br",
    inLanguage: "pt-BR",
    description:
      "Empresa de soluções digitais: presença, conversão, automações e mensuração, com contas no nome do cliente.",
    email: "nessasim@hotmail.com",
    telephone: siteConfig.contact.phoneSchema,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Torres",
      addressRegion: "RS",
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Rio Grande do Sul",
    },
  },
};

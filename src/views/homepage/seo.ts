import { siteOgImagePath, vernityEntityJsonLd } from "@/lib/entity-schema";

const ogImage = {
  url: siteOgImagePath,
  width: 1200,
  height: 630,
  alt: "Vernity Web",
};

export const homepageSEO = {
  title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
  description:
    "A Vernity Web cria presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual. De Torres/RS, com projetos digitais para todo o Brasil.",
  keywords: [
    "Vernity Web",
    "presença digital",
    "soluções digitais",
    "Torres RS",
  ],

  openGraph: {
    title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    description:
      "A Vernity Web cria presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual. De Torres/RS, com projetos digitais para todo o Brasil.",
    type: "website" as const,
    locale: "pt_BR",
    siteName: "Vernity Web",
    url: "https://vernityweb.com.br",
    images: [ogImage],
  },

  twitter: {
    card: "summary_large_image" as const,
    title: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    description:
      "A Vernity Web cria presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual. De Torres/RS, com projetos digitais para todo o Brasil.",
    images: [siteOgImagePath],
  },

  jsonLd: vernityEntityJsonLd,
};

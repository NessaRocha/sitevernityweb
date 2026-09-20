export const siteConfig = {
  name: "Vernity Web",
  description: "Tecnologia que trabalha pelo seu negócio",
  url: "https://vernityweb.com.br",
  author: "Vernity Web",
  contact: {
    email: "contato@vernityweb.com.br",
    phone: "+55 (51) 98220-2895",
    phoneSchema: "+55-51-98220-2895",
    phoneTel: "+5551982202895",
    location: "Torres/RS, Brasil",
    whatsapp: "5551982202895"
  },
  social: {
    linkedin: "#",
    github: "#",
    instagram: "https://www.instagram.com/vernityweb/",
    googleBusiness: "https://share.google/sa8RCNx6IzmPK5b7q"
  },
  seo: {
    defaultTitle: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    defaultDescription: "Presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual.",
  }
};

/** NAP real: Torres/RS. Alcance: local, RS e Brasil remoto (ADR / IA 04A.1). */
export const sitePostalAddress = {
  "@type": "PostalAddress" as const,
  addressLocality: "Torres",
  addressRegion: "RS",
  addressCountry: "BR",
};

export const siteAreaServedJsonLd = [
  { "@type": "City" as const, name: "Torres" },
  { "@type": "State" as const, name: "Rio Grande do Sul" },
  { "@type": "Country" as const, name: "Brasil" },
];

const diagnosticoText = encodeURIComponent(
  "Olá. Gostaria de solicitar um diagnóstico da Vernity Web."
);

export const vernityWhatsAppDiagnosticoUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${diagnosticoText}`;

export const vernityGoogleBusinessUrl = siteConfig.social.googleBusiness;

export const vernitySameAs = [
  siteConfig.social.instagram,
  vernityGoogleBusinessUrl,
] as const;

export const siteNap = {
  name: siteConfig.name,
  locality: siteConfig.contact.location,
  phoneDisplay: siteConfig.contact.phone,
  phoneTel: `tel:${siteConfig.contact.phoneTel}`,
  email: siteConfig.contact.email,
} as const;

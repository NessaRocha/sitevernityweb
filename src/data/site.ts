export const siteConfig = {
  name: "Vernity Web",
  description: "Tecnologia que trabalha pelo seu negócio",
  url: "https://vernityweb.com.br",
  author: "Vernity Web",
  contact: {
    email: "nessasim@hotmail.com",
    phone: "+55 (51) 98220-2895",
    phoneSchema: "+55-51-98220-2895",
    phoneTel: "+5551982202895",
    location: "Torres, Brasil",
    whatsapp: "5551982202895"
  },
  social: {
    linkedin: "#",
    github: "#",
    instagram: "#"
  },
  seo: {
    defaultTitle: "Vernity Web | Tecnologia que trabalha pelo seu negócio",
    defaultDescription: "Presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual.",
    keywords: ["Vernity Web", "presença digital", "soluções digitais", "Torres RS"]
  }
};

const diagnosticoText = encodeURIComponent(
  "Olá. Gostaria de solicitar um diagnóstico da Vernity Web."
);

export const vernityWhatsAppDiagnosticoUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${diagnosticoText}`;

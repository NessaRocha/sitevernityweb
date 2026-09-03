export const homepageSEO = {
  // Basic SEO
  title: "Vernity Web",
  description: "Vernity Web: Empresa de desenvolvimento web no litoral e serra do Rio Grande do Sul. Atendemos Torres, Capão da Canoa, Xangri-lá, Passo de Torres, Criciúma, Araranguá, Arroio do Sal, Gramado, Canela, Bento Gonçalves, Caxias do Sul, Garibaldi, Nova Petrópolis, Nova Prata e toda região litorânea e serrana até Porto Alegre. Especialistas em criar sites profissionais, landing pages e soluções digitais que convertem visitantes em clientes. Contato: (51) 99613-8467",
  keywords: ["desenvolvimento web", "sites profissionais", "landing pages", "soluções digitais", "litoral RS", "serra gaúcha", "Torres", "Gramado", "Caxias do Sul", "Porto Alegre"],

  // OpenGraph for social sharing
  openGraph: {
    title: "Vernity Web - Desenvolvimento Web Profissional",
    description: "Vernity Web: Empresa de desenvolvimento web no litoral e serra do Rio Grande do Sul. Especialistas em criar sites profissionais, landing pages e soluções digitais que convertem visitantes em clientes.",
    type: "website",
    url: "https://vernityweb.com.br",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Vernity Web - Desenvolvimento Web Profissional",
    description: "Vernity Web: Empresa de desenvolvimento web no litoral e serra do Rio Grande do Sul. Especialistas em criar sites profissionais, landing pages e soluções digitais que convertem visitantes em clientes.",
  },

  // Structured Data — apenas dados verificáveis.
  // Não incluir certificações, avaliações ou métricas sem comprovação (ADR-018).
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://vernityweb.com.br/#business",
    "name": "Vernity Web",
    "url": "https://vernityweb.com.br",
    "inLanguage": "pt-BR",
    "description": "Empresa de soluções digitais: sites, landing pages, acessibilidade, performance e SEO.",
    "email": "nessasim@hotmail.com",
    "telephone": "+55-51-99613-8467",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Torres",
      "addressRegion": "RS",
      "addressCountry": "BR"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Rio Grande do Sul"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços Vernity Web",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Desenvolvimento de sites e landing pages"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Otimização de performance e SEO"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Acessibilidade digital"
          }
        }
      ]
    }
  }
};

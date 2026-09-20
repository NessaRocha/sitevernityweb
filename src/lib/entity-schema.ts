import {
  siteAreaServedJsonLd,
  siteConfig,
  sitePostalAddress,
  vernitySameAs,
} from "@/data/site";

/** Asset de partilha (Open Graph / Twitter). Caminho público. */
export const siteOgImagePath = "/assets/images/og-image.png";

const origin = siteConfig.url;
const organizationId = `${origin}/#organization`;
const websiteId = `${origin}/#website`;
const businessId = `${origin}/#business`;
const logoId = `${origin}/#logo`;
export const siteLogoPath = "/assets/icons/vernity_logo.webp";
const logoUrl = `${origin}${siteLogoPath}`;
const ogImageUrl = `${origin}${siteOgImagePath}`;

export const webPageJsonLd = (
  name: string,
  description: string,
  url: string,
  type: "WebPage" | "ContactPage" = "WebPage",
) => ({
  "@context": "https://schema.org",
  "@type": type,
  name,
  description,
  url,
  inLanguage: "pt-BR",
  isPartOf: {
    "@type": "WebSite",
    name: "Vernity Web",
    url: origin,
  },
});

/**
 * Grafo JSON-LD da entidade Vernity Web.
 * Destinado a `<script type="application/ld+json">`, não a metadata.other.
 */
export const vernityEntityJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Vernity Web",
      url: origin,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phoneSchema,
      description:
        "Empresa que organiza a presença digital: ser encontrado, facilitar contato, reduzir tarefa repetida e acompanhar o que acontece — com contas no nome do cliente.",
      sameAs: [...vernitySameAs],
      address: sitePostalAddress,
      areaServed: siteAreaServedJsonLd,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneSchema,
        areaServed: "BR",
        availableLanguage: ["Portuguese"],
      },
      logo: {
        "@type": "ImageObject",
        "@id": logoId,
        url: logoUrl,
      },
      image: ogImageUrl,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Vernity Web",
      url: origin,
      inLanguage: "pt-BR",
      description:
        "Site da Vernity Web. Tecnologia que trabalha pelo seu negócio: sites, presença no Google e menos trabalho manual no dia a dia.",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: "Vernity Web",
      url: origin,
      inLanguage: "pt-BR",
      description:
        "Empresa que organiza a presença digital: ser encontrado, facilitar contato, reduzir tarefa repetida e acompanhar o que acontece — com contas no nome do cliente.",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phoneSchema,
      address: sitePostalAddress,
      areaServed: siteAreaServedJsonLd,
      sameAs: [...vernitySameAs],
      parentOrganization: { "@id": organizationId },
      image: ogImageUrl,
    },
  ],
};

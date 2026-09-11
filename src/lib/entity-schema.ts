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
const logoUrl = `${origin}/assets/icons/vernety_logo.webp`;
const ogImageUrl = `${origin}${siteOgImagePath}`;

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
        "Empresa de soluções digitais: presença, conversão, automações e mensuração, com contas no nome do cliente.",
      sameAs: [...vernitySameAs],
      address: sitePostalAddress,
      areaServed: siteAreaServedJsonLd,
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
        "Site da Vernity Web. Tecnologia que trabalha pelo seu negócio: presença digital, automações e soluções conectadas.",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: "Vernity Web",
      url: origin,
      inLanguage: "pt-BR",
      description:
        "Empresa de soluções digitais: presença, conversão, automações e mensuração, com contas no nome do cliente.",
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

import type { Metadata, Viewport } from "next";
import { siteConfig as identity } from "@/data/site";

export const siteConfig = {
  name: "Vernity Web",
  orgName: "Vernity Web",
  url: "https://vernityweb.com.br",
  email: "nessasim@hotmail.com",
  phone: identity.contact.phoneSchema,
  address: {
    city: "Torres",
    state: "RS",
    country: "Brasil",
  },
  coordinates: {
    latitude: -29.6868,
    longitude: -50.4319
  }
};

export const globalViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#180909",
  userScalable: true,
  viewportFit: "cover",
};

export const globalSEO: Metadata = {
  metadataBase: new URL(siteConfig.url),

  // Global Defaults
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.orgName }],
  generator: "Next.js",
  keywords: ["desenvolvimento web", "sites profissionais", "landing pages", "soluções digitais", "acessibilidade", "performance", "SEO"],
  referrer: "origin-when-cross-origin",

  alternates: {
    canonical: siteConfig.url,
  },

  // Robots & Verification
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Performance optimizations and Structured Data
  other: {
    "X-DNS-Prefetch-Control": "on",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",

    // Global Structured Data
    "schema:organization": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.orgName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/assets/icons/vernety_logo.webp`,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      sameAs: [
        "https://www.instagram.com/vernityweb/"
      ],
      areaServed: "BR",
      knowsAbout: [
        "Desenvolvimento web",
        "Landing pages",
        "Acessibilidade digital",
        "Performance web",
        "SEO"
      ],
      offers: {
        "@type": "Offer",
        itemOffered: [
          {
            "@type": "Service",
            name: "Desenvolvimento de sites e landing pages",
            description: "Sites e landing pages sob medida, com atenção a acessibilidade, performance e SEO"
          }
        ]
      }
    }),

    // Global Website Schema
    "schema:website": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: "pt-BR",
      description: "Site da Vernity Web. Tecnologia que trabalha pelo seu negócio: presença digital, automações e soluções conectadas.",
      publisher: {
        "@id": `${siteConfig.url}/#organization`
      }
    }),
  },
};

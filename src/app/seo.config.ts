import type { Metadata, Viewport } from "next";
import { siteConfig as identity } from "@/data/site";
import { siteOgImagePath } from "@/lib/entity-schema";

export const siteConfig = {
  name: "Vernity Web",
  orgName: "Vernity Web",
  url: "https://vernityweb.com.br",
  email: identity.contact.email,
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

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    url: siteConfig.url,
    images: [
      {
        url: siteOgImagePath,
        width: 1200,
        height: 630,
        alt: "Vernity Web",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: [siteOgImagePath],
  },

  other: {
    "X-DNS-Prefetch-Control": "on",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  },
};

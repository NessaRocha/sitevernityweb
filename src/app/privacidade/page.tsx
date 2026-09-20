import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import PrivacidadePage from "@/sections/privacidade/PrivacidadePage";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Política de privacidade";
const description =
  "Como a Vernity Web trata o que você envia no site: contato, agenda e pedidos sobre os seus dados.";
const canonical = `${siteConfig.url}/privacidade/`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: canonical,
  inLanguage: "pt-BR",
  isPartOf: {
    "@type": "WebSite",
    name: "Vernity Web",
    url: siteConfig.url,
  },
};

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
  },
  openGraph: {
    title: `${title} | Vernity Web`,
    description,
    url: canonical,
    siteName: "Vernity Web",
    locale: "pt_BR",
    type: "website",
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
    title: `${title} | Vernity Web`,
    description,
    images: [siteOgImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacidadeRoute() {
  return (
    <>
      <SiteMain>
        <PrivacidadePage />
      </SiteMain>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
    </>
  );
}

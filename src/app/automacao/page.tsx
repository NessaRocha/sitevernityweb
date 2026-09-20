import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import AutomacaoPage from "@/sections/automacao/AutomacaoPage";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Automatize tarefas que hoje tomam seu tempo";
const description =
  "Confirmações, lembretes, cancelamentos e agenda podem acontecer automaticamente. A Vernity Web monta a rotina no tamanho certo — sem vender ferramenta.";
const canonical = `${siteConfig.url}/automacao/`;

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

export default function AutomacaoRoute() {
  return (
    <>
      <SiteMain>
        <AutomacaoPage />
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

import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import MensuracaoPage from "@/sections/mensuracao/MensuracaoPage";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Entender o que está funcionando";
const description =
  "A Vernity Web acompanha visitas, origem, páginas e contatos identificáveis. Visualização não é contato. Contato não é venda. Sem faturamento inventado.";
const canonical = `${siteConfig.url}/mensuracao/`;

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

export default function MensuracaoRoute() {
  return (
    <>
      <SiteMain>
        <MensuracaoPage />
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

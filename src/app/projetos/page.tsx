import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import ProjetosPage from "@/sections/projetos/ProjetosPage";
import { siteOgImagePath, webPageJsonLd } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Projetos";
const description =
  "Sites e presença digital entregues pela Vernity Web, publicados com autorização. Sem métricas, depoimentos ou resultados inventados.";
const canonical = `${siteConfig.url}/projetos/`;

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

export default function ProjetosRoute() {
  return (
    <>
      <SiteMain>
        <ProjetosPage />
      </SiteMain>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageJsonLd(title, description, canonical)),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import ComoTrabalhamosPage from "@/sections/como-trabalhamos/ComoTrabalhamosPage";
import { siteOgImagePath, webPageJsonLd } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Como trabalhamos";
const description =
  "Como a Vernity Web entende o problema, define o escopo, implementa, testa e entrega a operação com você — sem jargão de ferramenta.";
const canonical = `${siteConfig.url}/como-trabalhamos/`;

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

export default function ComoTrabalhamosRoute() {
  return (
    <>
      <SiteMain>
        <ComoTrabalhamosPage />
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

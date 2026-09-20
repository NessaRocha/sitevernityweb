import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import SitesPage from "@/sections/sites/SitesPage";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Sites que trabalham pelo negócio";
const description =
  "Por que um site além do Instagram, e o que a Vernity Web constrói para o negócio ser entendido, contactado e encontrado — sem página só para existir.";
const canonical = `${siteConfig.url}/sites/`;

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

export default function SitesRoute() {
  return (
    <>
      <SiteMain>
        <SitesPage />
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

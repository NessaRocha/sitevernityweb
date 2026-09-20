import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import ConteudoIndex from "@/sections/conteudo/ConteudoIndex";
import { articles, conteudoIndexCopy } from "@/data/content/catalog";
import { collectionJsonLd } from "@/lib/content-schema";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Conteúdo sobre site, Google e rotina do negócio";
const description = conteudoIndexCopy.description;
const canonical = `${siteConfig.url}/conteudo/`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title: `${title} | Vernity Web`,
    description,
    url: canonical,
    siteName: "Vernity Web",
    locale: "pt_BR",
    type: "website",
    images: [{ url: siteOgImagePath, width: 1200, height: 630, alt: "Vernity Web" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Vernity Web`,
    description,
    images: [siteOgImagePath],
  },
  robots: { index: true, follow: true },
};

export default function ConteudoRoute() {
  const jsonLd = collectionJsonLd(
    conteudoIndexCopy.title,
    description,
    canonical,
    articles.map((article) => article.slug),
  );

  return (
    <>
      <SiteMain>
        <ConteudoIndex />
      </SiteMain>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

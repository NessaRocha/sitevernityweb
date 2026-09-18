import type { Metadata } from "next";
import Footer from "@/components/ui/Footer";
import AgendarPage from "@/sections/agendar/AgendarPage";
import { siteOgImagePath } from "@/lib/entity-schema";
import { siteConfig } from "@/data/site";

const title = "Agendar conversa";
const description =
  "Agende uma conversa com a Vernity Web para falar sobre site, SEO, automações, integrações e presença digital do seu negócio.";
const canonical = `${siteConfig.url}/agendar/`;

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

export default function AgendarRoute() {
  return (
    <>
      <main>
        <AgendarPage />
      </main>
      <Footer />
    </>
  );
}

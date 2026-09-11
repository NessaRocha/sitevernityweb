import type { Metadata } from "next";
import HomeHero from "@/sections/home/HomeHero";
import HomeProblems from "@/sections/home/HomeProblems";
import HomeAudience from "@/sections/home/HomeAudience";
import HomeJourneys from "@/sections/home/HomeJourneys";
import HomeSolutions from "@/sections/home/HomeSolutions";
import HomeMeasurement from "@/sections/home/HomeMeasurement";
import HomeMethod from "@/sections/home/HomeMethod";
import HomeDiagnosis from "@/sections/home/HomeDiagnosis";
import Footer from "@/components/ui/Footer";
import WhatsAppSticky from "@/components/ui/WhatsAppSticky";
import { homepageSEO } from "@/views/homepage/seo";

export const metadata: Metadata = {
  title: {
    absolute: homepageSEO.title,
  },
  description: homepageSEO.description,
  keywords: homepageSEO.keywords,
  openGraph: homepageSEO.openGraph,
  twitter: homepageSEO.twitter,
  alternates: {
    canonical: "https://vernityweb.com.br",
  },
};

export default function HomePage() {
  return (
    <>
      <main>
        <HomeHero />
        <HomeProblems />
        <HomeAudience />
        <HomeJourneys />
        <HomeSolutions />
        <HomeMeasurement />
        <HomeMethod />
        <HomeDiagnosis />
      </main>
      <Footer />
      <WhatsAppSticky />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSEO.jsonLd),
        }}
      />
    </>
  );
}

import type { Metadata } from "next";
import HomeHero from "@/sections/home/HomeHero";
import HomeProblems from "@/sections/home/HomeProblems";
import HomeSolutions from "@/sections/home/HomeSolutions";
import HomeEcosystem from "@/sections/home/HomeEcosystem";
import HomeJourneys from "@/sections/home/HomeJourneys";
import HomeAudience from "@/sections/home/HomeAudience";
import HomeProof from "@/sections/home/HomeProof";
import HomeNoTech from "@/sections/home/HomeNoTech";
import HomeMethod from "@/sections/home/HomeMethod";
import HomeOwnership from "@/sections/home/HomeOwnership";
import HomeMeasurement from "@/sections/home/HomeMeasurement";
import HomeDiagnosis from "@/sections/home/HomeDiagnosis";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import WhatsAppSticky from "@/components/ui/WhatsAppSticky";
import { homepageSEO } from "@/views/homepage/seo";

export const metadata: Metadata = {
  title: {
    absolute: homepageSEO.title,
  },
  description: homepageSEO.description,
  openGraph: homepageSEO.openGraph,
  twitter: homepageSEO.twitter,
  alternates: {
    canonical: "https://vernityweb.com.br/",
  },
};

export default function HomePage() {
  return (
    <>
      <SiteMain>
        <HomeHero />
        <HomeProblems />
        <HomeSolutions />
        <HomeEcosystem />
        <HomeJourneys />
        <HomeAudience />
        <HomeProof />
        <HomeNoTech />
        <HomeMethod />
        <HomeOwnership />
        <HomeMeasurement />
        <HomeDiagnosis />
      </SiteMain>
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

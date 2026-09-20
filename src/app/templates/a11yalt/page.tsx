import type { Metadata } from "next";
import DynamicTemplateLoader from "@/components/ui/DynamicTemplateLoader";
import SiteMain from "@/components/ui/SiteMain";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Template de acessibilidade",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${siteConfig.url}/templates/a11yalt/`,
  },
};

export default function A11yAltPage() {
  return (
    <SiteMain>
      <DynamicTemplateLoader />
    </SiteMain>
  );
}

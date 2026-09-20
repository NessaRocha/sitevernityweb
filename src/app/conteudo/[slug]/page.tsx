import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/ui/Footer";
import SiteMain from "@/components/ui/SiteMain";
import ArtigoPage from "@/sections/conteudo/ArtigoPage";
import { articles, articleUrl, getArticle } from "@/data/content/catalog";
import { articleJsonLd } from "@/lib/content-schema";
import { siteOgImagePath } from "@/lib/entity-schema";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const canonical = articleUrl(article.slug);
  const title = article.seoTitle;
  const description = article.description;
  const published = `${article.publishedAt}T12:00:00-03:00`;
  const modified = `${article.dateModified ?? article.publishedAt}T12:00:00-03:00`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Vernity Web`,
      description,
      url: canonical,
      siteName: "Vernity Web",
      locale: "pt_BR",
      type: "article",
      publishedTime: published,
      modifiedTime: modified,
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
}

export default async function ArtigoRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <SiteMain>
        <ArtigoPage article={article} />
      </SiteMain>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
      />
    </>
  );
}

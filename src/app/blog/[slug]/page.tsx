import type { Metadata } from "next";
import LegacyPathRedirect from "@/sections/conteudo/LegacyPathRedirect";
import { articles, articlePath } from "@/data/content/catalog";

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
  return {
    title: "Conteúdo",
    robots: { index: false, follow: true },
    alternates: { canonical: `https://vernityweb.com.br${articlePath(slug)}` },
  };
}

export default async function BlogArticleRedirect({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  return <LegacyPathRedirect href={articlePath(slug)} />;
}

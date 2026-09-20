import { siteConfig } from "@/data/site";
import { siteLogoPath, siteOgImagePath } from "@/lib/entity-schema";
import { articleUrl } from "@/data/content/catalog";
import type { Article } from "@/data/content/types";

const origin = siteConfig.url;

export function collectionJsonLd(name: string, description: string, url: string, slugs: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      name: "Vernity Web",
      url: origin,
    },
    hasPart: slugs.map((slug) => ({
      "@type": "BlogPosting",
      url: articleUrl(slug),
    })),
  };
}

export function articleJsonLd(article: Article) {
  const url = articleUrl(article.slug);
  const published = `${article.publishedAt}T12:00:00-03:00`;
  const modified = `${article.dateModified ?? article.publishedAt}T12:00:00-03:00`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        image: `${origin}${siteOgImagePath}`,
        datePublished: published,
        dateModified: modified,
        inLanguage: "pt-BR",
        mainEntityOfPage: url,
        isPartOf: {
          "@type": "WebSite",
          name: "Vernity Web",
          url: origin,
        },
        author: {
          "@type": "Person",
          name: "Vanessa Rocha",
          jobTitle: "Fundadora da Vernity Web",
        },
        publisher: {
          "@type": "Organization",
          name: "Vernity Web",
          url: origin,
          logo: {
            "@type": "ImageObject",
            url: `${origin}${siteLogoPath}`,
          },
        },
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${origin}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Conteúdo",
            item: `${origin}/conteudo/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: url,
          },
        ],
      },
    ],
  };
}

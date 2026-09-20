export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export type ArticleCta = {
  href: string;
  text: string;
};

export type ArticleCommercial = {
  href: string;
  label: string;
};

export type Article = {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  dateModified: string;
  readingMinutes: number;
  featured: boolean;
  featuredMain: boolean;
  relatedIds: number[];
  commercial: ArticleCommercial;
  cta: ArticleCta;
  blocks: ContentBlock[];
};

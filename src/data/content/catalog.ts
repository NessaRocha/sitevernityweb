import { siteConfig } from "@/data/site";
import catalog from "./articles.json";
import type { Article } from "./types";

export const articles = catalog.articles as Article[];

export const conteudoIndexCopy = {
  eyebrow: "Conteúdo",
  title:
    "Conteúdo para transformar presença digital em uma estrutura que trabalha pelo negócio",
  intro:
    "Explicações claras sobre sites, Google, WhatsApp, agenda, automação e acompanhamento — para profissionais e pequenos negócios tomarem decisões melhores.",
  closeTitle: "Quer entender o que faria diferença no seu negócio?",
  closeBody:
    "Conte como seus clientes encontram, chamam e agendam hoje. A conversa inicial não exige que você escolha uma ferramenta.",
  closeCta: "Falar com a Vernity",
  closeHref: "/contato/",
  description:
    "Artigos da Vernity Web sobre sites, presença no Google, WhatsApp, agenda e acompanhamento — sem prometer posição na busca nem faturamento.",
} as const;

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function articlePath(slug: string): string {
  return `/conteudo/${slug}/`;
}

export function articleUrl(slug: string): string {
  return `${siteConfig.url}${articlePath(slug)}`;
}

export function relatedArticles(article: Article): Article[] {
  return article.relatedIds
    .map((id) => articles.find((item) => item.id === id))
    .filter((item): item is Article => Boolean(item));
}

export function adjacentArticles(article: Article): {
  previous: Article | undefined;
  next: Article | undefined;
} {
  const index = articles.findIndex((item) => item.id === article.id);
  return {
    previous: index > 0 ? articles[index - 1] : undefined,
    next: index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}

export const featuredMain = articles.find((article) => article.featuredMain);
export const featuredArticles = articles.filter((article) => article.featured);
export const remainingArticles = articles.filter(
  (article) => !article.featured && !article.featuredMain,
);

export function headingId(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatPublishedDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

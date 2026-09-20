import Link from "next/link";
import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import ArtigoBody from "@/sections/conteudo/ArtigoBody";
import {
  adjacentArticles,
  articlePath,
  formatPublishedDate,
  headingId,
  relatedArticles,
} from "@/data/content/catalog";
import type { Article } from "@/data/content/types";
import styles from "./ArtigoPage.module.css";

export default function ArtigoPage({ article }: { article: Article }) {
  const headings = article.blocks.filter((block) => block.type === "h2");
  const related = relatedArticles(article);
  const { previous, next } = adjacentArticles(article);
  const first = article.blocks[0];
  const blocks =
    first?.type === "p" && first.text === article.excerpt
      ? article.blocks.slice(1)
      : article.blocks;

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <Container>
          <nav aria-label="Trilha de navegação" className={styles.crumbs}>
            <Link href="/" className="vernity-focus">
              Início
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/conteudo/" className="vernity-focus">
              Conteúdo
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{article.title}</span>
          </nav>
          <p className={styles.kicker}>{article.category}</p>
          <h1 className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-3xl">
            {article.title}
          </h1>
          <p className={styles.lede}>{article.excerpt}</p>
          <p className={styles.meta}>
            Por Vanessa Rocha · Vernity Web · {formatPublishedDate(article.publishedAt)} ·{" "}
            {article.readingMinutes} min de leitura
          </p>
        </Container>
      </header>

      <Container>
        <div className={styles.layout}>
          <div>
            <ArtigoBody blocks={blocks} />
            <div className={styles.cta}>
              <p className={styles.ctaText}>{article.cta.text}</p>
              <div className={styles.actions}>
                <CtaLink href={article.cta.href} placement={`conteudo_${article.slug}`}>
                  Falar com a Vernity
                </CtaLink>
                <CtaLink
                  href={article.commercial.href}
                  variant="secondary"
                  placement={`conteudo_${article.slug}`}
                >
                  {article.commercial.label}
                </CtaLink>
              </div>
            </div>
          </div>
          {headings.length >= 4 ? (
            <nav className={styles.toc} aria-labelledby={`sumario-${article.slug}`}>
              <p id={`sumario-${article.slug}`} className={styles.tocTitle}>
                Neste artigo
              </p>
              {headings.map((heading) =>
                heading.type === "h2" ? (
                  <a key={heading.text} href={`#${headingId(heading.text)}`} className="vernity-focus">
                    {heading.text}
                  </a>
                ) : null,
              )}
            </nav>
          ) : null}
        </div>

        <section className={styles.related} aria-labelledby={`relacionados-${article.slug}`}>
          <h2 id={`relacionados-${article.slug}`} className={styles.relatedTitle}>
            Continue lendo
          </h2>
          <ul className={styles.relatedList}>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={articlePath(item.slug)} className="vernity-focus">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <nav className={styles.pager} aria-label="Artigos anteriores e seguintes">
          {previous ? (
            <Link href={articlePath(previous.slug)} className="vernity-focus">
              Anterior: {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={articlePath(next.slug)} className="vernity-focus">
              Próximo: {next.title}
            </Link>
          ) : null}
        </nav>
        <Link href="/conteudo/" className={`${styles.back} vernity-focus`}>
          Voltar para Conteúdo
        </Link>
      </Container>
    </article>
  );
}

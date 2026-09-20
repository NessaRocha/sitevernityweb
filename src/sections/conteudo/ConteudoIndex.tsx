import Link from "next/link";
import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import {
  articlePath,
  conteudoIndexCopy as copy,
  featuredArticles,
  featuredMain,
  formatPublishedDate,
  remainingArticles,
} from "@/data/content/catalog";
import type { Article } from "@/data/content/types";
import styles from "./ConteudoIndex.module.css";

function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <Link
      href={articlePath(article.slug)}
      className={`${styles.card} ${featured ? styles.cardMain : ""} vernity-focus`}
    >
      <p className={styles.kicker}>{article.category}</p>
      <h3 className={styles.cardTitle}>{article.title}</h3>
      <p className={styles.excerpt}>{article.excerpt}</p>
      <p className={styles.meta}>
        {formatPublishedDate(article.publishedAt)} · {article.readingMinutes} min de leitura
      </p>
      <p className={styles.read}>Ler artigo</p>
    </Link>
  );
}

export default function ConteudoIndex() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="conteudo-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="conteudo-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-3xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
        </Container>
      </section>

      <Container>
        {featuredMain ? (
          <section className={styles.section} aria-labelledby="conteudo-destaque">
            <h2 id="conteudo-destaque" className={styles.sectionTitle}>
              Em destaque
            </h2>
            <div className={styles.featured}>
              <ArticleCard article={featuredMain} featured />
              <div className={styles.grid}>
                {featuredArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="conteudo-todos">
          <h2 id="conteudo-todos" className={styles.sectionTitle}>
            Todos os artigos
          </h2>
          <div className={styles.grid}>
            {remainingArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        <section className={styles.close} aria-labelledby="conteudo-cta">
          <h2 id="conteudo-cta" className={styles.closeTitle}>
            {copy.closeTitle}
          </h2>
          <p className={styles.closeBody}>{copy.closeBody}</p>
          <div className={styles.actions}>
            <CtaLink href={copy.closeHref} placement="conteudo_index">
              {copy.closeCta}
            </CtaLink>
            <CtaLink href="/agendar/" variant="secondary" placement="conteudo_index" eventName="scheduling_interest">
              Agendar conversa
            </CtaLink>
          </div>
        </section>
      </Container>
    </div>
  );
}

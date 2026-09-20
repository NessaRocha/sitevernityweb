import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { integracoesPageCopy as copy } from "@/data/integracoes";
import styles from "./IntegracoesPage.module.css";

export default function IntegracoesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="integracoes-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="integracoes-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
        </Container>
      </section>

      <Container>
        <section className={styles.block} aria-labelledby="integracoes-why-heading">
          <h2
            id="integracoes-why-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.why.title}
          </h2>
          <p className={styles.body}>{copy.why.body}</p>
        </section>

        <section className={styles.block} aria-labelledby="integracoes-examples-heading">
          <h2
            id="integracoes-examples-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.examples.title}
          </h2>
          <p className={styles.body}>{copy.examples.note}</p>
          <ul className={styles.pairs}>
            {copy.examples.pairs.map((pair) => (
              <li key={`${pair.from}-${pair.to}`} className={styles.pair}>
                <span className={styles.pairFrom}>{pair.from}</span>
                <span className={styles.pairJoin}>liga</span>
                <span className={styles.pairTo}>{pair.to}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className={styles.close}>{copy.close}</p>
        <div className={styles.actions}>
          <CtaLink href="/#diagnostico" placement="integracoes">
            {copy.ctaPrimary}
          </CtaLink>
          <CtaLink href="/automacao/" variant="secondary" placement="integracoes">
            {copy.ctaSecondary}
          </CtaLink>
        </div>
        <RelatedPages path="/integracoes/" placement="integracoes" />
      </Container>
    </div>
  );
}

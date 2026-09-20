import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { presencaNoGooglePageCopy as copy } from "@/data/presencaNoGoogle";
import styles from "./PresencaNoGooglePage.module.css";

export default function PresencaNoGooglePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="presenca-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="presenca-heading"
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
        <section className={styles.block} aria-labelledby="presenca-meaning-heading">
          <h2
            id="presenca-meaning-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.meaning.title}
          </h2>
          <p className={styles.body}>{copy.meaning.body}</p>
        </section>

        <section className={styles.block} aria-labelledby="presenca-ranking-heading">
          <h2
            id="presenca-ranking-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.ranking.title}
          </h2>
          <p className={styles.body}>{copy.ranking.body}</p>
        </section>

        <section className={styles.block} aria-labelledby="presenca-work-heading">
          <h2
            id="presenca-work-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.work.title}
          </h2>
          <p className={styles.body}>{copy.work.intro}</p>
          <ul className={styles.list}>
            {copy.work.items.map((item) => (
              <li key={item.title} className={styles.card}>
                <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                <p className={styles.body}>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className={styles.close}>{copy.close}</p>
        <div className={styles.actions}>
          <CtaLink href="/#diagnostico" placement="presenca_no_google">
            {copy.ctaPrimary}
          </CtaLink>
          <CtaLink href="/sites/" variant="secondary" placement="presenca_no_google">
            {copy.ctaSecondary}
          </CtaLink>
        </div>
        <RelatedPages path="/presenca-no-google/" placement="presenca_no_google" />
      </Container>
    </div>
  );
}

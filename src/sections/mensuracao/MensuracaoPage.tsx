import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { mensuracaoPageCopy as copy } from "@/data/mensuracao";
import styles from "./MensuracaoPage.module.css";

export default function MensuracaoPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="mensuracao-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="mensuracao-heading"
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
        <section className={styles.block} aria-labelledby="mensuracao-questions-heading">
          <h2
            id="mensuracao-questions-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.questions.title}
          </h2>
          <ul className={styles.questions}>
            {copy.questions.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="mensuracao-levels-heading">
          <h2
            id="mensuracao-levels-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.levels.title}
          </h2>
          <ol className={styles.list} aria-label="Visualização, contato e venda são coisas diferentes">
            {copy.levels.items.map((item, index) => (
              <li key={item.title} className={styles.card}>
                <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                <p className={styles.body}>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className={styles.close}>{copy.close}</p>
        <div className={styles.actions}>
          <CtaLink href="/#diagnostico" placement="mensuracao">
            {copy.ctaPrimary}
          </CtaLink>
          <CtaLink href="/agendar/" variant="secondary" placement="mensuracao" eventName="scheduling_interest">
            {copy.ctaSecondary}
          </CtaLink>
        </div>
        <RelatedPages path="/mensuracao/" placement="mensuracao" />
      </Container>
    </div>
  );
}

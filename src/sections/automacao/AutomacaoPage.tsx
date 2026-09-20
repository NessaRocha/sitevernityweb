import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { automacaoPageCopy as copy } from "@/data/automacao";
import styles from "./AutomacaoPage.module.css";

export default function AutomacaoPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="automacao-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="automacao-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
          <div className={styles.heroActions}>
            <CtaLink href="/#diagnostico" placement="automacao">
              {copy.ctaPrimary}
            </CtaLink>
            <CtaLink href="/agendar/" variant="secondary" placement="automacao" eventName="scheduling_interest">
              {copy.ctaSecondary}
            </CtaLink>
          </div>
        </Container>
      </section>

      <Container>
        <section className={styles.block} aria-labelledby="automacao-example-heading">
          <h2
            id="automacao-example-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.example.title}
          </h2>
          <p className={styles.body}>{copy.example.note}</p>
          <ol className={styles.flow} aria-label="Exemplo de percurso, não um pacote obrigatório">
            {copy.example.steps.map((step, index) => (
              <li key={step} className={styles.flowItem}>
                <span className={styles.flowIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="automacao-work-heading">
          <h2
            id="automacao-work-heading"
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

        <section className={styles.block} aria-labelledby="automacao-tech-heading">
          <h2
            id="automacao-tech-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.tech.title}
          </h2>
          <p className={styles.body}>{copy.tech.body}</p>
        </section>

        <section className={styles.block} aria-labelledby="automacao-costs-heading">
          <h2
            id="automacao-costs-heading"
            className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight"
          >
            {copy.costs.title}
          </h2>
          <p className={styles.body}>{copy.costs.body}</p>
        </section>
        <RelatedPages path="/automacao/" placement="automacao" />
      </Container>
    </div>
  );
}

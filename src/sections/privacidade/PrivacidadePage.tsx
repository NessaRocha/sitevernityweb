import Container from "@/components/ui/Container";
import RelatedPages from "@/sections/shared/RelatedPages";
import { privacidadePageCopy as copy } from "@/data/privacidade";
import styles from "./PrivacidadePage.module.css";

export default function PrivacidadePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="privacidade-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="privacidade-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
          <p className={styles.updated}>{copy.updated}</p>
        </Container>
      </section>

      <Container>
        <ol className={styles.list}>
          {copy.sections.map((section) => (
            <li key={section.title} className={styles.card}>
              <h2 className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight">
                {section.title}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))}
            </li>
          ))}
        </ol>
        <RelatedPages path="/privacidade/" placement="privacidade" />
      </Container>
    </div>
  );
}

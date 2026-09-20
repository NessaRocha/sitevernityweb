import Container from "@/components/ui/Container";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeEcosystem.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeEcosystem() {
  const { id, eyebrow, title, intro, steps } = homepageContent.ecosystem;

  return (
    <section
      id={id}
      aria-labelledby="home-ecosystem-heading"
      className="section-y bg-[#140a0a] border-t border-white/10"
    >
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <HomeReveal className="lg:col-span-5">
            <div className={`${reveal.calm} home-motion`}>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
                {eyebrow}
              </p>
              <h2
                id="home-ecosystem-heading"
                className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
              >
                {title}
              </h2>
              <p className="mt-4 text-base text-zinc-300 max-w-xl leading-relaxed">{intro}</p>
            </div>
          </HomeReveal>
          <HomeReveal className="lg:col-span-7">
            <ol className={styles.flow} aria-label="Exemplo de percurso, não um pacote obrigatório">
              {steps.map((step, index) => (
                <li key={step} className={`${styles.item} ${reveal.item} home-motion`}>
                  <div className={styles.node}>
                    <span className={`${styles.index} font-mono`} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.label}>{step}</span>
                  </div>
                  {index < steps.length - 1 ? (
                    <span className={styles.arrow} aria-hidden="true">
                      <svg viewBox="0 0 16 28" width="16" height="28" fill="none">
                        <path
                          d="M8 2v20M3 16l5 8 5-8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className={styles.caption}>Exemplo de percurso — não é um pacote obrigatório.</p>
          </HomeReveal>
        </div>
      </Container>
    </section>
  );
}

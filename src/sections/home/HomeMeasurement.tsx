import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeMeasurement.module.css";
import { homepageContent } from "@/views/homepage/data";

const stages = [
  { name: "Origem", hint: "Busca, Instagram ou um link direto — de onde a visita começa." },
  { name: "Visita", hint: "A pessoa chega ao site." },
  { name: "Páginas e ações", hint: "O que foi lido e onde houve clique." },
  { name: "Contato", hint: "WhatsApp, agenda ou outro passo combinado." },
] as const;

export default function HomeMeasurement() {
  const { eyebrow, title, intro, canShow, cannotClaim } = homepageContent.measurement;
  const principle = "Definimos o que acompanhar antes de construir.";
  const rest = intro.startsWith(principle) ? intro.slice(principle.length).trim() : intro;

  return (
    <section
      id="mensuracao"
      aria-labelledby="home-measurement-heading"
      className={`section-y ${styles.section}`}
    >
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 lg:items-start">
          <HomeReveal className="lg:col-span-5">
            <div className={`${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-measurement-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
            >
              {title}
            </h2>
            <p className={styles.principle}>{principle}</p>
            {rest ? <p className={styles.rest}>{rest}</p> : null}
            <p className={styles.note}>Não entregamos só a página. Também combinamos o que observar.</p>
            <p className={styles.more}>
              <CtaLink href="/mensuracao/" variant="secondary" placement="home_measurement">
                Como acompanhamos os números
              </CtaLink>
            </p>
            </div>
          </HomeReveal>
          <div className="lg:col-span-7">
            <HomeReveal>
              <div
                className={styles.frame}
                aria-label="Estrutura do que acompanhamos, sem dados simulados"
              >
                <div className={styles.chrome}>
                  <p className={styles.chromeLabel}>Estrutura do que acompanhamos</p>
                  <p className={styles.sources} aria-hidden="true">
                    <span className={styles.source}>Busca</span>
                    <span className={styles.source}>Instagram</span>
                    <span className={styles.source}>Direto</span>
                  </p>
                </div>
                <ol className={styles.trail}>
                  {stages.map((stage, index) => (
                    <li key={stage.name} className={styles.step}>
                      <div className={styles.rail} aria-hidden="true">
                        <span className={`${styles.dot} home-motion`} />
                        {index < stages.length - 1 ? (
                          <span className={`${styles.connector} home-motion`} />
                        ) : null}
                      </div>
                      <div className={styles.body}>
                        <p className={styles.name}>{stage.name}</p>
                        <p className={styles.hint}>{stage.hint}</p>
                        <div className={styles.bars} aria-hidden="true">
                          <span className="home-motion" />
                          <span className="home-motion" />
                          <span className="home-motion" />
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className={styles.observed}>
                  <p className={styles.observedTitle}>O que pode aparecer no acompanhamento</p>
                  <ul className={styles.observedList}>
                    {canShow.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </HomeReveal>
            <p className={styles.disclaimer}>{cannotClaim}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

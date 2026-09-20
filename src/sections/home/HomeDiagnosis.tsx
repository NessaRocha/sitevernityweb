import Container from "@/components/ui/Container";
import DiagnosisActions from "@/sections/home/DiagnosisActions";
import HomeReveal from "@/sections/home/HomeReveal";
import styles from "./HomeDiagnosis.module.css";
import { homepageContent } from "@/views/homepage/data";

const CTA_LINE =
  "M6 10 C 54 8.6, 108 12.2, 162 10.1 C 196 8.8, 218 10.4, 234 10";

export default function HomeDiagnosis() {
  const { id, eyebrow, title, body } = homepageContent.diagnosis;
  const steps = [...homepageContent.journeys.items.map((item) => item.title), "Falar com a Vernity"];

  return (
    <section
      id={id}
      aria-labelledby="home-diagnosis-heading"
      className={styles.section}
    >
      <HomeReveal className={styles.reveal}>
        <div className={styles.curveSlot} aria-hidden="true">
          <svg className={styles.curve} viewBox="0 0 1440 48" preserveAspectRatio="none">
            <path
              className={`${styles.path} home-motion`}
              d="M0 22 C 240 10, 480 36, 720 20 S 1080 8, 1440 26"
              fill="none"
              stroke="#b91c1c"
              strokeWidth="1.15"
              pathLength={1}
            />
          </svg>
        </div>
        <Container>
          <div className={styles.inner}>
            <ol className={styles.journey} aria-label="Percurso até o diagnóstico">
              {steps.map((label, index) => (
                <li key={label} className={`${styles.step} home-motion`}>
                  {index > 0 ? <span className={`${styles.seg} home-motion`} aria-hidden="true" /> : null}
                  {label}
                </li>
              ))}
            </ol>
            <p className={`${styles.eyebrow} text-xs font-semibold tracking-[0.16em] uppercase text-red-400`}>
              {eyebrow}
            </p>
            <h2
              id="home-diagnosis-heading"
              tabIndex={-1}
              className={`${styles.title} font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.85rem,4vw,3.1rem)] vernity-focus`}
            >
              {title}
            </h2>
            <p className={`${styles.body} text-base md:text-lg text-zinc-300 leading-relaxed`}>
              {body}
            </p>
            <div className={styles.leadWrap} aria-hidden="true">
              <svg
                className={styles.lead}
                viewBox="0 0 240 18"
                aria-hidden="true"
                focusable="false"
              >
                <path className={styles.circuit} d={CTA_LINE} />
                <path
                  className={`${styles.wake} home-motion`}
                  d={CTA_LINE}
                  pathLength={1}
                />
                <circle
                  className={`${styles.ledHalo} home-motion`}
                  r="3.8"
                  cx="0"
                  cy="0"
                  style={{ offsetPath: `path('${CTA_LINE}')` }}
                />
                <circle
                  className={`${styles.ledCore} home-motion`}
                  r="1.45"
                  cx="0"
                  cy="0"
                  style={{ offsetPath: `path('${CTA_LINE}')` }}
                />
              </svg>
            </div>
            <div className={styles.actions}>
              <DiagnosisActions />
            </div>
          </div>
        </Container>
      </HomeReveal>
    </section>
  );
}

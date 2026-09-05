import Container from "@/components/ui/Container";
import DiagnosisActions from "@/sections/home/DiagnosisActions";
import styles from "./HomeDiagnosis.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeDiagnosis() {
  const { id, eyebrow, title, body } = homepageContent.diagnosis;
  const steps = [...homepageContent.journeys.items.map((item) => item.title), "Falar com a Vernity"];

  return (
    <section
      id={id}
      aria-labelledby="home-diagnosis-heading"
      className={styles.section}
    >
      <svg className={styles.curve} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={styles.path}
          d="M0 28 C 220 28, 280 92, 520 86 S 860 24, 1100 48 S 1320 120, 1440 96"
          fill="none"
          stroke="#b91c1c"
          strokeWidth="1.1"
        />
      </svg>
      <Container>
        <div className={styles.inner}>
          <ol className={styles.journey} aria-label="Percurso até o diagnóstico">
            {steps.map((label, index) => (
              <li key={label}>
                {index > 0 ? <span className={styles.seg} aria-hidden="true" /> : null}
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
            className={`${styles.title} font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.85rem,4vw,3.1rem)] outline-none`}
          >
            {title}
          </h2>
          <p className={`${styles.body} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {body}
          </p>
          <div className={styles.actions}>
            <DiagnosisActions />
          </div>
        </div>
      </Container>
    </section>
  );
}

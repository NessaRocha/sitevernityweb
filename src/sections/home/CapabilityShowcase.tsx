import styles from "./CapabilityShowcase.module.css";
import { homepageContent } from "@/views/homepage/data";

function FindMark() {
  return (
    <div className={styles.find} aria-hidden="true">
      <span className={styles.searchBar}>serviço especializado</span>
      <span className={styles.hit} />
    </div>
  );
}

function ConvertMark() {
  return (
    <div className={styles.convert} aria-hidden="true">
      <span className={styles.pageLine} />
      <span className={styles.pageLineShort} />
      <span className={styles.pageCta}>Contato</span>
    </div>
  );
}

function AutomateMark() {
  return (
    <div className={styles.automate} aria-hidden="true">
      <span className={styles.node} />
      <span className={styles.pipe} />
      <span className={styles.nodeActive} />
      <span className={styles.pipe} />
      <span className={styles.node} />
    </div>
  );
}

function MeasureMark() {
  return (
    <div className={styles.measure} aria-hidden="true">
      <span className={styles.station}>Origem</span>
      <span className={styles.arrow}>→</span>
      <span className={styles.station}>Visita</span>
      <span className={styles.arrow}>→</span>
      <span className={styles.station}>Evento</span>
    </div>
  );
}

function EvolveMark() {
  return (
    <svg className={styles.evolve} viewBox="0 0 120 48" aria-hidden="true">
      <circle cx="36" cy="24" r="14" fill="none" stroke="rgba(255,255,255,0.2)" />
      <circle cx="84" cy="24" r="14" fill="none" stroke="#b91c1c" />
      <path d="M50 24 H70" stroke="#b91c1c" strokeWidth="1.2" />
    </svg>
  );
}

const marks = {
  find: FindMark,
  convert: ConvertMark,
  automate: AutomateMark,
  measure: MeasureMark,
  evolve: EvolveMark,
} as const;

export default function CapabilityShowcase() {
  const { items } = homepageContent.journeys;

  return (
    <ul className={styles.list}>
      {items.map((item) => {
        const Mark = marks[item.id as keyof typeof marks];
        return (
          <li key={item.id} className={styles.item}>
            <a
              href="#solucoes"
              data-event="solution_interest"
              data-journey={item.id}
              className={`${styles.link} vernity-focus`}
            >
              {Mark ? <Mark /> : null}
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.meaning}>{item.meaning}</p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

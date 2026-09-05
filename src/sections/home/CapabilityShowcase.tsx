import styles from "./CapabilityShowcase.module.css";
import { homepageContent } from "@/views/homepage/data";

function FindMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.findField}>
        <span className={styles.findCaret} />
        <span>serviço especializado</span>
      </div>
      <div className={styles.findResult}>
        <span className={styles.findOrigin}>Busca</span>
        <span className={styles.findTitle}>Presença preparada</span>
        <span className={styles.findUrl}>página do negócio</span>
      </div>
      <div className={styles.findPage}>
        <span className={styles.findPageBar} />
        <span className={styles.findPageBody} />
        <span className={styles.findPageCta} />
      </div>
    </div>
  );
}

function ConvertMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.convertPage}>
        <span className={styles.convertHead} />
        <span className={styles.convertSupport} />
        <span className={styles.convertCta}>Contato</span>
      </div>
      <p className={styles.trail}>
        <span>Visita</span>
        <span className={styles.trailLine} />
        <span>Ação</span>
        <span className={styles.trailLine} />
        <span className={styles.trailNow}>Contato</span>
      </p>
    </div>
  );
}

function AutomateMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <ol className={styles.flow}>
        <li>
          <span className={styles.flowDot} />
          Agendamento
        </li>
        <li>
          <span className={`${styles.flowDot} ${styles.flowDotMid}`} />
          Lembrete
        </li>
        <li>
          <span className={`${styles.flowDot} ${styles.flowDotOn}`} />
          Confirmado
        </li>
      </ol>
    </div>
  );
}

function MeasureMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <ol className={styles.eventTrail}>
        <li>
          <span />
          Origem
        </li>
        <li>
          <span />
          Visita
        </li>
        <li>
          <span />
          Contato
        </li>
        <li className={styles.eventNow}>
          <span />
          Ação
        </li>
      </ol>
      <div className={styles.bars}>
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function EvolveMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.evolvePair}>
        <div className={styles.evolvePane}>
          <span className={styles.evolveLabel}>Atual</span>
          <span className={styles.evolveBlock} />
          <span className={styles.evolveBlockShort} />
        </div>
        <span className={styles.evolveArrow} />
        <div className={`${styles.evolvePane} ${styles.evolvePaneNext}`}>
          <span className={styles.evolveLabel}>Ajuste</span>
          <span className={styles.evolveBlock} />
          <span className={styles.evolveBlockAccent} />
        </div>
      </div>
    </div>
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
          <li key={item.id} className={`${styles.item} ${styles[item.id]}`}>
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

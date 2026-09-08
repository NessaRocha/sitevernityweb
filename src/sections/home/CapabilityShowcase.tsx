import type { CSSProperties } from "react";
import HomeReveal from "@/sections/home/HomeReveal";
import styles from "./CapabilityShowcase.module.css";
import { homepageContent } from "@/views/homepage/data";

function Signal({ d }: { d: string }) {
  return (
    <svg className={styles.signal} viewBox="0 0 120 10" aria-hidden="true">
      <path className={`${styles.signalPath} home-motion`} d={d} pathLength={1} />
    </svg>
  );
}

function FindMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.findField}>
        <span className={`${styles.findCaret} home-motion`} />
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
        <span className={`${styles.findPageCta} home-motion`} />
      </div>
      <Signal d="M2 5 H36 M48 5 H74 M92 5 H118" />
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
        <span className={`${styles.trailLine} home-motion`} />
        <span>Ação</span>
        <span className={`${styles.trailLine} home-motion`} />
        <span className={styles.trailNow}>Contato</span>
      </p>
      <Signal d="M2 5 H118" />
    </div>
  );
}

function AutomateMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <ol className={styles.flow}>
        <li>
          <span className={`${styles.flowDot} home-motion`} />
          Agendamento
        </li>
        <li>
          <span className={`${styles.flowDot} ${styles.flowDotMid} home-motion`} />
          Lembrete
        </li>
        <li>
          <span className={`${styles.flowDot} ${styles.flowDotOn} home-motion`} />
          Confirmado
        </li>
      </ol>
      <Signal d="M2 5 H28 M40 5 H68 M80 5 H118" />
    </div>
  );
}

function MeasureMark() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <ol className={styles.eventTrail}>
        <li>
          <span className="home-motion" />
          Origem
        </li>
        <li>
          <span className="home-motion" />
          Visita
        </li>
        <li>
          <span className="home-motion" />
          Contato
        </li>
        <li className={styles.eventNow}>
          <span className="home-motion" />
          Ação
        </li>
      </ol>
      <div className={styles.bars}>
        <span className="home-motion" />
        <span className="home-motion" />
        <span className="home-motion" />
      </div>
      <Signal d="M2 5 H118 M40 2 V8 M80 2 V8" />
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
        <span className={`${styles.evolveArrow} home-motion`} />
        <div className={`${styles.evolvePane} ${styles.evolvePaneNext}`}>
          <span className={styles.evolveLabel}>Ajuste</span>
          <span className={styles.evolveBlock} />
          <span className={styles.evolveBlockAccent} />
        </div>
      </div>
      <Signal d="M2 5 C 32 5, 38 2, 62 5 S 96 8, 118 5" />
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
      {items.map((item, index) => {
        const Mark = marks[item.id as keyof typeof marks];
        return (
          <li
            key={item.id}
            className={`${styles.item} ${styles[item.id]}`}
            style={{ "--home-stagger": `${index * 0.11}s` } as CSSProperties}
          >
            <HomeReveal className="h-full">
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
            </HomeReveal>
          </li>
        );
      })}
    </ul>
  );
}

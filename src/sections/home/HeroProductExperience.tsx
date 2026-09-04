import styles from "./HeroProductExperience.module.css";

function Spline() {
  return (
    <svg className={styles.spline} viewBox="0 0 400 360" aria-hidden="true">
      <path
        className={styles.dash}
        d="M90 70 C 140 90, 220 110, 280 130 C 300 180, 220 210, 140 240 C 200 270, 260 290, 310 310"
        fill="none"
        stroke="#9f1239"
        strokeWidth="1.25"
        opacity="0.7"
      />
    </svg>
  );
}

function Layers() {
  return (
    <>
      <div className={`${styles.layer} ${styles.search}`}>
        <p className={styles.caption}>Descoberta</p>
        <p className={styles.field}>serviço especializado</p>
      </div>
      <div className={`${styles.layer} ${styles.site}`}>
        <p className={styles.caption}>Presença</p>
        <div className={styles.chrome} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.block} style={{ width: "78%" }} />
        <div className={styles.block} style={{ width: "54%" }} />
        <span className={styles.cta}>Contato</span>
      </div>
      <div className={`${styles.layer} ${styles.rhythm}`}>
        <p className={styles.caption}>Rotina</p>
        <div className={styles.days} aria-hidden="true">
          <span className={styles.day} />
          <span className={styles.day} />
          <span className={`${styles.day} ${styles.dayActive}`} />
          <span className={styles.day} />
          <span className={styles.day} />
          <span className={styles.day} />
          <span className={styles.day} />
        </div>
      </div>
      <div className={`${styles.layer} ${styles.events}`}>
        <p className={styles.caption}>Acompanhamento</p>
        <div className={styles.ticks} aria-hidden="true">
          <span className={styles.tick} />
          <span className={styles.tick} />
          <span className={styles.tick} />
          <span className={styles.tick} />
        </div>
        <div className={styles.labels}>
          <span>Origem</span>
          <span>Visita</span>
          <span>Contato</span>
          <span>Evento</span>
        </div>
      </div>
    </>
  );
}

export default function HeroProductExperience() {
  return (
    <div
      className={styles.stage}
      aria-hidden="true"
    >
      <Spline />
      <Layers />
    </div>
  );
}

export function HeroProductExperienceMobile() {
  return (
    <div className={styles.compact} aria-hidden="true">
      <div className={`${styles.layer} ${styles.search}`}>
        <p className={styles.caption}>Descoberta</p>
        <p className={styles.field}>serviço especializado</p>
      </div>
      <div className={`${styles.layer} ${styles.site}`}>
        <p className={styles.caption}>Presença e contato</p>
        <div className={styles.chrome}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <div className={styles.block} style={{ width: "70%" }} />
        <span className={styles.cta}>Contato</span>
      </div>
      <div className={`${styles.layer} ${styles.rhythm}`}>
        <p className={styles.caption}>Rotina e acompanhamento</p>
        <div className={styles.days}>
          <span className={styles.day} />
          <span className={`${styles.day} ${styles.dayActive}`} />
          <span className={styles.day} />
          <span className={styles.day} />
          <span className={styles.day} />
        </div>
      </div>
    </div>
  );
}

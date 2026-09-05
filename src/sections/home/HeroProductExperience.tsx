import styles from "./HeroProductExperience.module.css";

function ConnectionPath() {
  return (
    <svg className={styles.spline} viewBox="0 0 520 420" aria-hidden="true">
      <path
        className={styles.dash}
        d="M72 78 C 128 52, 188 96, 248 128 C 318 164, 392 118, 430 168 C 468 226, 360 248, 292 278 C 228 306, 268 338, 392 352"
        fill="none"
        stroke="#9f1239"
        strokeWidth="1"
      />
      <circle className={styles.node} cx="72" cy="78" r="2.2" />
      <circle className={styles.node} cx="248" cy="128" r="2.2" />
      <circle className={`${styles.node} ${styles.nodeFront}`} cx="430" cy="168" r="2.4" />
      <circle className={styles.node} cx="292" cy="278" r="2.2" />
      <circle className={styles.node} cx="392" cy="352" r="2.2" />
    </svg>
  );
}

function SearchLayer() {
  return (
    <div className={`${styles.slot} ${styles.searchSlot}`}>
      <div className={`${styles.face} ${styles.search}`}>
        <div className={styles.searchRow}>
          <svg className={styles.searchIcon} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10 10.2 L13.4 13.6" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className={styles.searchQuery}>serviço especializado</span>
        </div>
        <div className={styles.result}>
          <span className={styles.resultLine} />
          <span className={styles.resultHit} />
        </div>
      </div>
    </div>
  );
}

function WebsiteLayer() {
  return (
    <div className={`${styles.slot} ${styles.siteSlot}`}>
      <div className={`${styles.face} ${styles.site}`}>
        <div className={styles.chrome}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.address} />
        </div>
        <div className={styles.siteNav}>
          <span className={styles.navBar} />
          <span className={`${styles.navBar} ${styles.navBarShort}`} />
          <span className={`${styles.navBar} ${styles.navBarTiny}`} />
        </div>
        <div className={styles.siteHero}>
          <p className={styles.siteTitle}>Presença digital</p>
          <p className={styles.siteCopy}>O próximo passo visível.</p>
          <span className={styles.cta}>Contato</span>
        </div>
        <div className={styles.siteVisual}>
          <span className={styles.visualPane} />
          <span className={styles.visualStack}>
            <span className={styles.visualLine} />
            <span className={styles.visualLineShort} />
            <span className={styles.visualLine} />
          </span>
        </div>
        <div className={styles.siteContinue} />
      </div>
    </div>
  );
}

function ContactLayer() {
  return (
    <div className={`${styles.slot} ${styles.contactSlot}`}>
      <div className={`${styles.face} ${styles.contact}`}>
        <span className={styles.eventDot} />
        <p className={styles.eventTitle}>Contato iniciado</p>
      </div>
    </div>
  );
}

function ScheduleLayer() {
  return (
    <div className={`${styles.slot} ${styles.scheduleSlot}`}>
      <div className={`${styles.face} ${styles.schedule}`}>
        <p className={styles.eventTitle}>Agendamento confirmado</p>
        <div className={styles.days}>
          <span className={styles.dayLabel}>S</span>
          <span className={styles.dayLabel}>T</span>
          <span className={styles.dayLabel}>Q</span>
          <span className={styles.dayLabel}>Q</span>
          <span className={styles.dayLabel}>S</span>
        </div>
        <div className={styles.days}>
          <span className={styles.day} />
          <span className={styles.day} />
          <span className={`${styles.day} ${styles.dayActive}`} />
          <span className={styles.day} />
          <span className={styles.day} />
        </div>
      </div>
    </div>
  );
}

function MeasurementLayer() {
  return (
    <div className={`${styles.slot} ${styles.measureSlot}`}>
      <div className={`${styles.face} ${styles.measure}`}>
        <ol className={styles.trail}>
          <li>origem</li>
          <li>visita</li>
          <li>contato</li>
          <li>agendamento</li>
        </ol>
      </div>
    </div>
  );
}

export default function HeroProductExperience() {
  return (
    <div className={styles.canvas} aria-hidden="true">
      <div className={styles.scene}>
        <ConnectionPath />
        <SearchLayer />
        <ScheduleLayer />
        <WebsiteLayer />
        <MeasurementLayer />
        <ContactLayer />
      </div>
    </div>
  );
}

export function HeroProductExperienceMobile() {
  return (
    <div className={styles.compact} aria-hidden="true">
      <div className={`${styles.face} ${styles.search}`}>
        <div className={styles.searchRow}>
          <svg className={styles.searchIcon} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10 10.2 L13.4 13.6" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span className={styles.searchQuery}>serviço especializado</span>
        </div>
        <div className={styles.result}>
          <span className={styles.resultLine} />
          <span className={styles.resultHit} />
        </div>
      </div>
      <div className={`${styles.face} ${styles.site}`}>
        <div className={styles.chrome}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.address} />
        </div>
        <p className={styles.siteTitle}>Presença digital</p>
        <p className={styles.siteCopy}>O próximo passo visível.</p>
        <span className={styles.cta}>Contato</span>
        <div className={styles.siteVisual}>
          <span className={styles.visualPane} />
          <span className={styles.visualStack}>
            <span className={styles.visualLine} />
            <span className={styles.visualLineShort} />
          </span>
        </div>
      </div>
      <div className={styles.compactRow}>
        <div className={`${styles.face} ${styles.schedule}`}>
          <p className={styles.eventTitle}>Agendamento confirmado</p>
          <div className={styles.days}>
            <span className={styles.day} />
            <span className={`${styles.day} ${styles.dayActive}`} />
            <span className={styles.day} />
            <span className={styles.day} />
            <span className={styles.day} />
          </div>
        </div>
        <div className={`${styles.face} ${styles.contact}`}>
          <span className={styles.eventDot} />
          <p className={styles.eventTitle}>Contato iniciado</p>
        </div>
      </div>
      <div className={`${styles.face} ${styles.measure}`}>
        <ol className={styles.trail}>
          <li>origem</li>
          <li>visita</li>
          <li>contato</li>
        </ol>
      </div>
    </div>
  );
}

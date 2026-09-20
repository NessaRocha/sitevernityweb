import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import {
  googleAppointmentUrl,
  schedulePageCopy as copy,
  vernityWhatsAppFromScheduleUrl,
} from "@/data/scheduling";
import SchedulePageBeacon from "./SchedulePageBeacon";
import styles from "./AgendarPage.module.css";

const googleOpenLabel =
  "Escolher um horário (abre a agenda do Google em nova aba)";
const googleFallbackLabel =
  "Abrir agenda em nova aba (agenda do Google)";

export default function AgendarPage() {
  const googleUrl = googleAppointmentUrl("schedule_page");

  return (
    <div className={styles.page}>
      <SchedulePageBeacon />
      <section className={styles.hero} aria-labelledby="agendar-heading">
        <Container>
          <p
            className={`${styles.eyebrow} text-xs font-semibold tracking-[0.16em] uppercase text-red-400`}
          >
            {copy.eyebrow}
          </p>
          <h1
            id="agendar-heading"
            className={`${styles.title} font-sans font-semibold text-white tracking-tight leading-tight`}
          >
            {copy.title}
          </h1>
          <p className={`${styles.body} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.body}
          </p>
          <ul className={styles.topics} aria-label={copy.topicsLabel}>
            {copy.topics.map((topic) => (
              <li key={topic} className={styles.topic}>
                {topic}
              </li>
            ))}
          </ul>
          <ul className={styles.facts} aria-label="Detalhes da conversa">
            {copy.facts.map((fact) => (
              <li key={fact.label} className={styles.fact}>
                {fact.label}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.schedule} aria-labelledby="agendar-horario">
        <Container>
          <div className={styles.schedulePanel}>
            <h2
              id="agendar-horario"
              className="font-sans font-semibold text-white tracking-tight text-[clamp(1.2rem,2.4vw,1.65rem)]"
            >
              {copy.scheduleHeading}
            </h2>
            <p className="mt-3 text-base text-zinc-300 leading-relaxed">
              {copy.scheduleBody}
            </p>
            <div className={styles.ctaRow}>
              <CtaLink
                href={googleUrl}
                placement="schedule_page"
                eventName="schedule_google_open"
                external
                ariaLabel={googleOpenLabel}
                className="w-full sm:w-auto min-h-14 px-8"
              >
                {copy.primaryCta}
              </CtaLink>
              <CtaLink
                href={vernityWhatsAppFromScheduleUrl}
                variant="secondary"
                placement="schedule_page"
                eventName="whatsapp_from_schedule_click"
                external
                ariaLabel="Prefiro falar pelo WhatsApp (abre em nova aba)"
                className="w-full sm:w-auto min-h-11 px-5 text-sm font-medium text-zinc-300 border-white/15"
              >
                {copy.whatsappCta}
              </CtaLink>
            </div>
            <p className={`${styles.microcopy} text-sm text-zinc-400 leading-relaxed`}>
              {copy.confirmMicrocopy} {copy.whatsappLead}
            </p>
            <div className={styles.fallback}>
              <p className={`${styles.fallbackLead} text-sm text-zinc-400`}>
                {copy.fallbackLead}
              </p>
              <CtaLink
                href={googleUrl}
                variant="secondary"
                placement="schedule_page_fallback"
                eventName="schedule_google_open"
                external
                ariaLabel={googleFallbackLabel}
                className="min-h-11 px-5 text-sm"
              >
                {copy.fallbackCta}
              </CtaLink>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.pillars} aria-labelledby="agendar-analise">
        <Container>
          <h2
            id="agendar-analise"
            className="font-sans font-semibold text-white tracking-tight text-[clamp(1.2rem,2.4vw,1.65rem)]"
          >
            {copy.pillarsHeading}
          </h2>
          <ul className={styles.pillarList}>
            {copy.pillars.map((pillar) => (
              <li key={pillar.title} className={styles.pillar}>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={`${styles.pillarBody} text-sm text-zinc-400 leading-relaxed`}>
                  {pillar.body}
                </p>
              </li>
            ))}
          </ul>
          <RelatedPages path="/agendar/" placement="agendar" />
        </Container>
      </section>
    </div>
  );
}

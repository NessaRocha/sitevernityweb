import Container from "@/components/ui/Container";
import { contatoPageCopy as copy } from "@/data/contato";
import {
  siteNap,
  vernityGoogleBusinessUrl,
  vernityWhatsAppDiagnosticoUrl,
} from "@/data/site";
import ContatoForm from "@/sections/contato/ContatoForm";
import styles from "./ContatoPage.module.css";

export default function ContatoPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="contato-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="contato-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
          <address className={styles.nap}>
            <p>{copy.nap.lead}</p>
            <ul className={styles.napList}>
              <li>
                <a href={siteNap.phoneTel} className="vernity-focus">
                  {siteNap.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteNap.email}`} className="vernity-focus">
                  {siteNap.email}
                </a>
              </li>
              <li>
                <a
                  href={vernityWhatsAppDiagnosticoUrl}
                  className="vernity-focus"
                  rel="noopener noreferrer"
                  target="_blank"
                  data-event="click_whatsapp"
                  data-placement="contato_nap"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={vernityGoogleBusinessUrl}
                  className="vernity-focus"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Perfil no Google
                </a>
              </li>
            </ul>
          </address>
          <ContatoForm />
        </Container>
      </section>
    </div>
  );
}

import Image from "next/image";
import Container from "@/components/ui/Container";
import HomeReveal from "@/sections/home/HomeReveal";
import {
  siteConfig,
  siteNap,
  vernityGoogleBusinessUrl,
  vernityWhatsAppDiagnosticoUrl,
} from "@/data/site";
import { siteLogoPath } from "@/lib/entity-schema";
import { footerLinks } from "@/data/navigation";
import CookiePreferencesButton from "@/components/analytics/CookiePreferencesButton";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`text-white pt-16 pb-24 lg:pb-16 bg-[#180909] ${styles.footer}`}>
      <HomeReveal className={styles.reveal}>
        <svg
          className={styles.wire}
          viewBox="0 0 1200 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className={styles.dots} d="M0 6 H1200" />
          <path className={`${styles.led} home-motion`} d="M0 6 H1200" />
        </svg>
        <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={siteLogoPath}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-auto"
              />
              <span className="text-white font-semibold text-xl tracking-wide">
                Vernity Web
              </span>
            </div>
            <p className="text-zinc-300 text-base leading-relaxed max-w-sm">
              Tecnologia que trabalha pelo seu negócio.
              <br />
              De Torres/RS, com projetos digitais para todo o Brasil.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-400 mb-4">
              Navegação
            </h2>
            <ul>
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${styles.link} vernity-focus`}
                    {...(link.href === "/agendar/"
                      ? {
                          "data-event": "scheduling_interest",
                          "data-placement": "footer",
                        }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-400 mb-4">
              Contato
            </h2>
            <ul>
              <li>
                <address className={styles.nap}>
                  {siteNap.name}
                  <br />
                  {siteNap.locality}
                </address>
              </li>
              <li>
                <a href={siteNap.phoneTel} className={`${styles.link} vernity-focus`}>
                  {siteNap.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/vernityweb/"
                  className={`${styles.link} vernity-focus`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Instagram
                  <span className="sr-only"> (abre em nova janela)</span>
                </a>
              </li>
              <li>
                <a
                  href={vernityWhatsAppDiagnosticoUrl}
                  className={`${styles.link} vernity-focus`}
                  rel="noopener noreferrer"
                  target="_blank"
                  data-event="click_whatsapp"
                  data-placement="footer"
                >
                  WhatsApp
                  <span className="sr-only"> (abre em nova janela)</span>
                </a>
              </li>
              <li>
                <a
                  href={vernityGoogleBusinessUrl}
                  className={`${styles.link} vernity-focus`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Avaliações no Google
                  <span className="sr-only"> (abre em nova janela)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={`${styles.link} vernity-focus`}
                >
                  E-mail
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.credit}>
          <p className="text-center text-zinc-400 text-sm">
            © 2026 Vernity Web. Todos os direitos reservados.
          </p>
          <p className={styles.cookies}>
            <CookiePreferencesButton className={`${styles.link} vernity-focus`} />
          </p>
        </div>
        </Container>
      </HomeReveal>
    </footer>
  );
}

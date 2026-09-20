import { vernityWhatsAppDiagnosticoUrl } from "@/data/site";
import styles from "./WhatsAppSticky.module.css";

export default function WhatsAppSticky() {
  return (
    <a
      href={vernityWhatsAppDiagnosticoUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-event="click_whatsapp"
      data-placement="sticky"
      className={`${styles.fab} lg:hidden min-h-12 min-w-12 px-4 rounded-full bg-red-700 text-white text-sm font-semibold shadow-lg flex items-center justify-center vernity-focus`}
      aria-label="Falar no WhatsApp para solicitar diagnóstico. Abre em nova janela"
    >
      WhatsApp
    </a>
  );
}

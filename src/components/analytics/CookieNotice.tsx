"use client";

import {
  ANALYTICS_PREFERENCES_EVENT,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type AnalyticsConsentChoice,
} from "@/lib/analyticsConsent";
import { useEffect, useState } from "react";
import styles from "./CookieNotice.module.css";

type CookieNoticeProps = {
  onChoice: (choice: AnalyticsConsentChoice) => void;
};

export default function CookieNotice({ onChoice }: CookieNoticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = (force = false) => {
      const choice = readAnalyticsConsent();
      setVisible(force || choice === null);
    };
    sync(false);
    const onPreferences = () => sync(true);
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, onPreferences);
    return () => window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, onPreferences);
  }, []);

  if (!visible) return null;

  const choose = (choice: AnalyticsConsentChoice) => {
    writeAnalyticsConsent(choice);
    setVisible(false);
    onChoice(choice);
  };

  return (
    <aside className={styles.notice} aria-label="Cookies de estatísticas" role="region">
      <div className={styles.inner}>
        <p className={styles.text}>
          Usamos cookies de estatísticas, com sua autorização, para entender as visitas e os
          cliques no site. Você pode aceitar, recusar ou mudar sua escolha no rodapé.
        </p>
        <div className={styles.actions}>
          <button type="button" className={`${styles.button} ${styles.accept} vernity-focus`} onClick={() => choose("granted")}>
            Aceitar estatísticas
          </button>
          <button type="button" className={`${styles.button} ${styles.refuse} vernity-focus`} onClick={() => choose("denied")}>
            Recusar estatísticas
          </button>
          <a href="/privacidade/" className={`${styles.policy} vernity-focus`}>
            Política de privacidade
          </a>
        </div>
      </div>
    </aside>
  );
}

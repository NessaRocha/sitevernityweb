import { relatedPages } from "@/data/relatedPages";
import styles from "./RelatedPages.module.css";

type Props = {
  path: keyof typeof relatedPages;
  placement: string;
};

export default function RelatedPages({ path, placement }: Props) {
  const links = relatedPages[path];
  if (!links?.length) return null;

  return (
    <nav className={styles.nav} aria-labelledby={`${placement}-related-heading`}>
      <h2 id={`${placement}-related-heading`} className={styles.title}>
        Também neste site
      </h2>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`${styles.link} vernity-focus`}
              data-event="click_cta"
              data-placement={`${placement}_related`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

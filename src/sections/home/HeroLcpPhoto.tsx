import styles from "./HomeHero.module.css";

const HERO_PNG = "/assets/images/hero-motion.png";
const HERO_WEBP = "/assets/images/hero-motion.webp";
const HERO_WEBP_MOBILE = "/assets/images/hero-motion-960.webp";

/** LCP da Home: descoberto no HTML, sem next/image (export estático unoptimized). */
export default function HeroLcpPhoto() {
  return (
    <picture className={styles.photoWrap}>
      <source
        media="(max-width: 1023px)"
        srcSet={HERO_WEBP_MOBILE}
        type="image/webp"
      />
      <source srcSet={HERO_WEBP} type="image/webp" />
      <img
        src={HERO_PNG}
        alt=""
        width={1536}
        height={1024}
        decoding="async"
        fetchPriority="high"
        className={`${styles.photo} hero-motion`}
      />
    </picture>
  );
}

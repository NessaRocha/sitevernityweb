import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HeroLcpPhoto from "@/sections/home/HeroLcpPhoto";
import HeroMotionVisual from "@/sections/home/HeroMotionVisual";
import { homepageContent } from "@/views/homepage/data";
import styles from "./HomeHero.module.css";

export default function HomeHero() {
  const { primaryCta, secondaryCta, supporting } = homepageContent.hero;

  return (
    <section
      id="hero"
      aria-labelledby="home-hero-heading"
      className={styles.hero}
      data-hero-identity="tecnologia-em-movimento"
    >
      <Container>
        <div className={styles.stage}>
          <div className={styles.copy}>
            <p className={`${styles.eyebrow} ${styles.enter} ${styles.enterEyebrow} hero-enter`}>
              VERNITY WEB
            </p>
            <h1
              id="home-hero-heading"
              className={`${styles.title} ${styles.enter} ${styles.enterTitle} hero-enter`}
            >
              <span className={styles.line}>Tecnologia que trabalha</span>
              <span className={styles.line}>
                pelo <span className={styles.accent}>seu negócio.</span>
              </span>
            </h1>
            <p className={`${styles.support} ${styles.enter} ${styles.enterSupport} hero-enter`}>
              {supporting}
            </p>
            <div className={`${styles.actions} ${styles.enter} ${styles.enterActions} hero-enter`}>
              <CtaLink href={primaryCta.href} placement={primaryCta.placement} className="w-full sm:w-auto">
                {primaryCta.label}
              </CtaLink>
              <CtaLink
                href={secondaryCta.href}
                variant="secondary"
                placement={secondaryCta.placement}
                className="w-full sm:w-auto"
              >
                {secondaryCta.label}
              </CtaLink>
            </div>
          </div>
          <HeroMotionVisual>
            <HeroLcpPhoto />
          </HeroMotionVisual>
        </div>
      </Container>
    </section>
  );
}

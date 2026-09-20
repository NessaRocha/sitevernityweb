import Container from "@/components/ui/Container";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeOwnership.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeOwnership() {
  const { id, eyebrow, title, paragraphs, close } = homepageContent.ownership;

  return (
    <section
      id={id}
      aria-labelledby="home-ownership-heading"
      className="section-y bg-[#110909] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`${styles.block} ${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-ownership-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
            >
              {title}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.copy}>
                {paragraph}
              </p>
            ))}
            <p className={styles.close}>{close}</p>
          </div>
        </HomeReveal>
      </Container>
    </section>
  );
}

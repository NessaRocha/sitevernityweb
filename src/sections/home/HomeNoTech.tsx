import Container from "@/components/ui/Container";
import NeedInterestControls from "@/sections/home/NeedInterestControls";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeNoTech.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeNoTech() {
  const { id, eyebrow, title, intro, examples } = homepageContent.noTech;

  return (
    <section
      id={id}
      aria-labelledby="home-notech-heading"
      className="section-y bg-[#110909] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`max-w-2xl ${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-notech-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">{intro}</p>
            <ul className={styles.quotes} aria-label="Exemplos de como começar pela conversa">
              {examples.map((example) => (
                <li key={example} className={styles.quote}>
                  {example}
                </li>
              ))}
            </ul>
          </div>
        </HomeReveal>
        <div className="mt-12">
          <NeedInterestControls />
        </div>
      </Container>
    </section>
  );
}

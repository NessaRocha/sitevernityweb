import Container from "@/components/ui/Container";
import NeedInterestControls from "@/sections/home/NeedInterestControls";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeSolutions.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeSolutions() {
  const { id, eyebrow, title, intro, levels } = homepageContent.solutions;

  return (
    <section
      id={id}
      aria-labelledby="home-solutions-heading"
      className="section-y bg-[#110909] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-solutions-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)] max-w-2xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-zinc-300 max-w-xl leading-relaxed">{intro}</p>
          </div>
        </HomeReveal>

        <HomeReveal>
          <div className="mt-12 space-y-3">
            {levels.map((level, index) => (
              <article
                key={level.title}
                className={`${styles.card} ${styles.rise} home-motion`}
                style={{ marginLeft: index === 0 ? 0 : `${Math.min(index, 2) * 0.75}rem` }}
              >
                <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-white font-semibold text-lg mb-2">{level.title}</h3>
                <p className="text-zinc-300 text-sm leading-relaxed max-w-2xl">{level.body}</p>
              </article>
            ))}
          </div>
        </HomeReveal>

        <div className="mt-14">
          <NeedInterestControls />
        </div>
      </Container>
    </section>
  );
}

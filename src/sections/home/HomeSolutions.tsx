import Container from "@/components/ui/Container";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "./HomeSolutions.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeSolutions() {
  const { id, eyebrow, title, intro, offers } = homepageContent.solutions;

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
            {offers.map((offer, index) => (
              <article
                key={offer.title}
                className={`${styles.card} ${styles.rise} home-motion`}
              >
                <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-white font-semibold text-lg mb-2">{offer.title}</h3>
                <p className="text-zinc-300 text-sm leading-relaxed max-w-2xl">{offer.body}</p>
                {"note" in offer && offer.note ? (
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-2xl">{offer.note}</p>
                ) : null}
                {"points" in offer && offer.points ? (
                  <ul className={styles.points}>
                    {offer.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                {"href" in offer && offer.href && "linkLabel" in offer && offer.linkLabel ? (
                  <p className={styles.more}>
                    <a
                      href={offer.href}
                      className="vernity-focus inline-flex items-center min-h-11 text-sm font-semibold text-white underline-offset-4 hover:underline"
                      data-event="click_cta"
                      data-placement="home_solutions"
                    >
                      {offer.linkLabel}
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </HomeReveal>
      </Container>
    </section>
  );
}

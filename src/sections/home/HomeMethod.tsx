import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HomeReveal from "@/sections/home/HomeReveal";
import styles from "./homeReveal.module.css";
import method from "./HomeMethod.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeMethod() {
  const { id, eyebrow, title, steps } = homepageContent.method;

  return (
    <section
      id={id}
      aria-labelledby="home-method-heading"
      className="section-y bg-[#140a0a] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`${styles.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-method-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)] max-w-2xl"
            >
              {title}
            </h2>
          </div>
        </HomeReveal>
        <HomeReveal>
          <ol className="mt-12 relative md:grid md:grid-cols-5 md:gap-0">
            <span
              className="hidden md:block absolute top-3 left-0 right-0 h-px bg-white/15"
              aria-hidden="true"
            />
            {steps.map((step, index) => (
              <li key={step.title} className={`${styles.item} home-motion relative pb-8 md:pb-0 md:pr-4`}>
                <span className={`${method.node} home-motion`} aria-hidden="true" />
                <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </HomeReveal>
        <div className="mt-10">
          <CtaLink href="/como-trabalhamos/" variant="secondary" placement="home_method">
            Ver como trabalhamos
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}

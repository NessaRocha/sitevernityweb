import Container from "@/components/ui/Container";
import HomeReveal from "@/sections/home/HomeReveal";
import styles from "./homeReveal.module.css";
import audience from "./HomeAudience.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeAudience() {
  const { eyebrow, title, body, specialties, reach, aside } = homepageContent.audience;

  return (
    <section
      id="para-quem"
      aria-labelledby="home-audience-heading"
      className="section-y bg-[#110909] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className={`lg:col-span-6 ${styles.calm} home-motion`}>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
                {eyebrow}
              </p>
              <h2
                id="home-audience-heading"
                className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
              >
                {title}
              </h2>
              <p className="mt-6 text-zinc-300 leading-relaxed max-w-xl">{body}</p>
              <p className="mt-4 text-zinc-300 leading-relaxed">{reach}</p>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-md">{aside}</p>
            </div>
            <ul
              className="lg:col-span-6 lg:pt-4 columns-1 sm:columns-2 gap-x-10"
              aria-label="Exemplos de contextos, não uma lista fechada"
            >
              {specialties.map((name) => (
                <li
                  key={name}
                  className={`${styles.calm} ${audience.specialty} home-motion text-white text-lg sm:text-xl font-medium py-2 border-b border-white/10 break-inside-avoid`}
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </HomeReveal>
      </Container>
    </section>
  );
}

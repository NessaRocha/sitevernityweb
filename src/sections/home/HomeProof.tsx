import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "@/sections/projetos/ProjetosPage.module.css";
import { homepageContent } from "@/views/homepage/data";
import { publishedProjects } from "@/data/projects";

export default function HomeProof() {
  const { id, eyebrow, title, body, note } = homepageContent.proof;

  return (
    <section
      id={id}
      aria-labelledby="home-proof-heading"
      className="section-y bg-[#140a0a] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`max-w-2xl ${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-proof-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">{body}</p>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{note}</p>
          </div>
        </HomeReveal>

        <HomeReveal>
          <ul className={styles.homeList}>
            {publishedProjects.map((project) => (
              <li key={project.id}>
                <a
                  href={`/projetos/#${project.id}`}
                  className={`${styles.homeCard} vernity-focus`}
                  data-event="click_cta"
                  data-placement="home_proof"
                >
                  <h3 className={styles.homeName}>{project.name}</h3>
                  <p className={styles.homeSummary}>{project.summary}</p>
                  <p className={styles.homeMore}>Ver o caso</p>
                </a>
              </li>
            ))}
          </ul>
        </HomeReveal>

        <div className="mt-8">
          <CtaLink href="/projetos/" placement="home_proof" variant="secondary">
            Ver os projetos
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}

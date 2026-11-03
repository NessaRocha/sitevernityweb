import Image from "next/image";
import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import styles from "@/sections/projetos/ProjetosPage.module.css";
import { homepageContent } from "@/views/homepage/data";
import { homepageProjects } from "@/data/projects";

export default function HomeProof() {
  const { id, eyebrow, title, body } = homepageContent.proof;

  return (
    <section
      id={id}
      aria-labelledby="home-proof-heading"
      className="section-y bg-[#140a0a] border-t border-white/10 scroll-mt-24"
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
          </div>
        </HomeReveal>

        <HomeReveal>
          <ul className={styles.homeList}>
            {homepageProjects.map((project) => (
              <li key={project.id} className={styles.homeItem}>
                <article className={styles.homeCard}>
                  <div className={styles.homeShot}>
                    <Image
                      src={project.preview.src}
                      alt={project.preview.alt}
                      width={project.preview.width}
                      height={project.preview.height}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                    />
                  </div>
                  <div className={styles.homeBody}>
                    <p className={styles.homeCategory}>{project.category}</p>
                    <h3 className={styles.homeName}>{project.cardName}</h3>
                    <p className={styles.homeSummary}>{project.cardDescription}</p>
                    <div className={styles.homeCtaWrap}>
                      <CtaLink
                        href={project.href}
                        placement={`home_proof_${project.id}`}
                        variant="secondary"
                        external
                        className={styles.homeCta}
                        ariaLabel={`Conhecer o site de ${project.cardName}`}
                      >
                        Conhecer o site
                      </CtaLink>
                    </div>
                  </div>
                </article>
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

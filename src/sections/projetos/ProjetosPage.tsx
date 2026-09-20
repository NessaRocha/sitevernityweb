import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { publishedProjects, projectsPageCopy as copy } from "@/data/projects";
import styles from "./ProjetosPage.module.css";

export default function ProjetosPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="projetos-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="projetos-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
          <p className={styles.note}>{copy.structureNote}</p>
        </Container>
      </section>

      <Container>
        <ol className={styles.list}>
          {publishedProjects.map((project, index) => (
            <li key={project.id} id={project.id} className={styles.card}>
              <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight">
                {project.name}
              </h2>
              <p className={styles.summary}>{project.summary}</p>
              <div className={styles.block}>
                <h3>Desafio</h3>
                <p>{project.challenge}</p>
              </div>
              <div className={styles.block}>
                <h3>Solução</h3>
                <p>{project.solution}</p>
              </div>
              <div className={styles.block}>
                <h3>O que foi implementado</h3>
                <ul>
                  {project.implemented.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {project.inProgress ? (
                <div className={styles.block}>
                  <h3>Em implementação</h3>
                  <ul>
                    {project.inProgress.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <p className={styles.result}>Resultado: {project.result}</p>
              {project.resultNote ? <p className={styles.future}>{project.resultNote}</p> : null}
              <div className={styles.actions}>
                <CtaLink
                  href={project.href}
                  placement={`projetos_${project.id}`}
                  external
                  ariaLabel={`Abrir o site de ${project.name} em nova aba`}
                >
                  {copy.visitLabel}
                </CtaLink>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.pageActions}>
          <CtaLink href="/contato/" placement="projetos">
            Falar com a Vernity
          </CtaLink>
        </div>
        <RelatedPages path="/projetos/" placement="projetos" />
      </Container>
    </div>
  );
}

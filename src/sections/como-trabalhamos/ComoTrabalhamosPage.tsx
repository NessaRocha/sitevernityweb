import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import RelatedPages from "@/sections/shared/RelatedPages";
import { methodPageCopy as copy, methodSteps } from "@/data/method";
import styles from "./ComoTrabalhamosPage.module.css";

export default function ComoTrabalhamosPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="como-heading">
        <Container>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400">
            {copy.eyebrow}
          </p>
          <h1
            id="como-heading"
            className="mt-3 font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.7rem,3.4vw,2.55rem)] max-w-2xl"
          >
            {copy.title}
          </h1>
          <p className={`${styles.intro} text-base md:text-lg text-zinc-300 leading-relaxed`}>
            {copy.intro}
          </p>
        </Container>
      </section>

      <Container>
        <ol className={styles.list}>
          {methodSteps.map((step, index) => (
            <li key={step.title} className={styles.card}>
              <p className="text-red-400 font-mono text-xs tracking-widest mb-2">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-sans font-semibold text-white text-[clamp(1.25rem,2.2vw,1.65rem)] tracking-tight">
                {step.title}
              </h2>
              <p className={styles.body}>{step.body}</p>
            </li>
          ))}
        </ol>
        <p className={styles.close}>
          <a href="/mensuracao/" className="vernity-focus underline underline-offset-4 text-red-200 hover:text-white">
            Acompanhar visitas, origem e contatos
          </a>{" "}
          faz parte do combinado, quando o projeto incluir isso. Não tratamos acesso como venda.
        </p>
        <div className={styles.actions}>
          <CtaLink href="/#diagnostico" placement="como_trabalhamos">
            Falar com a Vernity
          </CtaLink>
          <CtaLink href="/agendar/" variant="secondary" placement="como_trabalhamos" eventName="scheduling_interest">
            Agendar conversa
          </CtaLink>
        </div>
        <RelatedPages path="/como-trabalhamos/" placement="como_trabalhamos" />
      </Container>
    </div>
  );
}

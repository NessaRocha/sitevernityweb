import Container from "@/components/ui/Container";
import { homepageContent } from "@/views/homepage/data";

export default function HomeMeasurement() {
  const { eyebrow, title, intro, canShow, cannotClaim } = homepageContent.measurement;

  return (
    <section
      id="mensuracao"
      aria-labelledby="home-measurement-heading"
      className="section-y bg-[#140a0a] border-t border-white/10"
    >
      <Container>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-measurement-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)]"
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">{intro}</p>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Construímos já sabendo o que precisa ser medido. Abaixo, a estrutura — sem números de exemplo.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div
              className="border border-white/12 bg-[#161010] p-6 md:p-8"
              aria-label="Estrutura do que pode ser acompanhado, sem dados simulados"
            >
              <ol className="space-y-0">
                {canShow.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-white/10 py-3 last:border-b-0"
                  >
                    <span className="font-mono text-xs text-red-400 w-8">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-zinc-100 text-sm">{item}</span>
                    <span
                      className="ml-auto h-px flex-1 max-w-24 bg-white/15"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-6 text-zinc-400 text-sm leading-relaxed">{cannotClaim}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

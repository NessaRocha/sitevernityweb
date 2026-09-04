import Container from "@/components/ui/Container";
import DiagnosisActions from "@/sections/home/DiagnosisActions";
import { homepageContent } from "@/views/homepage/data";

export default function HomeDiagnosis() {
  const { id, eyebrow, title, body } = homepageContent.diagnosis;

  return (
    <section
      id={id}
      aria-labelledby="home-diagnosis-heading"
      className="border-t border-white/10 bg-[#180909] pb-24 lg:pb-28"
    >
      <Container>
        <div className="py-16 md:py-24 lg:py-28 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-4">
            {eyebrow}
          </p>
          <h2
            id="home-diagnosis-heading"
            tabIndex={-1}
            className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.85rem,4vw,3.1rem)] outline-none"
          >
            {title}
          </h2>
          <p className="mt-6 text-base md:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            {body}
          </p>
          <div className="mt-10">
            <DiagnosisActions />
          </div>
        </div>
      </Container>
    </section>
  );
}

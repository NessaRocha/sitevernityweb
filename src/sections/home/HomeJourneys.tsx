import Container from "@/components/ui/Container";
import CapabilityShowcase from "@/sections/home/CapabilityShowcase";
import HomeReveal from "@/sections/home/HomeReveal";
import reveal from "./homeReveal.module.css";
import { homepageContent } from "@/views/homepage/data";

export default function HomeJourneys() {
  const { eyebrow, title, intro } = homepageContent.journeys;

  return (
    <section
      id="pilares"
      aria-labelledby="home-journeys-heading"
      className="section-y bg-[#110909] border-t border-white/10"
    >
      <Container>
        <HomeReveal>
          <div className={`${reveal.calm} home-motion`}>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
              {eyebrow}
            </p>
            <h2
              id="home-journeys-heading"
              className="font-sans font-semibold text-white tracking-tight leading-tight text-[clamp(1.45rem,2.6vw,2.15rem)] max-w-2xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-base text-zinc-300 max-w-xl leading-relaxed">{intro}</p>
          </div>
        </HomeReveal>
        <div className="mt-14 md:mt-16">
          <CapabilityShowcase />
        </div>
      </Container>
    </section>
  );
}

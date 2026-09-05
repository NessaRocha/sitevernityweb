import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HeroProductExperience, {
  HeroProductExperienceMobile,
} from "@/sections/home/HeroProductExperience";
import { homepageContent } from "@/views/homepage/data";

export default function HomeHero() {
  const { h1, supporting, primaryCta, secondaryCta } = homepageContent.hero;

  return (
    <section
      id="hero"
      aria-labelledby="home-hero-heading"
      className="relative overflow-x-hidden bg-[#110909] border-b border-white/10"
    >
      <p className="sr-only">
        Ilustração da jornada digital: ser encontrado, visita, contato, rotina e
        acompanhamento — demonstração visual, não um software da Vernity.
      </p>
      <Container>
        <div className="grid lg:grid-cols-12 lg:gap-8 lg:items-center min-h-[calc(100svh-5.5rem)] py-14 md:py-16">
          <div className="lg:col-span-5 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red-400 mb-4">
              Vernity Web
            </p>
            <h1
              id="home-hero-heading"
              className="font-sans font-semibold tracking-tight text-white leading-[1.12] text-[clamp(1.75rem,4.2vw,3.4rem)]"
            >
              {h1}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
              {supporting}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <CtaLink href={primaryCta.href} placement={primaryCta.placement} className="w-full sm:w-auto">
                {primaryCta.label}
              </CtaLink>
              <CtaLink
                href={secondaryCta.href}
                variant="secondary"
                placement={secondaryCta.placement}
                className="w-full sm:w-auto"
              >
                {secondaryCta.label}
              </CtaLink>
            </div>
          </div>
          <div className="hidden lg:flex lg:col-span-7 justify-end pt-2 w-full">
            <HeroProductExperience />
          </div>
          <div className="lg:hidden mt-12 max-w-md pb-16">
            <HeroProductExperienceMobile />
          </div>
        </div>
      </Container>
    </section>
  );
}

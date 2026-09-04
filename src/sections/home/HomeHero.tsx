import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import HeroFlowMark from "@/sections/home/HeroFlowMark";
import { homepageContent } from "@/views/homepage/data";

export default function HomeHero() {
  const { h1, supporting, primaryCta, secondaryCta } = homepageContent.hero;

  return (
    <section
      id="hero"
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-[#110909] border-b border-white/5"
    >
      <Container>
        <div className="grid lg:grid-cols-12 lg:gap-10 lg:items-center min-h-[calc(100svh-5.5rem)] py-16 md:py-20">
          <div className="lg:col-span-7 max-w-2xl">
            <h1
              id="home-hero-heading"
              className="font-sans font-semibold tracking-tight text-white text-[1.75rem] leading-tight sm:text-4xl md:text-5xl lg:text-[3.1rem] lg:leading-[1.12]"
            >
              {h1}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              {supporting}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <CtaLink
                href={primaryCta.href}
                placement={primaryCta.placement}
                className="w-full sm:w-auto"
              >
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
          <div className="hidden lg:flex lg:col-span-5 justify-end pt-4">
            <HeroFlowMark />
          </div>
          <div className="lg:hidden mt-12 max-w-sm opacity-90">
            <HeroFlowMark />
          </div>
        </div>
      </Container>
    </section>
  );
}

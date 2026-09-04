import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import { homepageContent } from "@/views/homepage/data";

export default function HomeHero() {
  const { h1, supporting, primaryCta, secondaryCta } = homepageContent.hero;

  return (
    <section
      id="hero"
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-[#110909]"
    >
      <Container>
        <div className="flex min-h-[calc(100svh-5.5rem)] flex-col justify-center py-16 md:py-24 max-w-3xl">
          <h1
            id="home-hero-heading"
            className="font-sans font-semibold tracking-tight text-white text-[1.75rem] leading-tight sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {h1}
          </h1>
          <p className="mt-6 text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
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
      </Container>
    </section>
  );
}

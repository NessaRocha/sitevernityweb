import Section from "@/components/ui/Section";
import CtaLink from "@/components/ui/CtaLink";
import { homepageContent } from "@/views/homepage/data";

export default function HomeDiagnosis() {
  const { id, eyebrow, title, body, primaryCta, secondaryCta } =
    homepageContent.diagnosis;

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      titleId="home-diagnosis-heading"
      intro={body}
      className="bg-[#110909] pb-24 lg:pb-0"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <CtaLink
          href={primaryCta.href}
          placement={primaryCta.placement}
          eventName="click_whatsapp"
          external={primaryCta.external}
        >
          {primaryCta.label}
        </CtaLink>
        <CtaLink
          href={secondaryCta.href}
          variant="secondary"
          placement={secondaryCta.placement}
        >
          {secondaryCta.label}
        </CtaLink>
      </div>
    </Section>
  );
}

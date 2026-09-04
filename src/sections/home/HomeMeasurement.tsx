import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeMeasurement() {
  const { eyebrow, title, intro, canShow, cannotClaim } = homepageContent.measurement;

  return (
    <Section
      id="mensuracao"
      eyebrow={eyebrow}
      title={title}
      titleId="home-measurement-heading"
      intro={intro}
      layout="split"
      className="bg-[#140a0a] border-t border-white/5"
    >
      <ul className="space-y-3 mb-8">
        {canShow.map((item) => (
          <li
            key={item}
            className="text-sm text-zinc-100 border-b border-white/10 pb-3 last:border-b-0"
          >
            {item}
          </li>
        ))}
      </ul>
      <p className="text-zinc-400 text-sm leading-relaxed">{cannotClaim}</p>
    </Section>
  );
}

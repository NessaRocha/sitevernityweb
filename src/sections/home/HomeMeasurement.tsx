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
      className="bg-[#140a0a] border-t border-white/5"
    >
      <ul className="flex flex-wrap gap-2 mb-8">
        {canShow.map((item) => (
          <li
            key={item}
            className="text-sm text-white bg-white/5 border border-white/10 px-3 py-1.5 rounded-md"
          >
            {item}
          </li>
        ))}
      </ul>
      <p className="text-zinc-400 text-sm md:text-base max-w-2xl leading-relaxed">
        {cannotClaim}
      </p>
    </Section>
  );
}

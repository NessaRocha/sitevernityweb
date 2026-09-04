import Section from "@/components/ui/Section";
import NeedInterestControls from "@/sections/home/NeedInterestControls";
import { homepageContent } from "@/views/homepage/data";

export default function HomeSolutions() {
  const { id, eyebrow, title, intro, levels } = homepageContent.solutions;

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      titleId="home-solutions-heading"
      intro={intro}
      className="bg-[#110909] border-t border-white/5"
    >
      <div className="grid gap-px bg-white/10 lg:grid-cols-3 mb-12">
        {levels.map((level) => (
          <article key={level.title} className="bg-[#110909] p-6 md:p-8">
            <h3 className="text-white font-semibold text-lg mb-3">{level.title}</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{level.body}</p>
          </article>
        ))}
      </div>
      <NeedInterestControls />
    </Section>
  );
}

import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeProblems() {
  const { eyebrow, title, intro, items } = homepageContent.problems;

  return (
    <Section
      id="problemas"
      eyebrow={eyebrow}
      title={title}
      titleId="home-problems-heading"
      intro={intro}
      layout="split"
      className="bg-[#140a0a]"
    >
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={item} className="text-zinc-200 text-base leading-relaxed">
            <span className="block font-mono text-red-400/80 text-xs tracking-widest mb-2">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}

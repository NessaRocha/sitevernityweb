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
      className="bg-[#140a0a] border-t border-white/5"
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-zinc-200 text-base leading-relaxed"
          >
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

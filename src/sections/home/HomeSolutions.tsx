import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeSolutions() {
  const { id, eyebrow, title, intro, levels, needs } = homepageContent.solutions;

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      titleId="home-solutions-heading"
      intro={intro}
      className="bg-[#110909]"
    >
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        {levels.map((level, index) => (
          <article
            key={level.title}
            className={
              index === 1
                ? "lg:-mt-1 border border-red-800/60 bg-[#1a0c0c] p-6 rounded-md"
                : "border-t border-white/15 pt-5"
            }
          >
            <h3 className="text-white font-semibold text-lg mb-2">{level.title}</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{level.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-12">
        <p className="text-sm text-zinc-400 mb-4">Por onde começar</p>
        <ul className="flex flex-col sm:flex-wrap sm:flex-row gap-2">
          {needs.map((need) => (
            <li key={need.id}>
              <a
                href="#diagnostico"
                data-event="product_interest"
                data-need={need.id}
                data-placement="solutions"
                className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-100 hover:border-red-600 hover:text-white vernity-focus"
              >
                {need.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

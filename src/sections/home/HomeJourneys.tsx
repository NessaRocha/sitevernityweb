import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeJourneys() {
  const { eyebrow, title, intro, items } = homepageContent.journeys;

  return (
    <Section
      id="pilares"
      eyebrow={eyebrow}
      title={title}
      titleId="home-journeys-heading"
      intro={intro}
      className="bg-[#140a0a] border-t border-white/5"
    >
      <ol className="hidden md:grid md:grid-cols-5 md:gap-0">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="relative px-4 first:pl-0 last:pr-0 border-l border-white/10 first:border-l-0"
          >
            <p className="text-red-400 font-mono text-xs tracking-widest mb-4">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="text-white text-lg font-semibold mb-2">
              <a
                href="#solucoes"
                data-event="solution_interest"
                data-journey={item.id}
                className="vernity-focus rounded-sm hover:text-red-400"
              >
                {item.title}
              </a>
            </h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{item.meaning}</p>
          </li>
        ))}
      </ol>

      <div className="md:hidden space-y-2">
        {items.map((item, index) => (
          <details
            key={item.id}
            className="group border border-white/10 rounded-md bg-[#110909]"
            data-event="solution_interest"
            data-journey={item.id}
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 px-4 py-3 min-h-11 vernity-focus rounded-md text-white font-medium">
              <span>
                <span className="text-red-400 font-mono text-xs mr-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.title}
              </span>
              <span className="text-zinc-400 text-sm group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 pt-1 text-zinc-300 text-sm leading-relaxed">
              {item.meaning}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}

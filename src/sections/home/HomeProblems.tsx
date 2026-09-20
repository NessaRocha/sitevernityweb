import Section from "@/components/ui/Section";
import HomeReveal from "@/sections/home/HomeReveal";
import styles from "./homeReveal.module.css";
import { homepageContent } from "@/views/homepage/data";

const cuts = [
  "M1 4 H18 M26 4 H34",
  "M1 4 H10 M16 4 H28",
  "M1 4 H22 M30 4 38 4",
  "M1 4 H8 M14 4 H20 M28 4 H36",
  "M1 4 H16 M24 4 H30",
  "M1 4 H12 M20 4 H36",
];

export default function HomeProblems() {
  const { eyebrow, title, intro, items, close } = homepageContent.problems;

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
      <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2">
        {items.map((item, index) => (
          <HomeReveal
            as="li"
            key={item}
            className={`${styles.item} home-motion text-zinc-200 text-base leading-relaxed`}
          >
            <svg className={styles.cut} viewBox="0 0 40 8" aria-hidden="true">
              <path
                className={`${styles.cutPath} home-motion`}
                d={cuts[index % cuts.length]}
                pathLength={1}
              />
            </svg>
            <span className="block font-mono text-red-400/80 text-xs tracking-widest mb-2">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </HomeReveal>
        ))}
      </ul>
      <HomeReveal>
        <p className="mt-8 text-base md:text-lg text-white font-medium leading-relaxed">
          {close}
        </p>
      </HomeReveal>
    </Section>
  );
}

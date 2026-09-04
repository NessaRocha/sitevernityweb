import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeMethod() {
  const { id, eyebrow, title, steps } = homepageContent.method;

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      titleId="home-method-heading"
      className="bg-[#140a0a] border-t border-white/5"
    >
      <ol className="space-y-8 md:space-y-0 md:grid md:grid-cols-5 md:gap-6">
        {steps.map((step, index) => (
          <li key={step.title}>
            <p className="text-red-400 font-mono text-xs tracking-widest mb-3">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="text-white font-semibold mb-2">{step.title}</h3>
            <p className="text-zinc-300 text-sm leading-relaxed">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

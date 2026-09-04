import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeAudience() {
  const { eyebrow, title, intro } = homepageContent.audience;

  return (
    <Section
      id="para-quem"
      eyebrow={eyebrow}
      title={title}
      titleId="home-audience-heading"
      intro={intro}
      layout="split"
      className="bg-[#110909] border-t border-white/5"
    >
      <p className="text-zinc-300 text-base leading-relaxed max-w-md lg:pt-2">
        A marca permanece ampla. Esses contextos são prioridade de conversa — não um recorte exclusivo de saúde nem um limite de quem pode ser atendido.
      </p>
    </Section>
  );
}

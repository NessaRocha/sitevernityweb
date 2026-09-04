import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeProof() {
  const { eyebrow, title, body } = homepageContent.proof;

  return (
    <Section
      id="prova"
      eyebrow={eyebrow}
      title={title}
      titleId="home-proof-heading"
      intro={body}
      className="bg-[#110909] border-t border-white/5"
    />
  );
}

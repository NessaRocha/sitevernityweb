import Section from "@/components/ui/Section";
import DiagnosisActions from "@/sections/home/DiagnosisActions";
import { homepageContent } from "@/views/homepage/data";

export default function HomeDiagnosis() {
  const { id, eyebrow, title, body } = homepageContent.diagnosis;

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      titleId="home-diagnosis-heading"
      intro={body}
      titleFocusable
      className="bg-[#110909] border-t border-white/5 pb-24 lg:pb-28"
    >
      <DiagnosisActions />
    </Section>
  );
}

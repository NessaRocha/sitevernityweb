import Section from "@/components/ui/Section";
import { homepageContent } from "@/views/homepage/data";

export default function HomeAudience() {
  const { eyebrow, title, intro, profiles } = homepageContent.audience;

  return (
    <Section
      id="para-quem"
      eyebrow={eyebrow}
      title={title}
      titleId="home-audience-heading"
      intro={intro}
      className="bg-[#110909]"
    >
      <ul className="flex flex-wrap gap-2.5">
        {profiles.map((profile) => (
          <li
            key={profile}
            className="text-sm text-zinc-100 border border-white/15 rounded-full px-4 py-2"
          >
            {profile}
          </li>
        ))}
      </ul>
    </Section>
  );
}

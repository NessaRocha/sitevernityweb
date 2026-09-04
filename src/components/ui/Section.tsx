import { ReactNode } from "react";
import Container from "@/components/ui/Container";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  titleId: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
  containerSize?: "sm" | "md" | "lg" | "xl";
}

export default function Section({
  id,
  eyebrow,
  title,
  titleId,
  intro,
  children,
  className = "",
  containerSize = "lg",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`section-y ${className}`}
    >
      <Container size={containerSize}>
        {eyebrow ? (
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={titleId}
          className="font-sans text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight max-w-3xl leading-tight"
        >
          {title}
        </h2>
        {intro ? (
          <p className="mt-4 text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed">
            {intro}
          </p>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}

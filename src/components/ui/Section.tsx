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
  layout?: "stack" | "split";
  titleFocusable?: boolean;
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
  layout = "stack",
  titleFocusable = false,
}: SectionProps) {
  const heading = (
    <div className={layout === "split" ? "lg:col-span-5" : undefined}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-400 mb-3">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        tabIndex={titleFocusable ? -1 : undefined}
        className="font-sans text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-tight max-w-xl vernity-focus"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-base text-zinc-300 max-w-xl leading-relaxed">
          {intro}
        </p>
      ) : null}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`section-y ${className}`}
    >
      <Container size={containerSize}>
        {layout === "split" ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16 lg:items-start">
            {heading}
            {children ? (
              <div className="lg:col-span-7 lg:pt-8">{children}</div>
            ) : null}
          </div>
        ) : (
          <>
            {heading}
            {children ? <div className="mt-8">{children}</div> : null}
          </>
        )}
      </Container>
    </section>
  );
}

import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  containerSize?: "default" | "narrow" | "wide";
  align?: "left" | "center";
  /** When false, renders children without the inner Container. */
  contained?: boolean;
}

/**
 * Standard content section with an optional eyebrow / title / description
 * header. Keeps vertical rhythm and heading styles consistent site-wide.
 */
export function Section({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  containerSize = "default",
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  const header = (eyebrow || title || description) && (
    <Reveal
      className={cn(
        "mb-12 flex flex-col gap-4 md:mb-16",
        align === "center" ? "items-center text-center" : "items-start",
      )}
    >
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-river">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="max-w-2xl font-serif text-4xl leading-[1.1] text-forest sm:text-5xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="max-w-2xl text-lg leading-relaxed text-forest/70">
          {description}
        </p>
      )}
    </Reveal>
  );

  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-20 md:py-28", className)}
      {...props}
    >
      {contained ? (
        <Container size={containerSize}>
          {header}
          {children}
        </Container>
      ) : (
        <>
          {header && <Container size={containerSize}>{header}</Container>}
          {children}
        </>
      )}
    </section>
  );
}

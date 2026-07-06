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
        "mb-14 flex flex-col gap-5 md:mb-20",
        align === "center" ? "items-center text-center" : "items-start",
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && (
        <h2 className="max-w-2xl text-balance font-serif text-4xl leading-[1.08] text-forest sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      )}
      {description && (
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-forest/70">
          {description}
        </p>
      )}
    </Reveal>
  );

  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-24 md:py-32", className)}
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

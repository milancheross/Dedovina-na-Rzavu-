import { Section } from "@/components/common/Section";
import { RevealGroup, RevealItem } from "@/components/common/RevealGroup";
import { amenities } from "@/lib/content";

export function Amenities() {
  return (
    <Section
      id="sadrzaj"
      eyebrow="Sadržaji"
      title="Sve što je potrebno za savršen boravak"
      description="Pažljivo opremljeno da se osećate kao kod kuće — samo mirnije i lepše."
      className="bg-cream-dark/40"
    >
      <RevealGroup className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
        {amenities.map(({ icon: Icon, title, description }) => (
          <RevealItem
            key={title}
            as="article"
            className="group relative flex flex-col items-start overflow-hidden rounded-3xl border border-forest/10 bg-cream p-6 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:border-river/20 hover:shadow-luxe"
          >
            {/* soft wash that fades in on hover */}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-river/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/[0.06] text-river transition-all duration-500 ease-luxe group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-river group-hover:text-white">
              <Icon className="h-6 w-6" strokeWidth={1.6} />
            </span>
            <h3 className="relative font-serif text-lg text-forest">{title}</h3>
            <p className="relative mt-1.5 text-sm leading-relaxed text-forest/60">
              {description}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

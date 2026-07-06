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
            className="group flex flex-col items-start rounded-2xl border border-forest/10 bg-cream p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-river/30 hover:shadow-md"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-forest/5 text-river transition-colors duration-300 group-hover:bg-river group-hover:text-white">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="font-serif text-lg text-forest">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-forest/60">
              {description}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

import { Section } from "@/components/common/Section";
import { RevealGroup, RevealItem } from "@/components/common/RevealGroup";
import { attractions } from "@/lib/content";

export function Nearby() {
  return (
    <Section
      id="okolina"
      eyebrow="Okolina"
      title="Doživljaji na dohvat ruke"
      description="Od kupanja u kristalnoj reci do planinarenja i lokalnih ukusa — sve je blizu."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {attractions.map(({ icon: Icon, title, description, distance }) => (
          <RevealItem
            key={title}
            as="article"
            className="group relative overflow-hidden rounded-2xl border border-forest/10 bg-cream p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-river/10 text-river transition-colors duration-300 group-hover:bg-river group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <span className="rounded-full bg-forest/5 px-3 py-1 text-xs font-semibold text-forest/60">
                {distance}
              </span>
            </div>
            <h3 className="mt-5 font-serif text-xl text-forest">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-forest/60">
              {description}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

import { Star, Quote } from "lucide-react";

import { Section } from "@/components/common/Section";
import { RevealGroup, RevealItem } from "@/components/common/RevealGroup";
import { reviews, reviewAggregate } from "@/lib/content";

export function Reviews() {
  return (
    <Section
      id="utisci"
      eyebrow="Utisci gostiju"
      title="Ono što gosti pamte"
      description="Ocene i utisci parova koji su pobegli iz grada na obalu Rzava."
      className="bg-cream-dark/40"
    >
      {/* Aggregate rating */}
      <div className="mb-12 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-wood text-wood" />
          ))}
        </div>
        <p className="text-forest/70">
          <span className="font-serif text-2xl text-forest">
            {reviewAggregate.ratingValue.toFixed(1)}
          </span>{" "}
          prosečna ocena · {reviewAggregate.reviewCount} recenzija
        </p>
      </div>

      <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <RevealItem
            key={review.name}
            as="article"
            className="flex flex-col rounded-2xl border border-forest/10 bg-cream p-6 shadow-sm"
          >
            <Quote className="h-8 w-8 text-river/30" />
            <div
              className="mt-4 flex items-center gap-0.5"
              aria-label={`Ocena ${review.rating} od 5`}
            >
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-wood text-wood" />
              ))}
            </div>
            <p className="mt-4 flex-1 leading-relaxed text-forest/80">
              “{review.text}”
            </p>
            <footer className="mt-6 border-t border-forest/10 pt-4">
              <p className="font-serif text-lg text-forest">{review.name}</p>
              <p className="text-sm text-forest/50">
                {review.location} · {review.date}
              </p>
            </footer>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

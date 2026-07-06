"use client";

import { Star, Quote } from "lucide-react";
import { useReducedMotion } from "framer-motion";

import { Section } from "@/components/common/Section";
import { reviews, reviewAggregate, type Review } from "@/lib/content";

/** Two-letter avatar initials from a guest name (e.g. "Marija i Nikola" → "MN"). */
function initials(name: string) {
  const parts = name.replace(/[^\p{L}\s]/gu, "").split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const second = parts.find((p, i) => i > 0 && p.length > 1)?.[0] ?? parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

export function Reviews() {
  const reduce = useReducedMotion();
  // Duplicate the track so the marquee can loop seamlessly.
  const track = [...reviews, ...reviews];

  return (
    <Section
      id="utisci"
      eyebrow="Utisci gostiju"
      title="Ono što gosti pamte"
      description="Ocene i utisci parova koji su pobegli iz grada na obalu Rzava."
      className="overflow-hidden bg-cream-dark/40"
      contained={false}
    >
      {/* Aggregate rating */}
      <div className="mb-14 flex flex-col items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-6 w-6 fill-wood text-wood" />
          ))}
        </div>
        <p className="text-forest/70">
          <span className="font-serif text-3xl text-forest">
            {reviewAggregate.ratingValue.toFixed(1)}
          </span>{" "}
          prosečna ocena · {reviewAggregate.reviewCount} recenzija · direktne
          rezervacije
        </p>
      </div>

      {reduce ? (
        // Reduced-motion: static, accessible grid.
        <div className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </div>
      ) : (
        <div
          className="group relative"
          role="region"
          aria-label="Utisci gostiju"
        >
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream-dark/60 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream-dark/60 to-transparent sm:w-32" />

          <ul className="animate-marquee flex w-max gap-5 px-2.5 [animation-play-state:running] group-hover:[animation-play-state:paused]">
            {track.map((r, i) => (
              <li
                key={`${r.name}-${i}`}
                className="w-[85vw] shrink-0 px-2.5 sm:w-[380px]"
                aria-hidden={i >= reviews.length ? "true" : undefined}
              >
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-forest/10 bg-cream p-7 shadow-luxe">
      <Quote className="animate-float h-9 w-9 text-river/25" aria-hidden="true" />
      <div
        className="mt-4 flex items-center gap-0.5"
        aria-label={`Ocena ${review.rating} od 5`}
      >
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-wood text-wood" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-lg leading-relaxed text-forest/85">
        “{review.text}”
      </p>
      <footer className="mt-7 flex items-center gap-3 border-t border-forest/10 pt-5">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream"
          aria-hidden="true"
        >
          {initials(review.name)}
        </span>
        <span>
          <p className="font-serif text-lg leading-tight text-forest">
            {review.name}
          </p>
          <p className="text-sm text-forest/50">
            {review.location} · {review.date}
          </p>
        </span>
      </footer>
    </article>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";

/**
 * Cinematic drone video. The heavy <video> is not mounted until the guest
 * clicks play, so it never blocks initial load or LCP (lazy by intent).
 */
export function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative py-20 md:py-28">
      <Container size="wide">
        <Reveal className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-river">
            Film
          </span>
          <h2 className="mt-4 font-serif text-4xl text-forest sm:text-5xl">
            Pogledajte Rzav iz vazduha
          </h2>
        </Reveal>

        <Reveal className="relative">
          {/* ambient gradient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_50%,hsl(var(--accent)/0.22),transparent_70%)] blur-2xl"
          />
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-forest-deep shadow-luxe-lg">
            {playing ? (
              <video
                className="h-full w-full object-cover"
                src="https://cdn.coverr.co/videos/coverr-drone-footage-of-a-river-1573/1080p.mp4"
                controls
                autoPlay
                playsInline
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 h-full w-full"
                aria-label="Pusti video"
              >
                <Image
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=70"
                  alt="Dron snimak reke Rzav okružene šumom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover"
                  loading="lazy"
                />
                <span className="absolute inset-0 bg-forest-deep/30 transition-colors group-hover:bg-forest-deep/40" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/50 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-8 w-8 fill-white text-white" />
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

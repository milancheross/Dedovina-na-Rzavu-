"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { BookingWidget } from "./BookingWidget";

/**
 * Fullscreen hero with a muted, looping drone video, a dark gradient overlay
 * for legibility, and a one-time GSAP intro timeline (the only GSAP usage on
 * the site). The floating booking widget sits over the hero.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-line", {
        yPercent: 120,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
      })
        .from(
          ".hero-sub",
          { y: 24, opacity: 0, duration: 0.9 },
          "-=0.6",
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 },
          "-=0.5",
        )
        .from(
          ".hero-widget",
          { y: 40, opacity: 0, duration: 0.9 },
          "-=0.4",
        )
        .from(
          ".hero-scroll",
          { opacity: 0, duration: 0.8 },
          "-=0.3",
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* Background drone video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=60"
        aria-hidden="true"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-a-river-in-the-forest-1584/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/35 to-forest-deep/85"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-10 pt-28 sm:px-8 lg:pb-40">
        <p className="hero-sub mb-5 text-sm font-medium uppercase tracking-[0.3em] text-cream/80">
          {siteConfig.address.village} · Reka Rzav · Est. {siteConfig.established}
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] text-cream sm:text-7xl lg:text-8xl">
          <span className="block overflow-hidden">
            <span className="hero-line block">Mir.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">Reka.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-river-light">Priroda.</span>
          </span>
        </h1>

        <p className="hero-sub mt-6 max-w-xl font-serif text-2xl italic text-cream/90 sm:text-3xl">
          {siteConfig.slogan}
        </p>

        <p className="hero-sub mt-3 max-w-xl text-base text-cream/75 sm:text-lg">
          Ovde vas neće probuditi automobili. Samo zvuk reke.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="hero-cta">
            <Link href="#rezervacija">Rezervišite odmah</Link>
          </Button>
          <Button asChild size="lg" variant="glass" className="hero-cta">
            <Link href="#galerija">Pogledaj galeriju</Link>
          </Button>
        </div>
      </div>

      {/* Booking widget — in normal flow on mobile, floating over the hero on desktop */}
      <div className="hero-widget relative z-20 w-full px-6 pb-8 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0">
        <div className="mx-auto max-w-5xl">
          <BookingWidget />
        </div>
      </div>

      {/* Scroll cue */}
      <Link
        href="#o-nama"
        aria-label="Skrolujte nadole"
        className="hero-scroll absolute bottom-2 left-1/2 z-10 hidden -translate-x-1/2 text-cream/70 lg:block"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </Link>
    </section>
  );
}

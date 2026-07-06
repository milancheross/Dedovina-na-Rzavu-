"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { galleryItems, type GalleryItem } from "@/lib/content";
import { Section } from "@/components/common/Section";
import { RevealItem, RevealGroup } from "@/components/common/RevealGroup";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const show = useCallback((i: number) => setOpenIndex(i), []);
  const close = useCallback(() => setOpenIndex(null), []);

  const go = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((prev) => {
        if (prev === null) return prev;
        return (prev + dir + galleryItems.length) % galleryItems.length;
      });
    },
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go]);

  const active = openIndex !== null ? galleryItems[openIndex] : null;

  return (
    <Section
      id="galerija"
      eyebrow="Galerija"
      title="Trenuci koji vas čekaju"
      description="Fotografije, dron snimci i video zapisi imanja i reke Rzav."
    >
      <RevealGroup
        className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[240px] md:grid-cols-4"
        stagger={0.06}
      >
        {galleryItems.map((item, i) => (
          <RevealItem
            key={item.id}
            className={cn("min-h-0", item.span)}
          >
            <GalleryThumb item={item} onClick={() => show(i)} />
          </RevealItem>
        ))}
      </RevealGroup>

      <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
        <DialogContent className="border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">
            {active?.alt ?? "Galerija"}
          </DialogTitle>

          {active && (
            <div className="relative flex items-center justify-center">
              <div className="relative max-h-[85vh] w-full overflow-hidden rounded-xl">
                {active.kind === "image" ? (
                  <Image
                    src={active.src}
                    alt={active.alt}
                    width={1600}
                    height={1067}
                    className="max-h-[85vh] w-full object-contain"
                    sizes="95vw"
                    priority
                  />
                ) : (
                  <video
                    src={active.src}
                    poster={active.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[85vh] w-full bg-black object-contain"
                  />
                )}
              </div>

              {/* Prev / next */}
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Prethodna"
                className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60 sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Sledeća"
                className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60 sm:right-4"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <p className="absolute -bottom-9 left-0 right-0 text-center text-sm text-cream/70">
                {(openIndex ?? 0) + 1} / {galleryItems.length} — {active.alt}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function GalleryThumb({
  item,
  onClick,
}: {
  item: GalleryItem;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-full w-full overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-river focus-visible:ring-offset-2"
      aria-label={`Otvori: ${item.alt}`}
    >
      <Image
        src={item.kind === "video" ? item.poster! : item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover transition-transform duration-900 ease-luxe group-hover:scale-[1.08]"
      />
      {/* caption gradient reveals on hover */}
      <div className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="text-sm font-medium text-cream">{item.alt}</span>
      </div>
      {item.kind === "video" && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur-md transition duration-500 group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
          </span>
        </span>
      )}
    </button>
  );
}

import { MapPin, Navigation } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";

export function Map() {
  return (
    <section id="lokacija" className="scroll-mt-24 py-20 md:py-28">
      <Container size="wide">
        <div className="overflow-hidden rounded-3xl border border-forest/10 shadow-xl">
          <div className="grid lg:grid-cols-5">
            {/* Info */}
            <Reveal className="flex flex-col justify-center bg-forest p-8 text-cream lg:col-span-2 lg:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-river-light">
                Lokacija
              </span>
              <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                Nađite put do mira
              </h2>

              <address className="mt-6 flex items-start gap-3 not-italic text-cream/80">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-river-light" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.village}, {siteConfig.address.region}
                  <br />
                  {siteConfig.address.country}
                </span>
              </address>

              <p className="mt-6 text-sm leading-relaxed text-cream/60">
                Nakon rezervacije šaljemo detaljna uputstva za dolazak i tačnu
                lokaciju. Do imanja se lako stiže automobilom.
              </p>

              <Button asChild variant="glass" size="lg" className="mt-8 w-fit">
                <a
                  href={siteConfig.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4" />
                  Navigacija
                </a>
              </Button>
            </Reveal>

            {/* Map embed */}
            <div className="relative min-h-[360px] lg:col-span-3">
              <iframe
                src={siteConfig.maps.embed}
                title={`Mapa — ${siteConfig.name}`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

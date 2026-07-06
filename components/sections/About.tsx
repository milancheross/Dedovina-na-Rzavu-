import Image from "next/image";
import { Waves, Droplets, Trees, VolumeX } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Parallax } from "@/components/common/Parallax";

const highlights = [
  { icon: Waves, label: "Privatna plaža" },
  { icon: Droplets, label: "Kristalno čista voda" },
  { icon: Trees, label: "Netaknuta priroda" },
  { icon: VolumeX, label: "Potpuna tišina" },
];

export function About() {
  return (
    <section id="o-nama" className="scroll-mt-24 py-20 md:py-28">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-luxe-lg">
              <Parallax distance={44} className="absolute inset-0">
                <Image
                  src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=70"
                  alt="Kuća za odmor Dedovina na Rzavu okružena zelenilom pored reke"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="scale-[1.18] object-cover"
                />
              </Parallax>
              <div className="absolute bottom-5 left-5 z-10 rounded-2xl bg-cream/90 px-5 py-3 shadow-lg backdrop-blur">
                <p className="font-serif text-2xl text-forest">1952</p>
                <p className="text-xs uppercase tracking-widest text-river">
                  Porodično nasleđe
                </p>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-river">
                Naša priča
              </span>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-forest sm:text-5xl">
                Mesto koje diše zajedno sa rekom
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-forest/75">
                <p>
                  Na obali Rzava, jedne od najčistijih reka u Srbiji, u
                  {" "}
                  {siteConfig.address.village} kod Arilja, čeka vas{" "}
                  <strong className="font-semibold text-forest">
                    Dedovina na Rzavu 1952
                  </strong>{" "}
                  — imanje koje generacijama pripada našoj porodici.
                </p>
                <p>
                  Ovde grad ostaje daleko iza vas. Umesto saobraćaja — žubor
                  reke. Umesto gužve — sopstvena plaža i dvorište okruženo
                  šumom. Osmišljeno za dvoje, savršeno za one koji traže mir,
                  privatnost i pravu prirodu.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <blockquote className="mt-8 border-l-2 border-river pl-5 font-serif text-xl italic text-forest/80">
                „Ponesite knjigu. Ostalo ćete pronaći ovde.”
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-8 grid grid-cols-2 gap-4">
                {highlights.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-forest/10 bg-cream-dark/40 px-4 py-3"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-river" />
                    <span className="text-sm font-medium text-forest">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.25}>
              <address className="mt-8 not-italic text-forest/70">
                <span className="font-medium text-forest">Lokacija: </span>
                {siteConfig.address.street}, {siteConfig.address.village} · reka
                Rzav
              </address>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

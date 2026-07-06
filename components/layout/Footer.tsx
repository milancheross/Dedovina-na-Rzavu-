import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/common/Container";

const navLinks = [
  { href: "#o-nama", label: "O nama" },
  { href: "#sadrzaj", label: "Sadržaji" },
  { href: "#galerija", label: "Galerija" },
  { href: "#okolina", label: "Okolina" },
  { href: "#utisci", label: "Utisci" },
  { href: "#faq", label: "Česta pitanja" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-cream/80">
      <Container size="wide" className="py-20">
        {/* Editorial masthead */}
        <div className="mb-16 border-b border-cream/10 pb-14 text-center">
          <p className="eyebrow justify-center !text-river-light">
            Est. {siteConfig.established}
          </p>
          <p className="mt-6 font-serif text-5xl leading-[0.95] text-cream sm:text-7xl lg:text-[5.5rem]">
            Dedovina na Rzavu
          </p>
          <p className="mt-6 font-serif text-xl italic text-cream/70 sm:text-2xl">
            {siteConfig.slogan}
          </p>
          <a
            href="#rezervacija"
            className="mt-9 inline-flex items-center gap-2 rounded-2xl border border-cream/30 px-7 py-3 text-sm font-medium text-cream transition-colors hover:border-cream/60 hover:bg-cream/5"
          >
            Rezervišite boravak
          </a>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl text-cream">
              Dedovina na Rzavu
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.35em] text-river-light">
              Est. {siteConfig.established}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {siteConfig.tagline} Doživite odmor na najčistijoj reci u Srbiji.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Podnožje navigacija">
            <h3 className="font-serif text-lg text-cream">Istražite</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-cream">Kontakt</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-3 transition-colors hover:text-cream"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-river-light" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-start gap-3 break-all transition-colors hover:text-cream"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-river-light" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-river-light" />
                <span>{siteConfig.address.full}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg text-cream">Radno vreme</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-river-light" />
                <span>
                  Prijava od {siteConfig.hours.checkIn}
                  <br />
                  Odjava do {siteConfig.hours.checkOut}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-river-light" />
                <span>Kontakt: {siteConfig.hours.reception}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Sva prava zadržana.
          </p>
          <p>
            Rezervišite direktno — bez provizija, uvek najbolja cena.
          </p>
        </div>
      </Container>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#o-nama", label: "O nama" },
  { href: "#sadrzaj", label: "Sadržaji" },
  { href: "#galerija", label: "Galerija" },
  { href: "#okolina", label: "Okolina" },
  { href: "#utisci", label: "Utisci" },
  { href: "#lokacija", label: "Lokacija" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/90 shadow-sm backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 py-4 sm:px-8"
        aria-label="Glavna navigacija"
      >
        <Link
          href="#hero"
          className={cn(
            "flex flex-col leading-none transition-colors",
            scrolled ? "text-forest" : "text-cream",
          )}
        >
          <span className="font-serif text-lg tracking-wide sm:text-xl">
            Dedovina na Rzavu
          </span>
          <span
            className={cn(
              "text-[0.6rem] uppercase tracking-[0.35em]",
              scrolled ? "text-river" : "text-cream/70",
            )}
          >
            Est. {siteConfig.established}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-river",
                  scrolled ? "text-forest" : "text-cream/90",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.contact.phoneHref}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors hover:text-river",
              scrolled ? "text-forest" : "text-cream",
            )}
          >
            <Phone className="h-4 w-4" />
            {siteConfig.contact.phone}
          </a>
          <Button asChild size="sm" variant={scrolled ? "default" : "glass"}>
            <Link href="#rezervacija">Rezerviši</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
            scrolled || open ? "text-forest" : "text-cream",
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full origin-top border-t border-forest/10 bg-cream px-6 pb-8 pt-4 shadow-lg lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-forest/10 py-4 font-serif text-xl text-forest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6 w-full" size="lg">
              <Link href="#rezervacija" onClick={() => setOpen(false)}>
                Rezerviši odmah
              </Link>
            </Button>
            <a
              href={siteConfig.contact.phoneHref}
              className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-forest"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.contact.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

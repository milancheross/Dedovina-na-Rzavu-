"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  Phone,
  Mail,
  ShieldCheck,
  Tag,
  AlertCircle,
} from "lucide-react";

import { cn, toDateValue } from "@/lib/utils";
import { bookingSchema, type BookingFormValues } from "@/lib/booking-schema";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const today = toDateValue(new Date());

const benefits = [
  { icon: Tag, text: "Najbolja cena — bez provizija platformi" },
  { icon: ShieldCheck, text: "Direktna potvrda od domaćina" },
  { icon: CheckCircle2, text: "Fleksibilni termini po dogovoru" },
];

export function Booking() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      arrival: today,
      departure: "",
      guests: 2,
      message: "",
    },
  });

  const arrival = watch("arrival");

  // Pre-fill from the hero widget selection.
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as {
        arrival?: string;
        departure?: string;
        guests?: string;
      };
      if (detail.arrival) setValue("arrival", detail.arrival);
      if (detail.departure) setValue("departure", detail.departure);
      if (detail.guests) setValue("guests", Number(detail.guests));
    };
    window.addEventListener("prefill-booking", handler);
    return () => window.removeEventListener("prefill-booking", handler);
  }, [setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      reset();
    } catch {
      // Surface a soft, non-blocking error via native alert fallback.
      alert(
        "Došlo je do greške pri slanju. Pozovite nas na " +
          siteConfig.contact.phone,
      );
    }
  };

  return (
    <section
      id="rezervacija"
      className="scroll-mt-24 bg-forest py-20 text-cream md:py-28"
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — pitch */}
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-river-light">
              Rezervacija
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Rezervišite direktno i uštedite
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/75">
              Pošaljite upit i javljamo se u najkraćem roku sa potvrdom
              slobodnih termina i najboljom cenom.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream/10 text-river-light">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-cream/85">{text}</span>
                </li>
              ))}
            </ul>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3" aria-hidden="true">
                {["MN", "AP", "SM", "JR"].map((it, i) => (
                  <span
                    key={it}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border-2 border-forest text-xs font-semibold text-cream",
                      i % 2 === 0 ? "bg-river" : "bg-wood",
                    )}
                  >
                    {it}
                  </span>
                ))}
              </div>
              <p className="text-sm text-cream/80">
                <span className="font-semibold text-cream">5.0 ★</span> — parovi
                nas biraju iznova
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-cream/15 pt-8 sm:flex-row sm:gap-6">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-3 text-cream/85 transition hover:text-cream"
              >
                <Phone className="h-5 w-5 text-river-light" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-3 break-all text-cream/85 transition hover:text-cream"
              >
                <Mail className="h-5 w-5 text-river-light" />
                {siteConfig.contact.email}
              </a>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal direction="left">
            <div className="rounded-3xl bg-cream p-6 text-forest shadow-2xl sm:p-8">
              {isSubmitSuccessful ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <CheckCircle2 className="h-16 w-16 text-river" />
                  <h3 className="mt-5 font-serif text-2xl text-forest">
                    Upit je poslat!
                  </h3>
                  <p className="mt-3 max-w-sm text-forest/70">
                    Hvala vam. Javljamo se u najkraćem mogućem roku sa potvrdom
                    termina.
                  </p>
                  <Button
                    className="mt-8"
                    variant="outline"
                    onClick={() => reset()}
                  >
                    Pošalji novi upit
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="arrival"
                      label="Dolazak"
                      error={errors.arrival?.message}
                    >
                      <Input
                        id="arrival"
                        type="date"
                        min={today}
                        {...register("arrival")}
                      />
                    </Field>
                    <Field
                      id="departure"
                      label="Odlazak"
                      error={errors.departure?.message}
                    >
                      <Input
                        id="departure"
                        type="date"
                        min={arrival || today}
                        {...register("departure")}
                      />
                    </Field>
                  </div>

                  <Field
                    id="guests"
                    label="Broj gostiju"
                    error={errors.guests?.message}
                  >
                    <select
                      id="guests"
                      {...register("guests")}
                      className="flex h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                    >
                      <option value={1}>1 gost</option>
                      <option value={2}>2 gosta</option>
                    </select>
                  </Field>

                  <Field id="name" label="Ime i prezime" error={errors.name?.message}>
                    <Input
                      id="name"
                      autoComplete="name"
                      placeholder="Vaše ime"
                      {...register("name")}
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      id="phone"
                      label="Telefon"
                      error={errors.phone?.message}
                    >
                      <Input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+381 ..."
                        {...register("phone")}
                      />
                    </Field>
                    <Field
                      id="email"
                      label="Email"
                      error={errors.email?.message}
                    >
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="vas@email.rs"
                        {...register("email")}
                      />
                    </Field>
                  </div>

                  <Field
                    id="message"
                    label="Poruka (opciono)"
                    error={errors.message?.message}
                  >
                    <Textarea
                      id="message"
                      placeholder="Posebne želje, pitanja ili broj noćenja..."
                      {...register("message")}
                    />
                  </Field>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Šaljem...
                      </>
                    ) : (
                      "Pošalji upit za rezervaciju"
                    )}
                  </Button>

                  {/* Trust indicators */}
                  <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-forest/60">
                    <li className="flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-river" />
                      Bez avansa
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-river" />
                      Odgovor za 24h
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Tag className="h-4 w-4 text-river" />
                      Najbolja cena
                    </li>
                  </ul>

                  <p className="text-center text-xs text-forest/45">
                    Slanjem prihvatate da vas kontaktiramo u vezi sa
                    rezervacijom.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p
          className="flex items-center gap-1.5 text-xs font-medium text-destructive duration-300 animate-in fade-in slide-in-from-top-1"
          role="alert"
        >
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Users, ArrowRight } from "lucide-react";

import { cn, toDateValue } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Floating quick-availability widget shown over the hero. It doesn't submit —
 * it pre-fills the full booking form and smooth-scrolls the guest to it,
 * lowering friction on the primary "direct reservation" conversion path.
 */
export function BookingWidget({ className }: { className?: string }) {
  const today = useMemo(() => toDateValue(new Date()), []);
  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toDateValue(d);
  }, []);

  const [arrival, setArrival] = useState(today);
  const [departure, setDeparture] = useState(tomorrow);
  const [guests, setGuests] = useState("2");

  const handleCheck = () => {
    const params = new URLSearchParams({ arrival, departure, guests });
    // Broadcast the selection so the booking form can pre-fill itself.
    window.dispatchEvent(
      new CustomEvent("prefill-booking", { detail: { arrival, departure, guests } }),
    );
    window.history.replaceState(null, "", `#rezervacija?${params.toString()}`);
    document
      .getElementById("rezervacija")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={cn(
        "w-full rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-5",
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <Field label="Dolazak" icon={<CalendarDays className="h-4 w-4" />}>
          <input
            type="date"
            value={arrival}
            min={today}
            onChange={(e) => setArrival(e.target.value)}
            aria-label="Datum dolaska"
            className="w-full bg-transparent text-sm font-medium text-white outline-none [color-scheme:dark]"
          />
        </Field>

        <Field label="Odlazak" icon={<CalendarDays className="h-4 w-4" />}>
          <input
            type="date"
            value={departure}
            min={arrival}
            onChange={(e) => setDeparture(e.target.value)}
            aria-label="Datum odlaska"
            className="w-full bg-transparent text-sm font-medium text-white outline-none [color-scheme:dark]"
          />
        </Field>

        <Field label="Gosti" icon={<Users className="h-4 w-4" />}>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-label="Broj gostiju"
            className="w-full cursor-pointer bg-transparent text-sm font-medium text-white outline-none [color-scheme:dark]"
          >
            {[1, 2].map((n) => (
              <option key={n} value={n} className="text-forest">
                {n} {n === 1 ? "gost" : "gosta"}
              </option>
            ))}
          </select>
        </Field>

        <Button
          type="button"
          size="lg"
          onClick={handleCheck}
          className="w-full lg:h-[3.6rem]"
        >
          Proveri termin
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 rounded-xl bg-white/10 px-4 py-2.5 ring-1 ring-white/15 transition focus-within:ring-white/40">
      <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white/70">
        {icon}
        {label}
      </span>
      {children}
    </label>
  );
}

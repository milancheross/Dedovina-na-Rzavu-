import { NextResponse } from "next/server";

import { bookingSchema } from "@/lib/booking-schema";

/**
 * Reservation intake endpoint. Validates the payload server-side with the
 * shared Zod schema. In production, wire the marked TODO to an email service
 * (Resend, Nodemailer) or a CRM. For now it validates and logs the request so
 * the flow works end-to-end without external credentials.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Neispravan zahtev." },
      { status: 400 },
    );
  }

  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const booking = parsed.data;

  // TODO: deliver the reservation request (email / CRM / database).
  // e.g. await sendReservationEmail(booking);
  console.info("[booking] new reservation request", {
    name: booking.name,
    arrival: booking.arrival,
    departure: booking.departure,
    guests: booking.guests,
  });

  return NextResponse.json({ ok: true });
}

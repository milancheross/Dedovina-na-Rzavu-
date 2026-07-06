import { z } from "zod";

/**
 * Reservation request schema shared by the client form (React Hook Form)
 * and the server route handler. Keeping it in one place guarantees the
 * client and server validate identical rules.
 */
export const bookingSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { message: "Unesite ime i prezime." })
      .max(80, { message: "Ime je predugačko." }),
    email: z
      .string()
      .trim()
      .email({ message: "Unesite ispravnu email adresu." }),
    phone: z
      .string()
      .trim()
      .min(6, { message: "Unesite ispravan broj telefona." })
      .max(30, { message: "Broj telefona je predugačak." })
      .regex(/^[+()\d\s-]+$/, {
        message: "Broj telefona sadrži nedozvoljene znakove.",
      }),
    arrival: z.string().min(1, { message: "Izaberite datum dolaska." }),
    departure: z.string().min(1, { message: "Izaberite datum odlaska." }),
    guests: z.coerce
      .number({ invalid_type_error: "Izaberite broj gostiju." })
      .int()
      .min(1, { message: "Najmanje 1 gost." })
      .max(4, { message: "Maksimalno 4 gosta." }),
    message: z
      .string()
      .trim()
      .max(1000, { message: "Poruka je predugačka." })
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => new Date(data.departure) > new Date(data.arrival),
    {
      message: "Datum odlaska mora biti posle dolaska.",
      path: ["departure"],
    },
  );

export type BookingFormValues = z.infer<typeof bookingSchema>;

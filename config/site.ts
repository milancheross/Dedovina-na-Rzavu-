/**
 * Central site configuration — single source of truth for brand,
 * contact, SEO and structured data. Update values here to propagate
 * across metadata, JSON-LD, footer, map and booking.
 */

export const siteConfig = {
  name: "Dedovina na Rzavu 1952",
  shortName: "Dedovina na Rzavu",
  tagline: "Mir. Reka. Priroda.",
  slogan: "Gde priroda priča svoju priču.",
  description:
    "Premijum kuća za odmor na najčistijoj reci u Srbiji. Privatna plaža, kristalno čista voda i potpuni mir na obali Rzava kod Arilja.",
  // Update to the real production domain before launch.
  url: "https://dedovinanarzavu.rs",
  locale: "sr_RS",
  language: "sr",
  established: "1952",

  contact: {
    phone: "+381 64 000 0000",
    phoneHref: "tel:+38164000000",
    email: "rezervacije@dedovinanarzavu.rs",
    emailHref: "mailto:rezervacije@dedovinanarzavu.rs",
    whatsapp: "https://wa.me/38164000000",
  },

  address: {
    street: "Dubrave 25",
    village: "Kruščica",
    region: "Arilje",
    country: "Srbija",
    countryCode: "RS",
    postalCode: "31230",
    full: "Dubrave 25, Kruščica, Arilje, Srbija",
  },

  geo: {
    latitude: 43.7297,
    longitude: 20.0956,
  },

  maps: {
    // Embeddable Google Maps location + directions link.
    embed:
      "https://www.google.com/maps?q=Kru%C5%A1%C4%8Dica%20Arilje%20Rzav&output=embed",
    directions: "https://www.google.com/maps/dir/?api=1&destination=Kru%C5%A1%C4%8Dica%2C%20Arilje%2C%20Srbija",
    link: "https://www.google.com/maps/search/?api=1&query=Kru%C5%A1%C4%8Dica%2C%20Arilje",
  },

  social: {
    facebook: "https://facebook.com/dedovinanarzavu",
    instagram: "https://instagram.com/dedovinanarzavu",
  },

  hours: {
    checkIn: "14:00",
    checkOut: "11:00",
    reception: "08:00 – 22:00",
  },

  capacity: {
    guests: 2,
  },

  priceFrom: {
    amount: 60,
    currency: "EUR",
  },
} as const;

export type SiteConfig = typeof siteConfig;

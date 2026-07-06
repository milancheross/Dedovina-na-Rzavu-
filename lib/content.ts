import type { LucideIcon } from "lucide-react";
import {
  Waves,
  Droplets,
  Users,
  Car,
  Wifi,
  Snowflake,
  UtensilsCrossed,
  Trees,
  Flame,
  PawPrint,
  Fish,
  Bike,
  Footprints,
  MapPin,
  Landmark,
  Utensils,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                  Amenities                                 */
/* -------------------------------------------------------------------------- */

export interface Amenity {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const amenities: Amenity[] = [
  {
    icon: Waves,
    title: "Privatna plaža",
    description: "Sopstveni deo obale samo za vas — bez gužve i buke.",
  },
  {
    icon: Droplets,
    title: "Pristup reci",
    description: "Kristalno čist Rzav na par koraka od kuće.",
  },
  {
    icon: Users,
    title: "2 gosta",
    description: "Intiman prostor osmišljen za parove.",
  },
  {
    icon: Car,
    title: "Parking",
    description: "Besplatan privatan parking u dvorištu.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi",
    description: "Brz internet — kad vam zatreba.",
  },
  {
    icon: Snowflake,
    title: "Klima uređaj",
    description: "Prijatno hladno leti, toplo u prelaznim danima.",
  },
  {
    icon: UtensilsCrossed,
    title: "Opremljena kuhinja",
    description: "Sve što treba za spremanje domaćih obroka.",
  },
  {
    icon: Trees,
    title: "Dvorište",
    description: "Zelena oaza sa senkom i mestom za odmor.",
  },
  {
    icon: Flame,
    title: "Roštilj",
    description: "Večeri uz reku i miris roštilja.",
  },
  {
    icon: PawPrint,
    title: "Ljubimci dobrodošli",
    description: "Vaš četvoronožni prijatelj putuje sa vama.",
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Gallery                                  */
/* -------------------------------------------------------------------------- */

export type GalleryKind = "image" | "video";

export interface GalleryItem {
  id: string;
  kind: GalleryKind;
  src: string;
  /** Poster used for videos and as the lightbox preview. */
  poster?: string;
  alt: string;
  /** Tailwind span classes controlling masonry footprint. */
  span?: string;
}

/**
 * Placeholder media. Swap `src`/`poster` with production assets in /public
 * (e.g. /gallery/river-01.jpg). Dimensions chosen to avoid layout shift.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    kind: "image",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=70",
    alt: "Rečni tok Rzava okružen šumom u jutarnjoj magli",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g2",
    kind: "image",
    src: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=70",
    alt: "Drvena kuća za odmor okružena zelenilom",
  },
  {
    id: "g3",
    kind: "image",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=70",
    alt: "Pogled na planinsku reku i obalu",
  },
  {
    id: "g4",
    kind: "video",
    src: "https://cdn.coverr.co/videos/coverr-a-river-in-the-forest-1584/1080p.mp4",
    poster:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=70",
    alt: "Dron snimak reke iz vazduha",
  },
  {
    id: "g5",
    kind: "image",
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=70",
    alt: "Prijatan enterijer sa drvenim detaljima",
  },
  {
    id: "g6",
    kind: "image",
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=70",
    alt: "Udobna spavaća soba sa prirodnim svetlom",
  },
  {
    id: "g7",
    kind: "image",
    src: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=1200&q=70",
    alt: "Terasa sa pogledom na reku i šumu",
    span: "md:col-span-2",
  },
  {
    id: "g8",
    kind: "image",
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=70",
    alt: "Šumska staza pored reke",
  },
];

/* -------------------------------------------------------------------------- */
/*                             Nearby attractions                             */
/* -------------------------------------------------------------------------- */

export interface Attraction {
  icon: LucideIcon;
  title: string;
  description: string;
  distance: string;
}

export const attractions: Attraction[] = [
  {
    icon: Waves,
    title: "Reka Rzav",
    description: "Jedna od najčistijih reka u Srbiji, idealna za kupanje.",
    distance: "0 m",
  },
  {
    icon: Landmark,
    title: "Arilje",
    description: "Živopisna varošica poznata po malinama i manastiru.",
    distance: "12 km",
  },
  {
    icon: Droplets,
    title: "Kupanje",
    description: "Prirodni bazeni i plaže duž toka Rzava.",
    distance: "0 m",
  },
  {
    icon: Fish,
    title: "Pecanje",
    description: "Bogat riblji fond — pastrmka i klen.",
    distance: "0 m",
  },
  {
    icon: Footprints,
    title: "Planinarenje",
    description: "Označene staze kroz netaknutu prirodu.",
    distance: "2 km",
  },
  {
    icon: Bike,
    title: "Biciklizam",
    description: "Panoramske rute uz reku i kroz sela.",
    distance: "1 km",
  },
  {
    icon: Utensils,
    title: "Restorani",
    description: "Domaća kuhinja i specijaliteti kraja.",
    distance: "3 km",
  },
  {
    icon: MapPin,
    title: "Kruščica",
    description: "Mirno selo sa autentičnim seoskim duhom.",
    distance: "1 km",
  },
];

/* -------------------------------------------------------------------------- */
/*                                  Reviews                                   */
/* -------------------------------------------------------------------------- */

export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export const reviews: Review[] = [
  {
    name: "Marija i Nikola",
    location: "Beograd",
    rating: 5,
    text: "Savršen beg od grada. Zvuk reke, potpuni mir i privatna plaža samo za nas. Vraćamo se sigurno.",
    date: "Avgust 2025",
  },
  {
    name: "Ana P.",
    location: "Novi Sad",
    rating: 5,
    text: "Voda je neverovatno čista, a kuća je uređena sa mnogo ukusa. Idealno za romantičan vikend.",
    date: "Jul 2025",
  },
  {
    name: "Stefan M.",
    location: "Kragujevac",
    rating: 5,
    text: "Domaćini su izuzetni, sve je besprekorno čisto. Roštilj pored reke je nezaboravno iskustvo.",
    date: "Jun 2025",
  },
  {
    name: "Jelena i Marko",
    location: "Čačak",
    rating: 5,
    text: "Priroda, tišina i luksuz bez pretenzija. Poneli smo i psa — sve je bilo dobrodošlo.",
    date: "Septembar 2025",
  },
  {
    name: "Ivana R.",
    location: "Užice",
    rating: 5,
    text: "Najlepši zalasci sunca sa terase. Preporuka svima koji žele da se isključe iz svakodnevice.",
    date: "Maj 2025",
  },
  {
    name: "Dragan T.",
    location: "Kraljevo",
    rating: 5,
    text: "Rezervisali smo direktno preko sajta i dobili odličnu cenu. Sve preporuke!",
    date: "Oktobar 2025",
  },
];

export const reviewAggregate = {
  ratingValue: 5,
  reviewCount: reviews.length,
  bestRating: 5,
};

/* -------------------------------------------------------------------------- */
/*                                    FAQ                                     */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Kako da rezervišem direktno i uštedim?",
    answer:
      "Popunite formu za rezervaciju na ovom sajtu ili nas pozovite. Rezervacijom direktno izbegavate provizije platformi i dobijate najbolju moguću cenu.",
  },
  {
    question: "Da li je plaža zaista privatna?",
    answer:
      "Da. Kuća ima sopstveni deo obale Rzava koji koriste isključivo gosti, bez gužve i pogleda sa strane.",
  },
  {
    question: "Koliko osoba može da boravi?",
    answer:
      "Smeštaj je osmišljen za dvoje i idealan je za parove koji traže privatnost i mir.",
  },
  {
    question: "Da li su ljubimci dozvoljeni?",
    answer:
      "Da, dobro vaspitani ljubimci su dobrodošli. Molimo da nas obavestite prilikom rezervacije.",
  },
  {
    question: "Kada je prijava i odjava?",
    answer:
      "Prijava je od 14:00, a odjava do 11:00. Fleksibilni termini su mogući po dogovoru.",
  },
  {
    question: "Kako da dođem do smeštaja?",
    answer:
      "Nalazimo se u Dubravama 25, Kruščica, kod Arilja. Nakon rezervacije šaljemo detaljna uputstva i tačnu lokaciju, a na sajtu imate i dugme za navigaciju.",
  },
  {
    question: "Da li ima Wi-Fi i klima uređaj?",
    answer:
      "Da, kuća ima brz Wi-Fi i klima uređaj, kao i potpuno opremljenu kuhinju.",
  },
];

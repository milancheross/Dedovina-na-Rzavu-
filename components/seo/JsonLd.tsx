import { siteConfig } from "@/config/site";
import { reviewAggregate, faqItems, reviews } from "@/lib/content";

/**
 * Structured data (JSON-LD) for rich results:
 *  - LodgingBusiness with address, geo, amenities and aggregate rating
 *  - FAQPage from the on-page accordion
 *  - BreadcrumbList
 * Rendered once in the root layout.
 */
export function JsonLd() {
  const base = siteConfig.url;

  const lodging = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${base}/#lodging`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: base,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: "€€",
    image: [`${base}/og.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.village,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    amenityFeature: [
      "Privatna plaža",
      "Pristup reci",
      "Parking",
      "Wi-Fi",
      "Klima uređaj",
      "Opremljena kuhinja",
      "Roštilj",
      "Dvorište",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    petsAllowed: true,
    numberOfRooms: 1,
    checkinTime: siteConfig.hours.checkIn,
    checkoutTime: siteConfig.hours.checkOut,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviewAggregate.ratingValue,
      reviewCount: reviewAggregate.reviewCount,
      bestRating: reviewAggregate.bestRating,
    },
    review: reviews.slice(0, 3).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      reviewBody: r.text,
    })),
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Početna",
        item: base,
      },
    ],
  };

  const graph = [lodging, faq, breadcrumb];

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON in a script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

/**
 * Single source of truth for TechBeacon's business details and the
 * LocalBusiness JSON-LD. Fill the OPTIONAL fields below once confirmed;
 * anything left empty is omitted from the schema (never guessed).
 * Keep these identical to the Google Business Profile (NAP consistency).
 */
const SITE_URL = "https://techbeaconsolutions.com";

export const business = {
  name: "TechBeacon Solutions",
  url: `${SITE_URL}/`,
  email: "hello@techbeaconsolutions.com",
  telephone: "+91-9209652754",
  logo: `${SITE_URL}/favicon.png`,
  image: `${SITE_URL}/social-preview.jpg`,
  description:
    "Pune-based website development, custom software, SEO, digital marketing and AI & WhatsApp automation for small businesses and startups.",
  locality: "Pune",
  region: "Maharashtra",
  country: "IN",
  sameAs: [
    "https://www.linkedin.com/company/techbeacon-solutions",
    "https://www.instagram.com/techbeaconsolutions/",
    "https://www.facebook.com/techbeaconsolutions",
  ],

  // ---- OPTIONAL: fill when confirmed (omitted from schema while empty) ----
  streetAddress: "", // e.g. "Office 12, ABC Complex, Baner Road"
  postalCode: "", // e.g. "411045"
  geo: null as null | { latitude: number; longitude: number },
  googleBusinessProfileUrl: "", // the "maps.google.com/?cid=..." / share link
  priceRange: "", // e.g. "₹₹"
  // Days use schema.org names. Example:
  // { days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "10:00", closes: "19:00" }
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
};

const SERVICES = [
  "Website Development",
  "Custom Software Development",
  "Digital Marketing",
  "SEO & Local SEO",
  "AI & WhatsApp Automation",
];

export function buildLocalBusinessSchema() {
  const b = business;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: b.name,
    url: b.url,
    description: b.description,
    logo: { "@type": "ImageObject", url: b.logo },
    image: b.image,
    email: b.email,
    telephone: b.telephone,
    address: {
      "@type": "PostalAddress",
      ...(b.streetAddress && { streetAddress: b.streetAddress }),
      addressLocality: b.locality,
      addressRegion: b.region,
      ...(b.postalCode && { postalCode: b.postalCode }),
      addressCountry: b.country,
    },
    ...(b.geo && {
      geo: { "@type": "GeoCoordinates", ...b.geo },
    }),
    ...(b.googleBusinessProfileUrl && { hasMap: b.googleBusinessProfileUrl }),
    ...(b.priceRange && { priceRange: b.priceRange }),
    ...(b.openingHours.length > 0 && {
      openingHoursSpecification: b.openingHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    areaServed: { "@type": "City", name: b.locality },
    knowsAbout: SERVICES,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: b.telephone,
      email: b.email,
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
    sameAs: [
      ...b.sameAs,
      ...(b.googleBusinessProfileUrl ? [b.googleBusinessProfileUrl] : []),
    ],
  };
}

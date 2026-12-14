import { LAB } from "./lab";

/** Canonical origin. Change here if the site moves to a custom domain. */
export const SITE_URL = "https://mukkonam-labs.vercel.app";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: LAB.nameEn,
  alternateName: [LAB.nameTa, "MukkonamLabs"],
  description:
    "Blood testing and health packages in Mukkonam, serving Udumalaipettai (Udumalai) and Pollachi.",
  telephone: "+919842386473",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Balaji Complex, Mukkonam, Udumalaipettai to Pollachi Main Rd",
    addressLocality: "Udumalaipettai",
    addressRegion: "Tamil Nadu",
    postalCode: "642122",
    addressCountry: "IN",
  },
  areaServed: ["Mukkonam", "Udumalaipettai", "Udumalai", "Pollachi"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "06:30",
    closes: "21:00",
  },
  hasMap: LAB.mapUrl,
  sameAs: [LAB.mapUrl, "https://www.instagram.com/mukkonam_labs/"],
};

export const pageHead = (title: string, description: string, path: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${SITE_URL}${path}` },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
});

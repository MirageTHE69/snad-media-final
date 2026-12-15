import type { Metadata } from "next";
import { CONTACT } from "./data";

/* Live domain. Override with NEXT_PUBLIC_SITE_URL if it changes. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://snadmedia.com").replace(/\/$/, "");
export const SITE_NAME = "SNAD Media";
export const OG_IMAGE = "/og.jpg";
export const SOCIALS = [
  "https://www.instagram.com/snadmedia/",
  "https://in.linkedin.com/company/snadmedia",
  "https://www.facebook.com/snadmediaofficial/",
];

/** Title, description, canonical URL and share cards for one page. */
export function pageMeta({ title, description, path, image = OG_IMAGE }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: path, title, description, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Home › Section › Page breadcrumb for structured data. */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE_URL + it.path })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** The business itself: used on every page so Google can connect the site, the address and the social profiles. */
export const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      alternateName: "SNAD",
      url: SITE_URL,
      logo: `${SITE_URL}/img/snad-logo.webp`,
      image: `${SITE_URL}${OG_IMAGE}`,
      description: "Creative, media and technology agency in Alkapuri, Vadodara: branding, social media, performance marketing, websites, research, strategy and print.",
      email: CONTACT.email,
      telephone: CONTACT.tel,
      priceRange: "₹₹",
      address: { "@type": "PostalAddress", streetAddress: "23 Nandanvan Society, Faramji Rd, Alkapuri", addressLocality: "Vadodara", addressRegion: "Gujarat", postalCode: "390007", addressCountry: "IN" },
      geo: { "@type": "GeoCoordinates", latitude: 22.3106, longitude: 73.1726 },
      areaServed: ["Vadodara", "Gujarat", "India"],
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" }],
      sameAs: SOCIALS,
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#org` }, inLanguage: "en-IN" },
  ],
};

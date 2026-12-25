import React from "react";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://churchmead.org";

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      })),
    ],
  };
}

export const SCHOOL_ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Churchmead Church of England School",
  alternateName: "Churchmead School",
  slogan: "Life in all its fullness",
  url: SITE_URL,
  telephone: "+44-1753-211330",
  email: "office@churchmead.org",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Priory Way",
    addressLocality: "Datchet",
    addressRegion: "Berkshire",
    postalCode: "SL3 9JQ",
    addressCountry: "GB",
  },
  sameAs: ["https://churchmead.uk.arbor.sc/"],
};

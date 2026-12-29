const SITE = "https://techbeaconsolutions.com";
const ORG_ID = `${SITE}/#organization`;

export type FaqEntry = { question: string; answer: string };

export type ServiceSchemaInput = {
  name: string;
  serviceType: string | string[];
  description: string;
  path: string;
};

export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
}: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${SITE}${path}`,
    areaServed: {
      "@type": "City",
      name: "Pune",
      containedInPlace: { "@type": "State", name: "Maharashtra" },
    },
    provider: { "@id": ORG_ID },
  };
}

export function faqJsonLd(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** Breadcrumb trail: Home > Services > <page> */
export function serviceBreadcrumbJsonLd(pageName: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
      { "@type": "ListItem", position: 3, name: pageName, item: `${SITE}${path}` },
    ],
  };
}

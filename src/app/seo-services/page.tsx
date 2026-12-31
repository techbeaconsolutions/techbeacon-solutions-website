
import type { Metadata } from "next";
import SEOClient from "./SEOClient";
import JsonLd from "../components/common/JsonLd";
import { getService } from "../components/services/serviceData";
import {
  faqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceJsonLd,
} from "../lib/schema";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "SEO Company in Pune | SEO Services | TechBeacon Solutions",
  description:
    "SEO company in Pune helping businesses improve Google visibility, local search presence and website performance to generate qualified enquiries.",
  keywords: [
    "SEO company in Pune",
    "SEO services in Pune",
    "SEO agency Pune",
    "local SEO Pune",
    "technical SEO services",
    "website SEO optimization",
    "Google ranking services Pune",
    "small business SEO Pune",
    "digital marketing Pune",
    "TechBeacon Solutions",
  ],
  alternates: {
    canonical: "https://techbeaconsolutions.com/seo-services",
  },
  openGraph: {
    title: "SEO Company in Pune | TechBeacon Solutions",
    description:
      "Grow your business online with practical SEO strategies, local search optimization and lead-focused website improvements in Pune.",
    url: "https://techbeaconsolutions.com/seo-services",
    siteName: "TechBeacon Solutions",
    type: "website",
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "TechBeacon Solutions" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Company in Pune | TechBeacon Solutions",
    description:
      "Improve your Google visibility and attract relevant business enquiries with SEO services from TechBeacon Solutions.",
  },
};

const service = getService("/seo-services");

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service.schema),
          serviceBreadcrumbJsonLd(service.title, service.href),
          faqJsonLd(faqs),
        ]}
      />
      <main>
        <SEOClient />
      </main>
    </>
  );
}

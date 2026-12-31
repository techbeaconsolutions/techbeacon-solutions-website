
import type { Metadata } from "next";
import DigitalMarketingClient from "./DigitalMarketingClient";
import JsonLd from "../components/common/JsonLd";
import { getService } from "../components/services/serviceData";
import {
  faqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceJsonLd,
} from "../lib/schema";
import { faqs } from "./faqs";

const BASE_URL = "https://techbeaconsolutions.com";
const PAGE_URL = `${BASE_URL}/digital-marketing`;

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Pune | TechBeacon Solutions",

  description:
    "Digital marketing agency in Pune offering SEO, social media marketing, Google Ads, lead generation and performance marketing for local businesses.",

  keywords: [
    "Digital Marketing Agency in Pune",
    "Digital Marketing Company Pune",
    "Digital Marketing Services Pune",
    "SEO Services Pune",
    "Social Media Marketing Pune",
    "Google Ads Management Pune",
    "Lead Generation Services",
    "Performance Marketing",
    "Online Marketing Services",
    "TechBeacon Solutions",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Digital Marketing Agency in Pune | TechBeacon Solutions",
    description:
      "Reach the right audience, generate quality enquiries and grow your business with SEO, social media marketing, Google Ads and digital marketing solutions.",
    url: PAGE_URL,
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "TechBeacon Solutions" }],
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Pune | TechBeacon Solutions",
    description:
      "SEO, social media marketing, Google Ads and lead generation solutions for growing businesses.",
  },
};

const service = getService("/digital-marketing");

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
        <DigitalMarketingClient />
      </main>
    </>
  );
}

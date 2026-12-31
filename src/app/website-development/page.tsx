
import type { Metadata } from "next";
import WebsiteDevelopmentClient from "./WebsiteDevelopmentClient";
import JsonLd from "../components/common/JsonLd";
import { getService } from "../components/services/serviceData";
import {
  faqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceJsonLd,
} from "../lib/schema";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title:
    "Website Development Company in Pune | TechBeacon Solutions",

  description:
    "Website development company in Pune. TechBeacon Solutions builds responsive business websites, landing pages, e-commerce stores and web apps.",

  alternates: {
    canonical:
      "https://techbeaconsolutions.com/website-development",
  },

  openGraph: {
    title:
      "Website Development Company in Pune | TechBeacon Solutions",

    description:
      "Build a professional, responsive and SEO-friendly website for your Pune business with TechBeacon Solutions.",

    url: "https://techbeaconsolutions.com/website-development",
    siteName: "TechBeacon Solutions",
    type: "website",
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "TechBeacon Solutions" }],
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Website Development Company in Pune | TechBeacon Solutions",

    description:
      "Responsive business websites, landing pages, e-commerce websites and custom web solutions.",
  },
};

const service = getService("/website-development");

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
      <WebsiteDevelopmentClient />
    </>
  );
}

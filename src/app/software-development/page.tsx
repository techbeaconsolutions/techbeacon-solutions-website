import type { Metadata } from "next";
import SoftwareDevelopmentClient from "./SoftwareDevelopmentClient";
import JsonLd from "../components/common/JsonLd";
import { getService } from "../components/services/serviceData";
import {
  faqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceJsonLd,
} from "../lib/schema";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "Custom Software Development Company in Pune | TechBeacon",
  description:
    "Custom software development company in Pune building business applications, web platforms, dashboards and API integrations to your requirements.",
  alternates: {
    canonical: "https://techbeaconsolutions.com/software-development",
  },
  openGraph: {
    title: "Custom Software Development Company in Pune | TechBeacon Solutions",
    description:
      "Plan and build custom business software, web applications, dashboards, and integrations with TechBeacon Solutions in Pune.",
    url: "https://techbeaconsolutions.com/software-development",
    siteName: "TechBeacon Solutions",
    type: "website",
    images: [{ url: "/social-preview.jpg", width: 1200, height: 630, alt: "TechBeacon Solutions" }],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Company in Pune | TechBeacon",
    description:
      "Custom business software, web applications, dashboards, and API integrations for businesses in Pune.",
  },
};

const service = getService("/software-development");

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
      <SoftwareDevelopmentClient />
    </>
  );
}

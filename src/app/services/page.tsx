import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Digital Services in Pune | Web, Software, SEO & AI | TechBeacon",
  description:
    "Website development, custom software, SEO, digital marketing and AI & WhatsApp automation for businesses in Pune. Explore TechBeacon Solutions' services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Services in Pune | TechBeacon Solutions",
    description:
      "Website development, custom software, SEO, digital marketing and AI automation for Pune businesses.",
    url: "https://techbeaconsolutions.com/services",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.png", alt: "TechBeacon Solutions services" }],
  },
};

export default function Page() {
  return <ServicesClient />;
}

import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Web, Software, SEO & AI Services in Pune | TechBeacon",
  description:
    "Website development, custom software, SEO, digital marketing and AI & WhatsApp automation for businesses in Pune, from TechBeacon Solutions.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Services in Pune | TechBeacon Solutions",
    description:
      "Website development, custom software, SEO, digital marketing and AI automation for Pune businesses.",
    url: "https://techbeaconsolutions.com/services",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", alt: "TechBeacon Solutions services" }],
  },
};

export default function Page() {
  return (
    <main>
      <ServicesClient />
    </main>
  );
}

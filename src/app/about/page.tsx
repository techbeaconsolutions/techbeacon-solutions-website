import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About TechBeacon Solutions | IT & Digital Agency in Pune",
  description:
    "TechBeacon Solutions is a Pune-based team building websites, custom software, SEO, digital marketing and AI automation for small businesses and startups.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About TechBeacon Solutions | IT & Digital Agency in Pune",
    description:
      "Meet the Pune-based team behind TechBeacon Solutions: websites, software, SEO, digital marketing and AI automation.",
    url: "https://techbeaconsolutions.com/about",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", alt: "TechBeacon Solutions" }],
  },
};

export default function Page() {
  return (
    <main>
      <AboutClient asPage />
    </main>
  );
}

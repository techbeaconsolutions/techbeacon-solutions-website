import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Our Work: Websites & Software Projects | TechBeacon",
  description:
    "See websites, software and digital projects delivered by TechBeacon Solutions, a Pune-based web development and digital marketing company.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio | TechBeacon Solutions",
    description:
      "Websites, software and digital projects delivered by TechBeacon Solutions in Pune.",
    url: "https://techbeaconsolutions.com/portfolio",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", alt: "TechBeacon Solutions portfolio" }],
  },
};

export default function Page() {
  return (
    <main>
      <PortfolioClient asPage />
    </main>
  );
}

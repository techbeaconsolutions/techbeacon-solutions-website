import type { Metadata } from "next";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog | Web, SEO & Automation Insights | TechBeacon Solutions",
  description:
    "Practical guides on website development, SEO, digital marketing and AI automation for small businesses in Pune, from TechBeacon Solutions.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "TechBeacon Insights | Blog",
    description:
      "Practical guides on websites, SEO, digital marketing and AI automation for small businesses.",
    url: "https://techbeaconsolutions.com/blog",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.png", alt: "TechBeacon Insights" }],
  },
};

export default function Page() {
  return <BlogClient />;
}

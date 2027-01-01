import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TechBeacon Solutions",
    short_name: "TechBeacon",
    description:
      "Website development, custom software, SEO, digital marketing and AI & WhatsApp automation for businesses in Pune.",
    start_url: "/",
    scope: "/",
    display: "browser",
    lang: "en-IN",
    background_color: "#0b1120",
    theme_color: "#0b1120",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/favicon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

import type { Metadata, Viewport } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import Analytics from "./components/common/Analytics";
import "./globals.css";
import Header from "./components/layou/Header";
import Footer from "./components/layou/Footer";
import ScrollToTop from "./components/layou/ScrollToTop";
import SkipLink from "./components/layou/SkipLink";
import FloatingAuditCTA from "./components/layou/FloatingAuditCTA";
import LeadTracker from "./components/layou/LeadTracker";
import RevealObserver from "./components/layou/RevealObserver";
import EmotionRegistry from "./lib/EmotionRegistry";
import { buildLocalBusinessSchema } from "./lib/business";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dmsans",
});

export const viewport: Viewport = {
  themeColor: "#0b1120",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://techbeaconsolutions.com"),

  title: {
    default:
      "TechBeacon Solutions | Web Development & Digital Marketing",
    // Page-level titles already include the brand name.
    // Using "%s" prevents duplicate "| TechBeacon Solutions" suffixes.
    template: "%s",
  },

  description:
    "Grow your business with TechBeacon Solutions. Get professional website development, custom software, digital marketing, SEO and AI automation services in Pune.",

  applicationName: "TechBeacon Solutions",

  keywords: [
    "Website Development Company Pune",
    "Web Development Services Pune",
    "Digital Marketing Agency Pune",
    "SEO Services Pune",
    "Custom Software Development Company Pune",
    "AI Automation Services Pune",
    "WhatsApp Automation Pune",
    "WhatsApp Chatbot Pune",
    "Local SEO Pune",
    "SEO Company Pune",
    "Website Developer in Pune",
    "Web Design Company Pune",
    "Software Company Pune",
    "TechBeacon Solutions",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },

  openGraph: {
    title:
      "TechBeacon Solutions | Web Development & Digital Marketing",
    description:
      "Professional website development, digital marketing, SEO, software development and AI automation for growing businesses.",
    url: "https://techbeaconsolutions.com/",
    siteName: "TechBeacon Solutions",
    images: [
      {
        url: "/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "TechBeacon Solutions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "TechBeacon Solutions",
    description:
      "Web Development | Digital Marketing | SEO | Software Development | AI Automation",
    images: ["/social-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = buildLocalBusinessSchema();

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://techbeaconsolutions.com/#website",
    url: "https://techbeaconsolutions.com/",
    name: "TechBeacon Solutions",
    publisher: {
      "@id": "https://techbeaconsolutions.com/#organization",
    },
    inLanguage: "en-IN",
  };

  
return (
  <html lang="en-IN">

    <body className={`${poppins.variable} ${dmSans.variable}`}>
      <noscript>
        <style>{".rv:not(.rv-in){opacity:1}"}</style>
      </noscript>
      <EmotionRegistry>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <SkipLink />
        <Header />

        {children}

        <Footer />
        <ScrollToTop />
        <FloatingAuditCTA />
        <LeadTracker />
        <RevealObserver />
      </EmotionRegistry>

      <Analytics gaId="G-TZV72D7D5X" />
    </body>
  </html>
);
}

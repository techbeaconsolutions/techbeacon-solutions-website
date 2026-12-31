
import type { Metadata } from "next";
import AIWhatsAppAutomationClient from "./AIWhatsAppAutomationClient";
import JsonLd from "../components/common/JsonLd";
import { getService } from "../components/services/serviceData";
import {
  faqJsonLd,
  serviceBreadcrumbJsonLd,
  serviceJsonLd,
} from "../lib/schema";
import { faqs } from "./faqs";

export const metadata: Metadata = {
  title: "AI & WhatsApp Automation in Pune | TechBeacon Solutions",
  description:
    "AI and WhatsApp automation services in Pune to automate customer conversations, qualify leads and manage enquiries. Talk to TechBeacon Solutions.",
  keywords: [
    "AI automation services",
    "WhatsApp Business automation",
    "WhatsApp chatbot development",
    "WhatsApp chatbot Pune",
    "WhatsApp automation Pune",
    "AI chatbot development",
    "business process automation",
    "automated lead generation",
    "WhatsApp API integration",
    "AI customer support",
    "TechBeacon Solutions",
  ],
  alternates: {
    canonical: "https://techbeaconsolutions.com/ai-automation",
  },
  openGraph: {
    title: "AI & WhatsApp Automation in Pune | TechBeacon Solutions",
    description:
      "Work smarter with AI-powered customer conversations, WhatsApp automation, and connected business workflows.",
    url: "https://techbeaconsolutions.com/ai-automation",
    siteName: "TechBeacon Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/social-preview.jpg", alt: "TechBeacon Solutions" }],
  },
};

const service = getService("/ai-automation");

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
        <AIWhatsAppAutomationClient />
      </main>
    </>
  );
}

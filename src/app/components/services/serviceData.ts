import type { ServiceSchemaInput } from "../../lib/schema";

export type ServiceInfo = {
  href: string;
  title: string;
  summary: string;
  schema: ServiceSchemaInput;
};

/** Single registry of the five core services (links, copy, schema). */
export const SERVICES: ServiceInfo[] = [
  {
    href: "/website-development",
    title: "Website Development",
    summary:
      "Responsive business websites, landing pages and e-commerce stores built to generate enquiries.",
    schema: {
      name: "Website Development Services in Pune",
      serviceType: "Website Design and Development",
      description:
        "Responsive business websites, landing pages, e-commerce websites and custom web applications for businesses in Pune.",
      path: "/website-development",
    },
  },
  {
    href: "/software-development",
    title: "Custom Software Development",
    summary:
      "Business applications, dashboards and integrations built around how your team works.",
    schema: {
      name: "Custom Software Development Services in Pune",
      serviceType: "Custom Software Development",
      description:
        "Custom business software, web applications, dashboards and API integrations for businesses in Pune.",
      path: "/software-development",
    },
  },
  {
    href: "/digital-marketing",
    title: "Digital Marketing",
    summary:
      "Social media, Google Ads and lead generation plans for businesses in Pune.",
    schema: {
      name: "Digital Marketing Services in Pune",
      serviceType: [
        "Search Engine Optimization",
        "Social Media Marketing",
        "Google Ads Management",
        "Lead Generation",
        "Performance Marketing",
        "Analytics and Reporting",
      ],
      description:
        "Digital marketing solutions including SEO, social media marketing, Google Ads, lead generation, performance marketing and analytics for businesses in Pune.",
      path: "/digital-marketing",
    },
  },
  {
    href: "/seo-services",
    title: "SEO & Local SEO",
    summary:
      "Technical, on-page and local SEO to help Pune customers find your business on Google.",
    schema: {
      name: "SEO Services in Pune",
      serviceType: "Search Engine Optimization",
      description:
        "Technical SEO, on-page SEO, local SEO, keyword research and content optimization for businesses in Pune.",
      path: "/seo-services",
    },
  },
  {
    href: "/ai-automation",
    title: "AI & WhatsApp Automation",
    summary:
      "Chatbots and WhatsApp workflows that answer questions, capture leads and save time.",
    schema: {
      name: "AI & WhatsApp Automation Services in Pune",
      serviceType: "AI and WhatsApp Business Automation",
      description:
        "AI chatbots, WhatsApp Business automation and connected workflows for businesses in Pune.",
      path: "/ai-automation",
    },
  },
];

export const getService = (href: string) =>
  SERVICES.find((service) => service.href === href)!;

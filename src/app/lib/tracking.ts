import { sendGTMEvent } from "@next/third-parties/google";

export type LeadEvent =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "generate_lead";

/** Push a lead event to the GTM dataLayer. Safe to call from client code only. */
export function trackLead(
  event: LeadEvent,
  params: Record<string, string | undefined> = {},
) {
  if (typeof window === "undefined") return;
  sendGTMEvent({
    event,
    page_path: window.location.pathname,
    ...params,
  });
}

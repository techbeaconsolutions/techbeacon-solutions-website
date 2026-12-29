import { sendGAEvent } from "@next/third-parties/google";

export type LeadEvent =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "generate_lead";

/**
 * Send a lead event straight to GA4 (G-TZV72D7D5X, loaded in layout.tsx).
 * `generate_lead` is a GA4 recommended event; mark it as a key event in GA4.
 * Client-side only.
 */
export function trackLead(
  event: LeadEvent,
  params: Record<string, string | undefined> = {},
) {
  if (typeof window === "undefined") return;

  const cleaned = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined),
  );

  sendGAEvent("event", event, {
    page_path: window.location.pathname,
    ...cleaned,
  });
}

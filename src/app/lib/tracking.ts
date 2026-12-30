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

  // gtag() must push the `arguments` object itself, so a plain function is used.
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  })("event", event, {
    page_path: window.location.pathname,
    ...cleaned,
  });
}

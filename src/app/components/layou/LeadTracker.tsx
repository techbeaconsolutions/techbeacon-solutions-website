"use client";

import { useEffect } from "react";
import { trackLead } from "../../lib/tracking";

/**
 * Site-wide click tracking for lead links (WhatsApp, phone, email).
 * One delegated listener, so individual CTAs need no changes.
 */
export default function LeadTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const params = {
        link_url: href,
        link_text: (link.textContent || link.getAttribute("aria-label") || "")
          .trim()
          .slice(0, 80),
      };

      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
        trackLead("whatsapp_click", params);
      } else if (href.startsWith("tel:")) {
        trackLead("phone_click", params);
      } else if (href.startsWith("mailto:")) {
        trackLead("email_click", params);
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

// Contact form (EmailJS, form state, animations) loads only when needed.
const Contact = dynamic(() => import("../../contact/ContactPageClient"), {
  ssr: false,
});

/**
 * Defers the homepage contact section until it is near the viewport,
 * keeping the form's JavaScript out of the initial load. Reserves height
 * so the page doesn't jump, and loads immediately for `#contact` links.
 */
export default function LazyContact() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setShow(true), 0);
      return () => clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [show]);

  return (
    <div ref={ref}>
      {show ? (
        <Contact />
      ) : (
        <Box sx={{ minHeight: { xs: 900, md: 1000 }, bgcolor: "#080B16" }} />
      )}
    </div>
  );
}

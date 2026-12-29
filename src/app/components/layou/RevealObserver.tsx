"use client";

import { useEffect } from "react";

/**
 * Adds `rv-in` to `.rv` elements when they scroll into view (once).
 * Pairs with the CSS in globals.css; replaces framer-motion `whileInView`.
 * A MutationObserver picks up elements added later (route changes, lazy sections).
 */
export default function RevealObserver() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      document
        .querySelectorAll(".rv")
        .forEach((el) => el.classList.add("rv-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("rv-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    const watch = (root: ParentNode) => {
      root
        .querySelectorAll<HTMLElement>(".rv:not(.rv-in)")
        .forEach((el) => io.observe(el));
    };

    watch(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(".rv:not(.rv-in)")) io.observe(node);
          watch(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}

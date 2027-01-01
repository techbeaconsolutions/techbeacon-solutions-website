"use client";

/**
 * "Skip to main content" link for keyboard and screen-reader users.
 * Hidden until it receives keyboard focus (first Tab on any page), then
 * jumps focus straight to the page's <main> landmark.
 */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
      onClick={(event) => {
        const main = document.querySelector("main");
        if (!main) return;
        event.preventDefault();
        main.setAttribute("tabindex", "-1");
        main.focus();
        main.scrollIntoView();
      }}
    >
      Skip to main content
    </a>
  );
}

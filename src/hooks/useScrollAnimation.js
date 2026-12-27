"use client";

import { useEffect } from "react";

/**
 * Observes every `.reveal` element and toggles `.is-visible` when it
 * enters the viewport. Respects prefers-reduced-motion via CSS.
 * Pass the current pathname so elements on newly navigated pages are
 * observed too (the root layout itself never remounts).
 */
export function useScrollAnimation(pathname) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal:not(.is-visible)"));
    if (!els.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
}

export default useScrollAnimation;

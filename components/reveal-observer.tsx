"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Reveals every `[data-reveal]` element as it scrolls into view.
 * Lives in the root layout so it also covers client-side route changes and
 * cards injected later by filters or "load more" buttons.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    const revealAll = () =>
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
        .forEach((element) => element.classList.add("is-revealed"));

    /* Anything already inside the first viewport should show immediately. */
    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        element.classList.add("is-revealed");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    const observed = new Set<HTMLElement>();
    const observeNew = (root: ParentNode) => {
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
        .forEach((element) => {
          if (observed.has(element)) return;
          observed.add(element);
          observer.observe(element);
        });
    };

    observeNew(document);

    const mutationObserver = new MutationObserver((mutations) => {
      let added = false;
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length > 0) added = true;
      });
      if (added) observeNew(document);
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    /* Safety net: if observers misbehave (e.g. print or hidden panes), never
       leave content permanently invisible. */
    const fallback = window.setTimeout(revealAll, 4000);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}

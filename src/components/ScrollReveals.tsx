"use client";

import { useEffect } from "react";

const TARGETS =
  "main > section:not([data-reveal-group]), main [data-scroll-reveal], footer > div";

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const observed = new WeakSet<Element>();

    const clearStates = () => {
      for (const element of document.querySelectorAll("[data-reveal-state]")) {
        element.removeAttribute("data-reveal-state");
        element.removeAttribute("data-reveal-dir");
      }
    };

    const visibility = new IntersectionObserver(
      (entries) => {
        if (reduce.matches) return;

        for (const entry of entries) {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.setAttribute("data-reveal-state", "visible");
          } else if (!el.matches(":focus-within")) {
            el.setAttribute(
              "data-reveal-dir",
              entry.boundingClientRect.top < 56 ? "above" : "below"
            );
            el.setAttribute("data-reveal-state", "hidden");
          }
        }
      },
      { rootMargin: "-52px 0px -36px 0px", threshold: 0.08 }
    );

    function register() {
      if (reduce.matches) {
        clearStates();
        return;
      }

      for (const element of document.querySelectorAll(TARGETS)) {
        if (observed.has(element)) continue;
        observed.add(element);

        const rect = element.getBoundingClientRect();
        const inView =
          rect.top < window.innerHeight * 0.94 && rect.bottom > 56;

        if (inView) {
          element.setAttribute("data-reveal-state", "visible");
        } else {
          element.setAttribute(
            "data-reveal-dir",
            rect.top < 56 ? "above" : "below"
          );
          element.setAttribute("data-reveal-state", "hidden");
        }

        visibility.observe(element);
      }
    }

    register();

    const onReduceChange = () => {
      if (reduce.matches) {
        clearStates();
      } else {
        register();
      }
    };
    reduce.addEventListener("change", onReduceChange);

    // App Router can replace or stream content without remounting the root.
    const routes = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(register);
    });
    routes.observe(document.body, { childList: true, subtree: true });

    return () => {
      routes.disconnect();
      visibility.disconnect();
      reduce.removeEventListener("change", onReduceChange);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

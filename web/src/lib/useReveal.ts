"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Scroll-reveal every `[data-reveal]` inside the scope.
 *  - data-reveal            → fade up
 *  - data-reveal="scale"    → fade + scale in
 *  - data-reveal="mask"     → line slides up from a clipping parent
 * Elements revealed together are staggered automatically.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        gsap.set(els, { willChange: "transform, opacity" });

        ScrollTrigger.batch(els, {
          start: "top 88%",
          once: true,
          onEnter: (elements) => {
            const batch = elements as HTMLElement[];
            const fade = batch.filter((el) => !el.dataset.reveal);
            const scale = batch.filter((el) => el.dataset.reveal === "scale");
            const mask = batch.filter((el) => el.dataset.reveal === "mask");
            if (fade.length)
              gsap.fromTo(fade, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.08 });
            if (scale.length)
              gsap.fromTo(
                scale,
                { y: 40, scale: 0.94, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 1.5, stagger: 0.1 },
              );
            if (mask.length)
              gsap.fromTo(mask, { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.08 });
          },
        });

        // hide until revealed (set after batch so above-the-fold items still animate in)
        gsap.set(
          els.filter((el) => !el.dataset.reveal),
          { y: 48, opacity: 0 },
        );
        gsap.set(
          els.filter((el) => el.dataset.reveal === "scale"),
          { y: 40, scale: 0.94, opacity: 0 },
        );
        gsap.set(
          els.filter((el) => el.dataset.reveal === "mask"),
          { yPercent: 110 },
        );
      });
      return () => mm.revert();
    },
    { scope },
  );
}

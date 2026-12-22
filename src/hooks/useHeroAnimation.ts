"use client";
import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { input } from "@/lib/input";

/** Headline entrance, plus a scroll scrub that drives the headline and the camera */
export function useHeroAnimation(root: RefObject<HTMLElement | null>, reducedMotion: boolean) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => { input.scroll = reducedMotion ? 0 : self.progress; },
      });
      if (reducedMotion) return;
      gsap.from("[data-line]", { yPercent: 40, opacity: 0, duration: 1.2, stagger: 0.12, ease: "power4.out" });
      gsap.to("[data-headline]", {
        yPercent: 35, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [root, reducedMotion]);
}

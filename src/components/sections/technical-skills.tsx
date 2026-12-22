"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import SceneBoundary from "@/components/SceneBoundary";
import SphereFallback from "@/components/SphereFallback";
import SectionWrapper from "../ui/section-wrapper";
import { useHeroAnimation } from "@/hooks/useHeroAnimation";
import { useKeyboardInput } from "@/hooks/useKeyboardInput";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { input } from "@/lib/input";
import { CATEGORIES } from "@/lib/tech";
import { hasWebGL } from "@/lib/webgl";

// Three.js and the physics engine are only downloaded in the browser, after the page is readable
const TechStack3D = dynamic(() => import("@/components/TechStack3D"), { ssr: false });

const TechnicalSkillsSection = () => {
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const [active, setActive] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();

  useHeroAnimation(root, reducedMotion);
  useKeyboardInput(visible);

  useEffect(() => setWebgl(hasWebGL()), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.intersectionRatio > 0.35;
        setActive(entry.isIntersecting);
      },
      { threshold: [0, 0.35] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper
      id="technical-skills"
      className="w-full min-h-screen my-16 md:my-24 bg-transparent"
    >
      <div
        ref={root}
        className="relative min-h-svh w-full overflow-hidden flex flex-col justify-between py-20 md:py-24"
      >
        {/* Full-screen 3D Physics Spheres */}
        <div className="absolute inset-0">
          {webgl === false && <SphereFallback />}
          {webgl && (
            <SceneBoundary fallback={<SphereFallback />}>
              <TechStack3D active={active} reducedMotion={reducedMotion} />
            </SceneBoundary>
          )}
        </div>

        {/* Section headline */}
        <h2
          data-headline
          aria-label="My tech stack"
          className="pointer-events-none relative z-10 text-center font-black tracking-tight text-slate-200/90 leading-[0.9] text-[clamp(2.5rem,6vw,4.75rem)] select-none px-4"
        >
          <span data-line aria-hidden className="inline-block mr-3">
            MY TECH
          </span>
          <span data-line aria-hidden className="inline-block">
            STACK
          </span>
        </h2>

        {/* Left-side tech stack list (overlaid on full-screen canvas, no scrollbar) */}
        <div className="pointer-events-none relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 my-auto py-8">
          <div className="pointer-events-auto flex flex-col gap-3.5 max-w-md">
            {CATEGORIES.map((c) => (
              <div key={c.id} className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    input.poke = `${c.id}:`;
                  }}
                  className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
                >
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ background: c.accent, boxShadow: `0 0 8px ${c.accent}` }}
                  />
                  {c.title}
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {c.skills.map((s) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => {
                        if (s.icon) input.poke = `${c.id}:${s.name}`;
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white active:scale-95"
                    >
                      <span
                        aria-hidden
                        className="size-1.5 rounded-full"
                        style={{ background: c.accent }}
                      />
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Scatter button */}
        {webgl !== false && (
          <div className="pointer-events-none relative z-10 flex justify-center px-6">
            <button
              type="button"
              onClick={() => input.burst++}
              className="pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/5 px-5 py-2 text-xs font-semibold tracking-wide text-slate-200 backdrop-blur-md shadow-lg shadow-cyan-500/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-white hover:shadow-cyan-500/25 active:scale-95"
            >
              <Sparkles
                className="size-3.5 text-cyan-400 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                aria-hidden
              />
              Scatter
            </button>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default TechnicalSkillsSection;

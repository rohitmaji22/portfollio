"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

const SectionWrapper = ({ id, className, children, ...props }: SectionWrapperProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const isHero = id === "hero";
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    isHero ? [0, 0.7, 1] : [0, 0.2, 0.8, 1],
    isHero ? [1, 1, 0] : [0, 1, 1, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    isHero ? [0, 0.7, 1] : [0, 0.2, 0.8, 1],
    isHero ? [1, 1, 0.8] : [0.8, 1, 1, 0.8]
  );

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative", className)}
      {...props}
    >
      <motion.div
        style={{ opacity, scale }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;

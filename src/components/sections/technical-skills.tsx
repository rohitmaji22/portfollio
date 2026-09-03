"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "../ui/section-wrapper";
import {
  Shield,
  Wrench,
  Code2,
  Brain,
  Database,
  Monitor,
} from "lucide-react";

const skillCategories = [
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    icon: Shield,
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.15)",
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    skills: [
      "Ethical Hacking",
      "Vulnerability Assessment",
      "Network Security",
      "Wi-Fi Security",
    ],
  },
  {
    id: "tools",
    label: "Security Tools",
    icon: Wrench,
    color: "from-violet-500 to-purple-700",
    glow: "rgba(139,92,246,0.15)",
    border: "border-violet-500/30",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    skills: [
      "Kali Linux",
      "Wireshark",
      "Nmap",
      "Metasploit",
      "Burp Suite",
      "Parrot OS",
      "Ubuntu",
    ],
  },
  {
    id: "programming",
    label: "Programming",
    icon: Code2,
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.15)",
    border: "border-emerald-500/30",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    skills: ["Python", "Java", "C", "C++", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    id: "ml",
    label: "ML / Data",
    icon: Brain,
    color: "from-orange-500 to-rose-600",
    glow: "rgba(249,115,22,0.15)",
    border: "border-orange-500/30",
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Google Colab",
      "KNIME",
      "MATLAB",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    icon: Database,
    color: "from-sky-500 to-indigo-600",
    glow: "rgba(14,165,233,0.15)",
    border: "border-sky-500/30",
    iconBg: "bg-sky-500/10",
    iconColor: "text-sky-400",
    skills: ["MySQL", "Oracle", "MongoDB"],
  },
  {
    id: "platforms",
    label: "Platforms / Tools",
    icon: Monitor,
    color: "from-pink-500 to-fuchsia-600",
    glow: "rgba(236,72,153,0.15)",
    border: "border-pink-500/30",
    iconBg: "bg-pink-500/10",
    iconColor: "text-pink-400",
    skills: [
      "Linux",
      "Windows",
      "GitHub",
      "VS Code",
      "GCP",
      "PlatformIO",
      "Arduino",
      "Microsoft Office",
      "Looker",
    ],
  },
];

const SkillTag = ({
  skill,
  delay,
  iconColor,
}: {
  skill: string;
  delay: number;
  iconColor: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.35, delay, ease: "backOut" }}
      className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium
        bg-white/5 border border-white/10 text-slate-300
        hover:border-current hover:bg-white/10 transition-all cursor-default select-none`}
      style={{ "--tw-text-opacity": 1 } as React.CSSProperties}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full mr-2 ${iconColor.replace("text-", "bg-")}`}
      />
      {skill}
    </motion.span>
  );
};

const CategoryCard = ({
  category,
  index,
}: {
  category: (typeof skillCategories)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative rounded-2xl border ${category.border} bg-slate-900/60 backdrop-blur-sm overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}
      style={{ boxShadow: `0 0 40px ${category.glow}` }}
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${category.color}`} />

      {/* Subtle bg glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${category.glow} 0%, transparent 70%)`,
        }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className={`p-2.5 rounded-xl ${category.iconBg} border ${category.border}`}
          >
            <category.icon size={18} className={category.iconColor} />
          </div>
          <h3 className="text-white font-bold text-lg tracking-tight">
            {category.label}
          </h3>
          <span className="ml-auto text-xs font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
            {category.skills.length} skills
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill, i) => (
            <SkillTag
              key={skill}
              skill={skill}
              delay={index * 0.08 + i * 0.05}
              iconColor={category.iconColor}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const TechnicalSkillsSection = () => {
  const headingRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true });

  return (
    <SectionWrapper
      id="technical-skills"
      className="w-full py-24 bg-slate-950/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-cyan-500 text-sm font-mono font-semibold tracking-widest uppercase mb-3"
          >
            — What I Work With
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Skills
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-400 text-base md:text-lg max-w-xl mx-auto"
          >
            A curated set of tools, languages, and platforms I use to build
            secure and scalable solutions.
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isHeadingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
          />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TechnicalSkillsSection;

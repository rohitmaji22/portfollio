"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Shield, Code2, Brain, Trophy, Filter } from "lucide-react";
import { certificates, certificateCategories, Certificate } from "@/data/certificates";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Filter size={14} />,
  Cybersecurity: <Shield size={14} />,
  "AI & Data": <Brain size={14} />,
  Programming: <Code2 size={14} />,
  Achievement: <Trophy size={14} />,
};

const categoryColors: Record<string, string> = {
  Cybersecurity: "from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400",
  "AI & Data": "from-violet-500/20 to-purple-500/10 border-violet-500/30 text-violet-400",
  Programming: "from-emerald-500/20 to-green-500/10 border-emerald-500/30 text-emerald-400",
  Achievement: "from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400",
};

const badgeColors: Record<string, string> = {
  Cybersecurity: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "AI & Data": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Programming: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Achievement: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

function CertCard({ cert, index }: { cert: Certificate; index: number }) {
  const viewUrl = `https://drive.google.com/file/d/${cert.driveId}/view`;
  const colorClass = categoryColors[cert.category] ?? "from-slate-500/20 to-slate-400/10 border-slate-500/30 text-slate-400";
  const badgeClass = badgeColors[cert.category] ?? "bg-slate-500/10 text-slate-400 border-slate-500/20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.04 }}
      className="group relative"
    >
      {/* Glow on hover */}
      <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300`} />

      <div className="relative rounded-2xl bg-white/5 dark:bg-white/5 backdrop-blur-sm border border-white/10 p-5 flex flex-col gap-4 hover:border-white/20 transition-all duration-300 h-full">
        {/* Icon + category badge */}
        <div className="flex items-start justify-between gap-2">
          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${colorClass} border`}>
            <Award size={20} className="opacity-80" />
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full border ${badgeClass}`}>
            {cert.category}
          </span>
        </div>

        {/* Title & Issuer */}
        <div className="flex-1">
          <h3 className="text-slate-100 font-semibold text-sm leading-snug line-clamp-2">
            {cert.title}
          </h3>
          <p className="text-slate-500 dark:text-zinc-500 text-xs mt-1 font-mono">
            {cert.issuer}
          </p>
        </div>

        {/* View button */}
        <a
          href={viewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors group/link w-fit"
        >
          <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          View Certificate
        </a>
      </div>
    </motion.div>
  );
}

const CertificatesSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = activeCategory === "All"
    ? certificates
    : certificates.filter((c) => c.category === activeCategory);

  const counts = certificateCategories.reduce((acc, cat) => {
    acc[cat] = cat === "All" ? certificates.length : certificates.filter((c) => c.category === cat).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <SectionWrapper id="certificates" className="min-h-screen max-w-7xl mx-auto py-10">
      <SectionHeader
        id="certificates"
        className="relative mb-6"
        title={
          <>
            MY <br />
            CERTIFICATES
          </>
        }
      />

      <div ref={ref} className="px-4 md:px-8">
        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-8"
        >
          {[
            { label: "Total Certificates", value: certificates.length, color: "text-cyan-400" },
            { label: "Categories", value: certificateCategories.length - 1, color: "text-violet-400" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
              <span className="text-xs text-slate-500">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {certificateCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-500/25"
                  : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
            >
              {categoryIcons[cat]}
              {cat}
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeCategory === cat ? "bg-white/20" : "bg-white/10"}`}>
                {counts[cat]}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((cert, i) => (
              <CertCard key={cert.id} cert={cert} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default CertificatesSection;

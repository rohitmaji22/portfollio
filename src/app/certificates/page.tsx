"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Award,
  ExternalLink,
  Shield,
  Code2,
  Brain,
  Trophy,
  Filter,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { certificates, certificateCategories, Certificate } from "@/data/certificates";

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Filter size={14} />,
  Cybersecurity: <Shield size={14} />,
  "AI & Data": <Brain size={14} />,
  Programming: <Code2 size={14} />,
  Achievement: <Trophy size={14} />,
};

const categoryGlow: Record<string, string> = {
  Cybersecurity: "group-hover:shadow-cyan-500/20",
  "AI & Data": "group-hover:shadow-violet-500/20",
  Programming: "group-hover:shadow-emerald-500/20",
  Achievement: "group-hover:shadow-amber-500/20",
};

const categoryBorder: Record<string, string> = {
  Cybersecurity: "group-hover:border-cyan-500/40",
  "AI & Data": "group-hover:border-violet-500/40",
  Programming: "group-hover:border-emerald-500/40",
  Achievement: "group-hover:border-amber-500/40",
};

const categoryAccent: Record<string, string> = {
  Cybersecurity: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  "AI & Data": "text-violet-400 bg-violet-500/10 border-violet-500/20",
  Programming: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Achievement: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

const categoryIconBg: Record<string, string> = {
  Cybersecurity: "bg-cyan-500/10 text-cyan-400",
  "AI & Data": "bg-violet-500/10 text-violet-400",
  Programming: "bg-emerald-500/10 text-emerald-400",
  Achievement: "bg-amber-500/10 text-amber-400",
};

function CertCard({ cert, index }: { cert: Certificate; index: number }) {
  const viewUrl = `https://drive.google.com/file/d/${cert.driveId}/view`;
  const glow = categoryGlow[cert.category] ?? "";
  const border = categoryBorder[cert.category] ?? "";
  const accent = categoryAccent[cert.category] ?? "text-slate-400 bg-slate-500/10 border-slate-500/20";
  const iconBg = categoryIconBg[cert.category] ?? "bg-slate-500/10 text-slate-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.035 }}
      layout
      className={`group relative flex flex-col gap-4 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-5 
        transition-all duration-300 hover:bg-white/8 hover:shadow-xl ${glow} ${border}`}
    >
      {/* Top row: icon + badge */}
      <div className="flex items-start justify-between gap-2">
        <div className={`flex items-center justify-center w-9 h-9 rounded-xl ${iconBg}`}>
          <Award size={18} />
        </div>
        <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${accent}`}>
          {categoryIcons[cert.category]}
          {cert.category}
        </span>
      </div>

      {/* Title & issuer */}
      <div className="flex-1 min-h-[52px]">
        <h3 className="text-slate-100 font-semibold text-sm leading-snug line-clamp-2">
          {cert.title}
        </h3>
        <p className="text-zinc-500 text-xs mt-1.5 font-mono">{cert.issuer}</p>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/8" />

      {/* View link */}
      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-cyan-400 transition-colors w-fit group/link"
      >
        <ExternalLink
          size={11}
          className="group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform duration-200"
        />
        View Certificate
      </a>
    </motion.div>
  );
}

export default function CertificatesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true });

  const filtered =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const counts = certificateCategories.reduce(
    (acc, cat) => {
      acc[cat] =
        cat === "All"
          ? certificates.length
          : certificates.filter((c) => c.category === cat).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-screen bg-transparent text-white">
      {/* Background grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-20">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-cyan-400 transition-colors mb-10 group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-1 transition-transform duration-200"
            />
            Back to Portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <div ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent max-w-[80px]" />
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
                My Credentials
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-gothic leading-none tracking-tight">
              CERTIFICATES
            </h1>
            <p className="text-zinc-500 text-sm mt-4 max-w-xl">
              A curated collection of my professional certifications spanning cybersecurity,
              artificial intelligence, programming, and industry achievements.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-8">
              {[
                { label: "Total Certificates", value: certificates.length, color: "text-cyan-400" },
                { label: "Categories", value: certificateCategories.length - 1, color: "text-violet-400" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/8"
                >
                  <span className={`text-3xl font-bold ${s.color}`}>{s.value}</span>
                  <span className="text-xs text-zinc-500 leading-tight">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {certificateCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${
                    isActive
                      ? "bg-cyan-500 border-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                      : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {categoryIcons[cat]}
                  {cat}
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? "bg-white/25" : "bg-white/10"
                    }`}
                  >
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Certificate grid */}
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

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-zinc-600"
          >
            <Award size={40} className="mb-3 opacity-30" />
            <p className="text-sm">No certificates in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

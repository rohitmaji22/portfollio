"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Award,
  ExternalLink,
  ArrowLeft,
  X,
} from "lucide-react";
import Link from "next/link";
import { certificates, Certificate } from "@/data/certificates";

const categoryAccent: Record<string, string> = {
  Cybersecurity: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  "AI & Data": "text-violet-400 bg-violet-500/10 border-violet-500/20",
  Programming: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Achievement: "text-amber-400 bg-amber-500/10 border-amber-500/20",
};

const categoryGlowBorder: Record<string, string> = {
  Cybersecurity: "from-cyan-500/50 via-blue-500/30 to-cyan-400/50",
  "AI & Data": "from-violet-500/50 via-purple-500/30 to-fuchsia-400/50",
  Programming: "from-emerald-500/50 via-teal-500/30 to-green-400/50",
  Achievement: "from-amber-500/50 via-orange-500/30 to-yellow-400/50",
};

const categoryShadow: Record<string, string> = {
  Cybersecurity: "hover:shadow-cyan-500/25",
  "AI & Data": "hover:shadow-violet-500/25",
  Programming: "hover:shadow-emerald-500/25",
  Achievement: "hover:shadow-amber-500/25",
};

const categoryFallbackBg: Record<string, string> = {
  Cybersecurity: "from-slate-900 via-cyan-950/80 to-slate-900 border-cyan-500/30",
  "AI & Data": "from-slate-900 via-violet-950/80 to-slate-900 border-violet-500/30",
  Programming: "from-slate-900 via-emerald-950/80 to-slate-900 border-emerald-500/30",
  Achievement: "from-slate-900 via-amber-950/80 to-slate-900 border-amber-500/30",
};

// Cache rendered PDF first-page thumbnails so filtering tabs is instant
const thumbnailCache = new Map<string, string>();

function CertCard({
  cert,
  index,
  onSelect,
}: {
  cert: Certificate;
  index: number;
  onSelect: (cert: Certificate) => void;
}) {
  const [thumbSrc, setThumbSrc] = useState<string | null>(
    () => thumbnailCache.get(cert.file) ?? null
  );
  const [renderError, setRenderError] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (thumbSrc || renderError) return;
    let cancelled = false;

    const renderPdfThumbnail = async () => {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({ url: encodeURI(cert.file) });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdf.getPage(1);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 900;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          setRenderError(true);
          return;
        }

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        if (cancelled) return;

        const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
        thumbnailCache.set(cert.file, dataUrl);
        setThumbSrc(dataUrl);
      } catch {
        if (!cancelled) setRenderError(true);
      }
    };

    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      renderPdfThumbnail();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          renderPdfThumbnail();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [cert.file, thumbSrc, renderError]);

  const fallbackBg =
    categoryFallbackBg[cert.category] ??
    "from-slate-900 via-slate-800 to-slate-900 border-white/10";
  const accent =
    categoryAccent[cert.category] ??
    "text-slate-300 bg-slate-500/20 border-slate-400/20";
  const glowBorder =
    categoryGlowBorder[cert.category] ??
    "from-cyan-500/40 via-blue-500/20 to-cyan-400/40";
  const shadowGlow =
    categoryShadow[cert.category] ?? "hover:shadow-cyan-500/25";

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(cert)}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -12 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
        delay: index * 0.03,
        y: { type: "spring", stiffness: 280, damping: 20 },
        scale: { type: "spring", stiffness: 280, damping: 20 },
      }}
      layout
      className={`group relative aspect-[16/10] w-full rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shadow-lg shadow-black/40 hover:shadow-2xl ${shadowGlow} transition-shadow duration-300`}
      aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
    >
      {/* Animated gradient glow aura behind card */}
      <div
        className={`pointer-events-none absolute -inset-[1.5px] rounded-2xl bg-gradient-to-r ${glowBorder} opacity-0 blur-[2px] transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Card inner surface */}
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-zinc-900/90 ring-1 ring-white/10 group-hover:ring-white/25 transition-all duration-300">
        {/* Loading shimmer */}
        {!thumbSrc && !renderError && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/5 via-white/10 to-white/5" />
        )}

        {/* Certificate preview image */}
        {thumbSrc && !renderError ? (
          <img
            src={thumbSrc}
            alt={`${cert.title} — ${cert.issuer}`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : renderError ? (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${fallbackBg} border p-5 text-center`}
          >
            <Award size={32} className="mb-2 text-white/70" />
            <p className="line-clamp-2 text-sm font-semibold text-white">
              {cert.title}
            </p>
            <p className="mt-1 text-xs font-mono text-white/60">
              {cert.issuer}
            </p>
          </div>
        ) : null}

        {/* Glossy shine sweep across card on hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-out group-hover:translate-x-[200%]" />

        {/* Hover overlay with details */}
        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/90 via-black/35 to-black/15 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex justify-end">
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${accent}`}
            >
              {cert.category}
            </span>
          </div>
          <div className="flex items-end justify-between gap-3 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-white">
                {cert.title}
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs text-zinc-300">
                {cert.issuer}
              </p>
            </div>
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-110">
              <ExternalLink size={14} />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function CertModal({
  cert,
  onClose,
}: {
  cert: Certificate | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!cert) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold text-white md:text-lg">
                  {cert.title}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-zinc-400">
                  {cert.issuer} · {cert.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={encodeURI(cert.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-400"
                >
                  <ExternalLink size={12} />
                  Open
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Embedded preview */}
            <div className="relative aspect-[16/10] w-full bg-zinc-900">
              <iframe
                src={encodeURI(cert.file)}
                title={cert.title}
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function CertificatesPage() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true });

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
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <h1 className="text-5xl md:text-7xl font-bold font-gothic leading-none tracking-tight">
                CERTIFICATES
              </h1>
              <p className="text-zinc-500 text-sm max-w-md md:text-right">
                A curated collection of my professional certifications spanning cybersecurity,
                artificial intelligence, programming, and industry achievements.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Certificate grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {certificates.map((cert, i) => (
              <CertCard
                key={cert.id}
                cert={cert}
                index={i}
                onSelect={setSelectedCert}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CertModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </div>
  );
}

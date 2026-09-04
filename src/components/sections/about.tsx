"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "../ui/section-wrapper";
import { config } from "@/data/config";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { Shield, Code2, Network, Lock } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    label: "Cybersecurity",
    desc: "Ethical hacking & penetration testing",
  },
  {
    icon: Network,
    label: "Network Security",
    desc: "Traffic analysis & vulnerability scanning",
  },
  {
    icon: Code2,
    label: "Secure Coding",
    desc: "Python, C/C++, web security practices",
  },
  {
    icon: Lock,
    label: "Tools",
    desc: "Kali Linux, Wireshark, Metasploit, Burp Suite",
  },
];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper
      id="about"
      className="w-full min-h-screen flex items-center py-20"
    >
      <div
        ref={ref}
        className="w-full max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-20 items-center"
      >
        {/* ── LEFT: Photo sliding down-left ── */}
        <motion.div
          initial={{ opacity: 0, x: -120, y: -60 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex justify-center md:justify-start relative"
        >
          {/* Decorative glow ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-cyan-500/10 blur-3xl" />
          </div>

          {/* Card frame */}
          <div className="relative w-64 md:w-80 lg:w-96">
            {/* Glowing border */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-500/40 via-blue-500/20 to-transparent blur-sm" />

            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm shadow-2xl">
              <Image
                src="/assets/profile.png"
                alt={config.author}
                width={400}
                height={500}
                className="object-cover w-full h-auto"
                priority
              />
              {/* Bottom overlay badge */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-semibold text-lg">{config.author}</p>
                <p className="text-cyan-400 text-sm font-mono">
                  Cybersecurity Professional
                </p>
              </div>
            </div>

            {/* Floating status badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-green-400/30 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Open to Work
            </motion.div>
          </div>
        </motion.div>

        {/* ── RIGHT: About text sliding in from right ── */}
        <div className="flex flex-col gap-6">
          {/* Section label */}
          <motion.p
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-cyan-500 dark:text-cyan-400 text-sm font-mono font-semibold tracking-widest uppercase"
          >
            — About Me
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white leading-tight"
          >
            Protecting the digital{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              world
            </span>
            , one vulnerability at a time.
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="text-slate-600 dark:text-zinc-400 text-base md:text-lg leading-relaxed"
          >
            {config.description.long}
          </motion.p>

          {/* Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
            className="grid grid-cols-2 gap-3 mt-2"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: 0.55 + i * 0.1,
                }}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-cyan-500/40 transition-colors group"
              >
                <div className="mt-0.5 p-1.5 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                  <item.icon size={16} className="text-cyan-500" />
                </div>
                <div>
                  <p className="text-slate-800 dark:text-white text-sm font-semibold">
                    {item.label}
                  </p>
                  <p className="text-slate-500 dark:text-zinc-500 text-xs mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.75 }}
            className="flex gap-3 mt-2"
          >
            {[
              { href: config.social.github, Icon: SiGithub, label: "GitHub" },
              { href: config.social.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
              { href: config.social.instagram, Icon: SiInstagram, label: "Instagram" },
            ].map(({ href, Icon, label }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                aria-label={label}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-400 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all text-sm font-medium"
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;

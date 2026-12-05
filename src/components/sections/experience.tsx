"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { Badge } from "../ui/badge";
import SectionWrapper from "../ui/section-wrapper";
import { GraduationCap, Briefcase, Calendar, Building2 } from "lucide-react";

// ── Data split ────────────────────────────────────────────────
// IDs 2,3,4 → Education   |   IDs 5,1 → Internships (ElevanceSkills, Ardent)
const EDUCATION = EXPERIENCE.filter((e) => ![1, 5].includes(e.id)).sort(
  (a, b) => a.id - b.id
);
const INTERNSHIPS = EXPERIENCE.filter((e) => [1, 5].includes(e.id));

// Strip CGPA / percentage lines from descriptions
const cleanDesc = (desc: string[]) =>
  desc.filter(
    (d) => !/cgpa|percentage|\d+\.\d+%/i.test(d)
  );

// ── Sub-components ────────────────────────────────────────────

const TimelineDot = ({ color }: { color: string }) => (
  <span
    className={`absolute -left-[9px] top-5 w-4 h-4 rounded-full border-2 border-slate-900 ${color} shadow-lg`}
  />
);

const EducationCard = ({
  exp,
  index,
}: {
  exp: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-6 border-l border-slate-700/60 flex-1 flex flex-col"
    >
      <TimelineDot color="bg-cyan-500" />

      <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 hover:border-cyan-500/30 hover:bg-white/8 transition-all duration-300 group flex flex-col justify-center">
        {/* Date badge */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-3">
          <Calendar size={11} className="text-cyan-500" />
          {exp.startDate} — {exp.endDate}
        </div>

        <h3 className="text-white font-bold text-base leading-tight mb-1 group-hover:text-cyan-300 transition-colors">
          {exp.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
          <Building2 size={11} className="text-slate-500" />
          {exp.company}
        </div>

        {cleanDesc(exp.description).length > 0 && (
          <ul className="space-y-1.5 mt-3">
            {cleanDesc(exp.description).map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-cyan-500/60 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        )}

        {exp.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {Array.from(new Set(exp.skills)).map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              if (!skill) return null;
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-[10px] font-normal bg-white/5 border-white/10 hover:bg-white/10 transition-colors"
                >
                  <img src={skill.icon} alt={skill.label} className="w-3 h-3 object-contain" />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const InternshipCard = ({
  exp,
  index,
}: {
  exp: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12 + 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex-1 flex flex-col"
    >
      {/* Featured glow card */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/30 via-blue-500/10 to-transparent blur-sm" />

      <div className="relative flex-1 rounded-2xl border border-violet-500/30 bg-slate-900/80 backdrop-blur-sm p-5 hover:border-violet-400/50 transition-all duration-300 group flex flex-col justify-center">
        {/* Top accent */}
        <div className="h-0.5 w-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full mb-3.5" />

        {/* Badge */}
        <span className="inline-flex w-fit items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-0.5 rounded-full mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          INTERNSHIP
        </span>

        {/* Date */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-2">
          <Calendar size={11} className="text-violet-400" />
          {exp.startDate} — {exp.endDate}
        </div>

        <h3 className="text-white font-bold text-base leading-tight mb-1 group-hover:text-violet-300 transition-colors">
          {exp.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
          <Building2 size={12} className="text-slate-500" />
          <span className="font-medium text-slate-300">{exp.company}</span>
        </div>

        {/* Description */}
        <ul className="space-y-1.5">
          {cleanDesc(exp.description).map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-violet-500/70 flex-shrink-0" />
              {point}
            </li>
          ))}
        </ul>

        {/* Skills */}
        {exp.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
            {Array.from(new Set(exp.skills)).map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              if (!skill) return null;
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-xs font-normal bg-violet-500/10 border-violet-500/20 hover:bg-violet-500/20 text-violet-300 transition-colors"
                >
                  <img src={skill.icon} alt={skill.label} className="w-3.5 h-3.5 object-contain" />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ── Main Section ──────────────────────────────────────────────

const ExperienceSection = () => {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true });

  return (
    <SectionWrapper
      id="experience"
      className="w-full min-h-screen flex flex-col justify-center py-28 md:py-36"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Heading ── */}
        <div ref={headRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-cyan-500 text-sm font-mono font-semibold tracking-widest uppercase mb-3"
          >
            — My Journey
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Education &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-500">
              Experience
            </span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mx-auto mt-6 w-24 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent"
          />
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-stretch">

          {/* LEFT — Education */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2.5 mb-8"
            >
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                <GraduationCap size={18} className="text-cyan-400" />
              </div>
              <h3 className="text-white font-bold text-xl tracking-tight">Education</h3>
            </motion.div>

            <div className="flex-1 flex flex-col gap-6">
              {EDUCATION.map((exp, i) => (
                <EducationCard key={exp.id} exp={exp} index={i} />
              ))}
            </div>
          </div>

          {/* RIGHT — Internship */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex items-center gap-2.5 mb-8"
            >
              <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <Briefcase size={18} className="text-violet-400" />
              </div>
              <h3 className="text-white font-bold text-xl tracking-tight">Internship</h3>
            </motion.div>

            <div className="flex-1 flex flex-col gap-6">
              {INTERNSHIPS.map((exp, i) => (
                <InternshipCard key={exp.id} exp={exp} index={i} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;

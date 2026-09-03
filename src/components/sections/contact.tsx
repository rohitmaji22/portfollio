"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        <>
          LET&apos;S WORK <br />
          TOGETHER
        </>} />
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4 gap-12 items-center">

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <Card className="min-w-7xl bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
            <CardHeader>
              <CardTitle className="text-4xl">Contact Form</CardTitle>
              <CardDescription>
                Please contact me directly at{" "}
                <a
                  target="_blank"
                  href={`mailto:${config.email}`}
                  className="text-gray-200 cursor-can-hover rounded-lg"
                >
                  {config.email.replace(/@/g, "(at)")}
                </a>{" "}
                or drop your info here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="hidden md:flex items-center justify-center mt-10 md:mt-20"
        >
          <div className="relative flex justify-center">
            {/* Decorative glow ring */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-cyan-500/10 blur-3xl" />
            </div>

            {/* Card frame */}
            <div className="relative w-64 md:w-72 lg:w-80">
              {/* Glowing gradient border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-500/50 via-blue-500/20 to-transparent blur-sm" />

              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm shadow-2xl">
                <Image
                  src="/assets/profile.png"
                  alt={config.author}
                  width={380}
                  height={460}
                  className="object-cover w-full h-auto"
                  priority
                />
                {/* Bottom name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-semibold text-lg">{config.author}</p>
                  <p className="text-cyan-400 text-sm font-mono">Cybersecurity Professional</p>
                </div>
              </div>

              {/* Floating availability badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-green-400/30 flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Available for Hire
              </motion.div>
            </div>
          </div>
        </motion.div>

      </div>
    </SectionWrapper>
  );
};
export default ContactSection;


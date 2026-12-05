import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";
import AnimatedProfile from "../animated-profile";

const HeroSection = () => {
  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen overflow-hidden")}>
      {/* Two-column layout: text left, profile right on md+; stacked (profile above) on mobile */}
      <div className="flex flex-col md:flex-row h-screen w-full">
        {/* Left column — text content */}
        {/* Right column — animated profile (top on mobile, right on desktop) */}
        <div className="order-1 md:order-2 h-[45vh] md:h-auto md:flex-1 flex items-end md:items-center justify-center z-[2] pt-16 md:pt-0">
          <AnimatedProfile imagePath="/assets/profile.png" className="w-44 h-44 sm:w-52 sm:h-52 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] xl:w-[32rem] xl:h-[32rem]" />
        </div>

        {/* Left column — text content (bottom on mobile, left on desktop) */}
        <div
          className={cn(
            "order-2 md:order-1 flex-1 z-[2]",
            "flex flex-col justify-center items-center md:items-start",
            "px-6 pb-10 md:px-12 lg:px-20 xl:px-28",
            "pt-2 md:pt-0"
          )}
        >
          <div className="flex flex-col">
            <BlurIn delay={0.7}>
              <p
                className={cn(
                  "self-start font-thin text-md text-slate-500 dark:text-zinc-400",
                  "cursor-default font-gothic sm:text-xl md:text-xl whitespace-nowrap"
                )}
              >
                Hi, I am
              </p>
            </BlurIn>

            <BlurIn delay={1}>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <h1
                    className={cn(
                      "leading-none font-thin text-slate-800 dark:text-white text-left",
                      "text-7xl sm:text-8xl md:text-7xl lg:text-8xl xl:text-9xl",
                      "cursor-default font-gothic"
                    )}
                  >
                    {config.author.split(" ")[0]}
                    <br />
                    {config.author.split(" ")[1]}
                  </h1>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  className="dark:bg-white dark:text-black"
                >
                  welcome to my portfolio
                </TooltipContent>
              </Tooltip>
            </BlurIn>

            <BlurIn delay={1.2}>
              <p
                className={cn(
                  "self-start mt-3 font-thin text-md text-slate-500 dark:text-zinc-400",
                  "cursor-default font-gothic sm:text-xl md:text-xl whitespace-nowrap"
                )}
              >
                Aspiring Cybersecurity Professional
              </p>
            </BlurIn>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link
                href="/assets/nav-link-previews/resume.pdf"
                target="_blank"
              >
                <BoxReveal delay={2} width="100%">
                  <Button className="flex items-center gap-2 w-full">
                    <File size={20} />
                    <span>Resume</span>
                  </Button>
                </BoxReveal>
              </Link>

              <div className="flex items-center gap-3 flex-wrap">
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Link href="#contact">
                      <Button variant="outline">
                        Hire Me
                      </Button>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>pls 🥹 🙏</p>
                  </TooltipContent>
                </Tooltip>

                <Link href="https://www.instagram.com/hit.ro.in/" target="_blank">
                  <Button variant="outline" size="icon">
                    <SiInstagram size={20} />
                  </Button>
                </Link>
                <Link href="https://github.com/rohitmaji22" target="_blank" className="cursor-can-hover">
                  <Button variant="outline" size="icon">
                    <SiGithub size={20} />
                  </Button>
                </Link>
                <Link href="https://www.linkedin.com/in/rohit-maji-22oct2004" target="_blank" className="cursor-can-hover">
                  <Button variant="outline" size="icon">
                    <FaLinkedin size={20} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;

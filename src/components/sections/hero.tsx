import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Github, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";
import AnimatedProfile from "../animated-profile";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen overflow-hidden")}>
      <div className="grid md:grid-cols-2 h-screen">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col xl:flex-row items-center xl:items-start gap-8 w-full">
              <div className="flex flex-col">
                <div>
                  <BlurIn delay={0.7}>
                    <p
                      className={cn(
                        "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                        "cursor-default font-gothic sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                      )}
                    >
                      Hi, I am
                      <br className="md:hidden" />
                    </p>
                  </BlurIn>

                  <BlurIn delay={1}>
                    <Tooltip delayDuration={300}>
                      <TooltipTrigger asChild>
                        <h1
                          className={cn(
                            "-ml-[6px] leading-none font-thin text-transparent text-slate-800 text-left",
                            "font-thin text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                            "cursor-default text-edge-outline font-gothic "
                          )}
                        >
                          {config.author.split(" ")[0]}
                          <br className="md:block hiidden" />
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
                  {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
                  <BlurIn delay={1.2}>
                    <p
                      className={cn(
                        "md:self-start md:mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                        "cursor-default font-gothic sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                      )}
                    >
                      Aspiring Cybersecurity Professional
                    </p>
                  </BlurIn>
                </div>
                <div className="mt-8 flex flex-col gap-3 w-fit">
                  <Link
                    href={
                      "/assets/nav-link-previews/resume.pdf"
                    }
                    target="_blank"
                    className="flex-1"
                  >
                    <BoxReveal delay={2} width="100%" >
                      <Button className="flex items-center gap-2 w-full">
                        <File size={24} />
                        <p>Resume</p>
                      </Button>
                    </BoxReveal>
                  </Link>
                  <div className="md:self-start flex gap-3">
                    <Tooltip delayDuration={300}>
                      <TooltipTrigger asChild>
                        <Link href={"#contact"}>
                          <Button
                            variant={"outline"}
                            className="block w-full overflow-hidden"
                          >
                            Hire Me
                          </Button>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="bottom">
                        <p>pls 🥹 🙏</p>
                      </TooltipContent>
                    </Tooltip>
                    <div className="flex items-center h-full gap-2">
                      <Link
                        href="https://www.instagram.com/hit.ro.in/"
                        target="_blank"
                      >
                        <Button variant={"outline"}>
                          <SiInstagram size={24} />
                        </Button>
                      </Link>
                      <Link
                        href="https://github.com/rohitmaji22"
                        target="_blank"
                        className="cursor-can-hover"
                      >
                        <Button variant={"outline"}>
                          <SiGithub size={24} />
                        </Button>
                      </Link>
                      <Link
                        href="https://www.linkedin.com/in/rohit-maji-22oct2004"
                        target="_blank"
                        className="cursor-can-hover"
                      >
                        <Button variant={"outline"}>
                          <FaLinkedin size={24} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="col-span-1 flex items-center justify-center relative z-[2] h-screen overflow-hidden">
          <AnimatedProfile imagePath="/assets/profile.png" />
        </div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;

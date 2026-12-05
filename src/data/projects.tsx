import AceTernityLogo from "@/components/logos/aceternity";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, BrainCircuit, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiChakraui,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReactquery,
  SiSanity,
  SiShadcnui,
  SiSocketdotio,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  chakra: {
    title: "Chakra UI",
    bg: "black",
    fg: "white",
    icon: <SiChakraui />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  prisma: {
    title: "prisma",
    bg: "black",
    fg: "white",
    icon: <SiPrisma />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  reactQuery: {
    title: "React Query",
    bg: "black",
    fg: "white",
    icon: <SiReactquery />,
  },
  shadcn: {
    title: "ShanCN UI",
    bg: "black",
    fg: "white",
    icon: <SiShadcnui />,
  },
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: {
    title: "Tailwind",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  sockerio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  vue: {
    title: "Vue.js",
    bg: "black",
    fg: "white",
    icon: <SiVuedotjs />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  sanity: {
    title: "Sanity",
    bg: "black",
    fg: "white",
    icon: <SiSanity />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  gsap: {
    title: "GSAP",
    bg: "black",
    fg: "white",
    icon: "",
  },
  framerMotion: {
    title: "Framer Motion",
    bg: "black",
    fg: "white",
    icon: <TbBrandFramerMotion />,
  },
  supabase: {
    title: "Supabase",
    bg: "black",
    fg: "white",
    icon: <SiSupabase />,
  },
  sqlite: {
    title: "SQLite",
    bg: "black",
    fg: "white",
    icon: <SiSqlite />,
  },
  ml: {
    title: "Machine Learning",
    bg: "black",
    fg: "white",
    icon: <BrainCircuit className="w-full h-full" />,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "malware-detection",
    category: "Cybersecurity / ML",
    title: "Malware Detection System",
    src: "/assets/projects-screenshots/malware-detector.png",
    screenshots: ["malware-detector.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.python,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.ml,
      ],
    },
    live: "#",
    github: "https://github.com/07ankitraj/Malware-Detection-System",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A multi-layered Malware Detection System featuring static analysis, machine learning heuristics (Random Forest Classifier), signature verification via a local SQLite database, and real-time directory monitoring with desktop notifications.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Contributions</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">Developed a hybrid detection pipeline combining SHA-256 hash matching, YARA rules, and PE structural checks.</li>
            <li className="font-mono">Trained and integrated a Random Forest Classifier on structural PE header features to detect zero-day threats.</li>
            <li className="font-mono">Implemented real-time filesystem monitoring using the Watchdog library with cross-platform desktop notifications.</li>
            <li className="font-mono">Built a dark-themed Tkinter GUI dashboard for scan configuration, real-time logging, and signature DB searches.</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "keylogger",
    category: "Cybersecurity",
    title: "KeyTraceX",
    src: "/assets/projects-screenshots/keytracex.png",
    screenshots: ["keytracex.png"],
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.python],
    },
    live: "https://rohitmaji22.github.io/KeyTraceX/",
    github: "https://github.com/rohitmaji22/KeyTraceX",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            A stealthy Python-based keylogger system (KeyTraceX) designed for authorized security auditing. It captures keystrokes, encrypts logs using AES-256, and features auto-deletion and report generation.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Contributions</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">Developed a stealthy Python-based keylogger to capture and record keystrokes.</li>
            <li className="font-mono">Integrated AES-256 encryption to securely store logs.</li>
            <li className="font-mono">Implemented session-based dynamic key generation for enhanced data protection.</li>
            <li className="font-mono">Added Stealth Mode and Auto Log Deletion features for privacy.</li>
            <li className="font-mono">Configured automated report generation for security auditing.</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "espdeauther",
    category: "Networking",
    title: "ESP Deauther",
    src: "/assets/projects-screenshots/esp-deauther.jpg",
    screenshots: ["esp-deauther.jpg"],
    skills: {
      frontend: [],
      backend: [],
    },
    live: "",
    github: "https://github.com/rohitmaji22/Esp-Deauther",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Developed a Wi-Fi deauthentication tool using the ESP8266 microcontroller and programmed via PlatformIO to demonstrate wireless vulnerabilities.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Contributions</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">Implemented core logic for packet injection.</li>
            <li className="font-mono">Designed a web interface for attack control using HTML/CSS.</li>
            <li className="font-mono">Ensured safe test environment compliance.</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "passwordchecker",
    category: "Security Tool",
    title: "Passify",
    src: "/assets/projects-screenshots/passify.png",
    screenshots: ["passify.png"],
    skills: {
      frontend: [PROJECT_SKILLS.js],
      backend: [PROJECT_SKILLS.python],
    },
    live: "https://rohitmaji22.github.io/Passify/",
    github: "",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Passify is an interactive Password Strength Checker that evaluates user passwords against multiple complexity rules, calculates estimated time to crack, and emphasizes user privacy by never storing any data.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Contributions</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">Developed the core validation logic for checking password complexity parameters (length, casing, digits, and special symbols).</li>
            <li className="font-mono">Implemented real-time crack-time estimation algorithms to educate users on password entropy.</li>
            <li className="font-mono">Designed a clean, dark-themed responsive interface keeping all data processing local for privacy.</li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "3d-portfolio",
    category: "Web Application",
    title: "3D Developer Portfolio",
    src: "/assets/projects-screenshots/portfolio/landing.png",
    screenshots: ["landing.png", "navbar.png", "project.png", "projects.png", "skills.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.framerMotion,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    live: "/",
    github: "https://github.com/Rohit-Maji/3d-portfolio",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            An interactive 3D developer portfolio built with Next.js, Framer Motion, and Spline. It features a fully functional 3D keyboard for interactive skill discovery, dynamic animations, and high-performance layouts.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Features</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono">Developed an interactive 3D keyboard scene in Spline with hover-responsive keycaps.</li>
            <li className="font-mono">Created smooth scrolling, page transitions, and reveal effects using GSAP and Framer Motion.</li>
            <li className="font-mono">Configured Tailwind CSS and next-themes for seamless light and dark mode styling.</li>
            <li className="font-mono">Integrated form handling and automated email delivery using Resend API.</li>
          </ul>
        </div>
      );
    },
  },

];
export default projects;

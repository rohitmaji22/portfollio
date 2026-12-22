import {
  siArduino, siBurpsuite, siC, siCplusplus, siCss, siGithub, siGooglecloud, siGooglecolab, siHtml5,
  siJavascript, siKalilinux, siKnime, siLinux, siLooker, siMetasploit, siMongodb, siMysql, siNumpy,
  siOpenjdk, siPandas, siParrotsecurity, siPlatformio, siPython, siScikitlearn, siUbuntu, siWireshark,
  type SimpleIcon,
} from "simple-icons";

export interface Skill {
  name: string;
  /** Skills without one are drawn as lettering */
  icon?: SimpleIcon;
}

export interface Category {
  id: string;
  title: string;
  /** Accent used on the cards */
  accent: string;
  /** Deeper shade of the accent for the spheres, so white lettering stays readable */
  base: string;
  skills: Skill[];
}

const s = (name: string, icon?: SimpleIcon): Skill => ({ name, icon });

/** Edit this list to change the spheres, the category buttons and the cards together */
export const CATEGORIES: Category[] = [
  { id: "security", title: "Cybersecurity", accent: "#22d3ee", base: "#0891b2", skills: [
    s("Ethical Hacking"), s("Vulnerability Assessment"), s("Network Security"), s("Wi-Fi Security"),
  ] },
  { id: "tools", title: "Security Tools", accent: "#c084fc", base: "#7c3aed", skills: [
    s("Kali Linux", siKalilinux), s("Wireshark", siWireshark), s("Nmap"), s("Metasploit", siMetasploit),
    s("Burp Suite", siBurpsuite), s("Parrot OS", siParrotsecurity), s("Ubuntu", siUbuntu),
  ] },
  { id: "programming", title: "Programming", accent: "#34d399", base: "#059669", skills: [
    s("Python", siPython), s("Java", siOpenjdk), s("C", siC), s("C++", siCplusplus),
    s("JavaScript", siJavascript), s("HTML", siHtml5), s("CSS", siCss), s("SQL"),
  ] },
  { id: "data", title: "ML / Data", accent: "#fb923c", base: "#ea580c", skills: [
    s("Scikit-learn", siScikitlearn), s("Pandas", siPandas), s("NumPy", siNumpy), s("Matplotlib"),
    s("Google Colab", siGooglecolab), s("KNIME", siKnime), s("MATLAB"),
  ] },
  { id: "databases", title: "Databases", accent: "#38bdf8", base: "#2563eb", skills: [
    s("MySQL", siMysql), s("Oracle"), s("MongoDB", siMongodb),
  ] },
  { id: "platforms", title: "Platforms / Tools", accent: "#f472b6", base: "#db2777", skills: [
    s("Linux", siLinux), s("Windows"), s("GitHub", siGithub), s("VS Code"), s("GCP", siGooglecloud),
    s("PlatformIO", siPlatformio), s("Arduino", siArduino), s("Microsoft Office"), s("Looker", siLooker),
  ] },
];

export interface SphereSpec {
  /** "category:Skill name" */
  key: string;
  skill: Skill;
  color: string;
  radius: number;
}

/** Categories with at least one logo, which are the ones that have spheres */
export const SPHERE_CATEGORIES = CATEGORIES.filter((c) => c.skills.some((k) => k.icon));

/** One sphere per skill that has a logo, mixed across categories so the colours spread through the cluster */
export function buildSpheres(compact: boolean): SphereSpec[] {
  const scale = compact ? 0.78 : 1;
  const longest = Math.max(...CATEGORIES.map((c) => c.skills.length));
  const specs: SphereSpec[] = [];
  for (let i = 0; i < longest; i++) {
    for (const c of CATEGORIES) {
      const skill = c.skills[i];
      if (!skill?.icon) continue;
      const radius = scale * [1.08, 0.96, 0.86][specs.length % 3];
      specs.push({ key: `${c.id}:${skill.name}`, skill, color: c.base, radius });
    }
  }
  return specs;
}

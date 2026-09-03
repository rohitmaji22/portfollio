const config = {
  title: "Rohit Maji | Portfolio",
  description: {
    long: "Aspiring cybersecurity professional with a strong foundation in network security, ethical hacking, and secure coding practices. Seeking a challenging role in a forward-thinking organization where I can apply my technical skills to protect systems and data from cyber threats, while continuously learning and contributing to innovative security solutions.",
    short:
      "Aspiring cybersecurity professional with a strong foundation in network security and ethical hacking.",
  },
  keywords: [
    "Rohit Maji",
    "cybersecurity",
    "ethical hacking",
    "network security",
    "portfolio",
    "developer",
  ],
  author: "Rohit Maji",
  email: "majirohit11@gmail.com",
  site: "",

  // for github stars button
  githubUsername: "",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://twitter.com",
    linkedin: "https://www.linkedin.com/in/rohit-maji-22oct2004",
    instagram: "https://www.instagram.com/hit.ro.in/",
    facebook: "https://facebook.com",
    github: "https://github.com/rohitmaji22",
  },
};
export { config };

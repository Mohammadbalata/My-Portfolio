export const site = {
  name: "Mohammed Balata",
  role: "Software Engineer",
  shortBio:
    "Full-stack engineer with 4+ years building modern web applications in React, Next.js, TypeScript, Node.js, Laravel, and PostgreSQL. Available for freelance work.",
  location: "Remote",
  email: "balatam437@gmail.com",
  url: "https://mohammedbalata.dev",
  socials: {
    github: "https://github.com/Mohammadbalata",
    linkedin: "https://www.linkedin.com/in/mohammadbalata",
    twitter: "https://x.com/MohammedBalata2",
  },
  hero: {
    eyebrow: "AVAILABLE FOR FREELANCE WORK",
    headlineLead: "I build",
    headlineAccent: "production-grade",
    headlineTrail: "web apps for ambitious teams.",
    subheadline:
      "Full-stack engineer focused on shipping fast, accessible products end-to-end — from database schema to pixel-perfect UI. I help founders and teams turn rough ideas into revenue-ready software.",
  },
  about: {
    paragraphs: [
      "I'm a full-stack engineer with 4+ years of experience building modern web applications. My day-to-day stack is React, Next.js, TypeScript, Node.js, Laravel, and PostgreSQL — but I'm comfortable picking up whatever the project needs.",
      "I've shipped platforms ranging from multi-tenant SaaS to humanitarian-aid systems handling sensitive data at scale. I care about clean code, fast load times, and software that actually solves the problem in front of it.",
      "Currently available for freelance and contract work. If you're building something ambitious, I'd love to help you ship it.",
    ],
    stats: [
      { value: "4+", label: "Years building" },
      { value: "15+", label: "Projects shipped" },
      { value: "100%", label: "Remote-friendly" },
    ],
  },
} as const;

export type SiteConfig = typeof site;

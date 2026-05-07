export const site = {
  name: "Your Name",
  role: "Full-stack engineer & product builder",
  shortBio:
    "I help founders and teams ship fast, polished web products — from idea to production.",
  location: "Remote · Worldwide",
  email: "hello@yourname.dev",
  url: "https://yourname.dev",
  socials: {
    github: "https://github.com/yourname",
    linkedin: "https://linkedin.com/in/yourname",
    twitter: "https://x.com/yourname",
  },
  hero: {
    eyebrow: "AVAILABLE FOR FREELANCE WORK",
    headlineLead: "I build",
    headlineAccent: "production-grade",
    headlineTrail: "web apps for ambitious teams.",
    subheadline:
      "Senior engineer specialising in Next.js, TypeScript, and design-driven product work. I turn rough ideas into shipped, revenue-ready software.",
  },
  about: {
    paragraphs: [
      "I'm a full-stack engineer with a designer's eye, focused on building modern SaaS, marketing sites, and internal tools that don't just function — they feel premium.",
      "Over the past several years I've shipped products with founders at YC startups, scale-ups, and indie teams. My work spans React, Next.js, TypeScript, Tailwind, Postgres, and the rest of the modern web stack.",
      "I care about fast load times, accessible UI, clean code, and shipping. If you're building something ambitious, I'd love to help you ship it.",
    ],
    stats: [
      { value: "40+", label: "Projects shipped" },
      { value: "6+", label: "Years building" },
      { value: "20+", label: "Happy clients" },
    ],
  },
} as const;

export type SiteConfig = typeof site;
// claude --resume 7868046b-b1ee-47f0-a236-a4ab648ec4b7
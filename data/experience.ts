export type ExperienceEntry = {
  company: string;
  role: string;
  start: string;
  end: string;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Independent",
    role: "Freelance Engineer",
    start: "2023",
    end: "Present",
    highlights: [
      "Shipped 15+ production web apps for founders and Series A/B startups, end-to-end.",
      "Led design + frontend on a SaaS rebuild that lifted activation by 38% in the first quarter.",
      "Built a typed component library reused across four client projects, cutting build time in half.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Postgres", "tRPC"],
  },
  {
    company: "Vector Labs",
    role: "Senior Full-Stack Engineer",
    start: "2021",
    end: "2023",
    highlights: [
      "Owned the billing & onboarding surface for a B2B SaaS scaling past $5M ARR.",
      "Cut median dashboard load time from 2.4s to 480ms via streaming SSR and query rework.",
      "Mentored two junior engineers, set up code review standards still in use today.",
    ],
    tech: ["React", "Node.js", "Stripe", "Postgres", "Redis"],
  },
  {
    company: "Pinecone Studio",
    role: "Product Engineer",
    start: "2019",
    end: "2021",
    highlights: [
      "First engineering hire — shipped the MVP and the v2 platform rebuild.",
      "Built the design system and component library still used across all internal apps.",
      "Helped close the seed round with hands-on demos to investors.",
    ],
    tech: ["React", "Next.js", "GraphQL", "Hasura"],
  },
];

export type Project = {
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  tech: string[];
  liveUrl?: string;
  sourceUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "atlas-analytics",
    name: "Atlas Analytics",
    description:
      "A privacy-first analytics SaaS with real-time dashboards, cohort analysis, and a slick onboarding flow.",
    image: "https://placehold.co/1280x720/0f172a/e2e8f0/png?text=Atlas+Analytics",
    imageAlt: "Atlas Analytics product dashboard preview",
    tech: ["Next.js", "TypeScript", "Postgres", "ClickHouse", "Tailwind"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourname",
  },
  {
    slug: "northwind-billing",
    name: "Northwind Billing",
    description:
      "Subscription billing portal for a B2B SaaS — Stripe integration, invoices, dunning, and usage metering.",
    image: "https://placehold.co/1280x720/1e1b4b/c7d2fe/png?text=Northwind+Billing",
    imageAlt: "Northwind Billing portal preview",
    tech: ["Next.js", "Stripe", "tRPC", "Prisma", "shadcn/ui"],
    liveUrl: "https://example.com",
  },
  {
    slug: "lume-marketing",
    name: "Lume Marketing Site",
    description:
      "Marketing site for a Series A startup — animated hero, MDX docs, sub-1s loads, perfect Lighthouse scores.",
    image: "https://placehold.co/1280x720/172554/bfdbfe/png?text=Lume+Site",
    imageAlt: "Lume marketing site preview",
    tech: ["Next.js", "Framer Motion", "MDX", "Tailwind"],
    liveUrl: "https://example.com",
    sourceUrl: "https://github.com/yourname",
  },
  {
    slug: "harbor-ops",
    name: "Harbor Ops",
    description:
      "Internal ops console for a logistics company — live tracking, role-based access, and a custom data grid.",
    image: "https://placehold.co/1280x720/052e16/bbf7d0/png?text=Harbor+Ops",
    imageAlt: "Harbor Ops internal console preview",
    tech: ["Next.js", "Supabase", "TanStack Table", "Mapbox"],
    sourceUrl: "https://github.com/yourname",
  },
];

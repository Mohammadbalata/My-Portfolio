import type { LucideIcon } from "lucide-react";
import { Code2, Server, Database, Wrench } from "lucide-react";

export type SkillCategory = {
  icon: LucideIcon;
  name: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    icon: Code2,
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    icon: Server,
    name: "Backend",
    items: ["Node.js", "Python", "REST APIs", "GraphQL", "tRPC"],
  },
  {
    icon: Database,
    name: "Database",
    items: ["PostgreSQL", "Supabase", "Redis", "Drizzle", "Prisma"],
  },
  {
    icon: Wrench,
    name: "DevOps & Tools",
    items: ["Vercel", "Docker", "GitHub Actions", "Cloudflare", "Sentry"],
  },
];


/*


*/
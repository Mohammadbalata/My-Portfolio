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
    company: "Gaza Damage Assessment System",
    role: "Backend & DevOps Engineer",
    start: "Jan 2026",
    end: "Present",
    highlights: [
      "Built the backend in PHP / Laravel — RESTful APIs for damage reports, claims, and case management used by residents and partner NGOs.",
      "Designed the relational MySQL schema for buildings, damage records, users, and NGO access — indexed and tuned for performance at scale.",
      "Implemented authentication and role-based access control across residents, field assessors, and partner organizations.",
      "Built aggregation endpoints powering dashboards aid orgs use to prioritize response.",
      "Owned DevOps end-to-end: server provisioning, deployment, database backups, and production maintenance.",
    ],
    tech: ["PHP", "Laravel", "MySQL", "REST APIs", "AWS", "Linux", "Git"],
  },
  {
    company: "Multi-Restaurant Food Ordering Platform",
    role: "Full-Stack Engineer",
    start: "Mar 2024",
    end: "Dec 2025",
    highlights: [
      "Built the React + TypeScript frontend with dynamic menus, real-time order updates, and an intuitive restaurant dashboard.",
      "Developed the Node.js + Express backend — REST APIs for restaurant management, order processing, and delivery tracking.",
      "Designed a multi-tenant PostgreSQL schema with efficient queries for menu retrieval and order management.",
      "Integrated Stripe for payments and Google Maps for delivery logistics.",
      "Shipped role-based access for restaurant staff and delivery drivers; deployed via Vercel + AWS EC2.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Stripe",
      "Google Maps",
      "Vercel",
      "AWS",
    ],
  },
];

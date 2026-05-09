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
    slug: "gaza-damage-assessment",
    name: "Gaza Damage Assessment System",
    description:
      "A web platform for documenting damaged buildings in Gaza — helps residents file claims and gives NGOs structured data to coordinate aid response.",
    image: "/projects/gaza-damage-assessment.png",
    imageAlt:
      "Gaza Damage Assessment dashboard showing building reports and claims",
    tech: ["PHP", "Laravel", "MySQL", "REST APIs", "AWS", "Linux"],
    liveUrl: "https://gaza-damage-assessment.org",
    sourceUrl: "https://github.com/Mohammadbalata/gaza-damage-assessment"
  },
  {
    slug: "multi-restaurant-ordering",
    name: "Multi-Restaurant Food Ordering App",
    description:
      "Multi-tenant food ordering platform — local restaurants manage menus, orders, payments, and delivery tracking from a unified dashboard.",
    image: "/projects/multi-restaurant-ordering.png",
    imageAlt:
      "Multi-restaurant food ordering dashboard with live orders and menu management",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Stripe",
      "Google Maps",
    ],
    liveUrl: "https://multi-restaurant-ordering.com",
    sourceUrl: "https://github.com/Mohammadbalata/multi-restaurant-ordering"
  }, 
  {
    slug: "gaza-orphan-sponsorship",
    name: "Gaza Orphan Sponsorship Program",
    description:
      "A platform for connecting sponsors with orphaned children in Gaza — facilitates communication, tracking of support, and impact reporting.",
    image: "/projects/gaza-orphan-sponsorship.png",
    imageAlt:
      "Gaza Orphan Sponsorship dashboard showing sponsor-child connections and impact metrics",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Stripe",
      "Google Maps",
    ],
    liveUrl: "https://gaza-orphan-sponsorship.com",
    sourceUrl: "https://github.com/Mohammadbalata/gaza-orphan-sponsorship"
  },
];

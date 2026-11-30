import type { ExperienceProps } from "@/src/types";

// Kept general on purpose: nothing here goes beyond what's public about these
// products or teams.
export const experience: ExperienceProps[] = [
  {
    company: "American Express",
    role: "Software Engineer II",
    team: "Banking Servicing",
    start: "Oct 2024",
    end: "Present",
    summary:
      "I build the servicing experience for American Express consumer banking products, used by customers and by the customer care teams who support them.",
    highlights: [
      "Led the frontend for a servicing rollout that moved internal customer care teams onto new tools across most of our banking products, and brought partner teams up to speed mid-project.",
      "Built servicing features for High Yield Savings accounts.",
      "Started and built a shared AI-context workspace that gives my team's coding agents our banking domain knowledge and team conventions.",
    ],
    uses: ["React", "TypeScript", "AI agents"],
  },
  {
    company: "Nielsen",
    role: "Software Engineer",
    start: "Aug 2021",
    end: "Oct 2024",
    summary:
      "I worked on Nielsen One Content and Nielsen Content Ratings, client-facing products in Nielsen's media measurement platform.",
    highlights: [
      "Built and shipped features across both products' web apps.",
      "Took on backend and data work to grow beyond the frontend.",
    ],
    uses: ["React", "TypeScript", "Java", "SQL"],
  },
];

export const skills: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "Swift"],
  },
  {
    label: "Frameworks",
    items: ["React", "Next.js", "Astro", "FastAPI", "SwiftUI", "TailwindCSS"],
  },
  {
    label: "Platforms and practices",
    items: ["PostgreSQL", "AWS", "Supabase", "Cloudflare", "End-to-end testing", "AI agents"],
  },
];

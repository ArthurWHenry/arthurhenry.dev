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
      "I build the internal servicing tool that American Express customer care representatives use to help banking customers.",
    highlights: [
      "Led the frontend for the tool's rollout to customer care teams across most of our banking products, and brought partner teams up to speed mid-project.",
      "Built the tool's servicing features for High Yield Savings accounts.",
      "Started and built a shared AI-context workspace that gives my team's coding agents our banking domain knowledge and team conventions.",
    ],
    uses: ["React", "TypeScript", "AI agents"],
  },
  {
    company: "Nielsen",
    role: "Software Engineer",
    team: "Content Ratings",
    start: "Aug 2021",
    end: "Oct 2024",
    summary:
      "I worked on Nielsen One Content and Nielsen Content Ratings, where I built a B2B dashboard for Nielsen's business clients.",
    highlights: [
      "Built and shipped the B2B dashboard and features across both products.",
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

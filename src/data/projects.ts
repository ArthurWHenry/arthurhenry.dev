import type { ProjectProps } from "@/src/types";

export const projects: ProjectProps[] = [
  {
    name: "Ask Rafi",
    inactive: false,
    link: "https://askrafi.ai/",
    about:
      "An AI assistant that critiques home design work for Home Design Academy students. I'm the engineer behind it: a FastAPI and PostgreSQL backend on AWS, passwordless email sign-in on an in-house auth layer, and a Next.js frontend.",
    uses: ["Python", "FastAPI", "PostgreSQL", "AWS", "Next.js", "TypeScript"],
    year: 2026,
  },
  {
    name: "Budget Helper",
    inactive: false,
    link: "https://budget-helper.pages.dev/",
    about:
      "A budgeting app for tracking expenses and income, with a Next.js frontend and a Python API backed by PostgreSQL.",
    uses: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Next.js",
      "TypeScript",
      "TanStack Table",
    ],
    year: 2024,
  },
  {
    name: "Coffee Tracker",
    inactive: false,
    inProgress: true,
    link: "",
    about:
      "A native iOS app for logging coffee brews, built in SwiftUI, with a FastAPI and PostgreSQL backend in the works.",
    uses: ["Swift", "SwiftUI", "Python", "FastAPI", "PostgreSQL"],
    year: 2026,
  },
  {
    name: "Coffee Logger",
    inactive: true,
    link: "https://coffee-logger.pages.dev/",
    about: "A web app for tracking the bags of coffee you've bought.",
    uses: ["Next.js", "TypeScript", "Jotai"],
    year: 2025,
  },
  {
    name: "Roastly",
    inactive: true,
    link: "https://roastly.xyz/",
    about:
      "A geosocial app where people share their coffee orders and the cafes they come from.",
    uses: ["React", "TypeScript", "React Query", "Supabase", "TailwindCSS"],
    year: 2023,
  },
  {
    name: "Streats",
    inactive: true,
    earlier: true,
    link: "",
    about: "Live locations of food trucks nearby.",
    uses: ["React", "TypeScript"],
    year: 2021,
  },
  {
    name: "localhand",
    inactive: true,
    earlier: true,
    link: "https://localhand.vercel.app/",
    about: "Hackathon project helping small businesses reach their community.",
    uses: ["React", "JavaScript"],
    year: 2020,
  },
  {
    name: "LEGO305",
    inactive: true,
    earlier: true,
    link: "https://youtu.be/b8VYoZhTU6c",
    about: "Envisioning a new Miami in Lego bricks.",
    uses: ["HTML", "CSS"],
    year: 2017,
  },
];

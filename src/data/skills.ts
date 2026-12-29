import type { PanelVariant } from "./projects";

export interface SkillGroup {
  index: string;
  label: string;
  title: string;
  description: string;
  skills: string[];
  panel: PanelVariant;
}

export const skillGroups: SkillGroup[] = [
  {
    index: "01",
    label: "LANGUAGES & FRONTEND",
    title: "Frontend & UI Systems",
    description:
      "Type-safe web interfaces, SSR/SSG/ISR rendering, accessible component libraries, and micro frontends.",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "SCSS",
      "React.js",
      "Next.js (App Router, SSR, SSG, ISR)",
      "Tailwind CSS",
      "Shadcn UI",
      "Radix UI",
      "Material-UI",
      "Micro Frontends",
    ],
    panel: "yellow",
  },
  {
    index: "02",
    label: "BACKEND & DATABASES",
    title: "APIs & Data Layer",
    description:
      "RESTful services, real-time transport over WebSockets and Server-Sent Events, and relational/document storage.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "Server-Sent Events (SSE)",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
    ],
    panel: "mint",
  },
  {
    index: "03",
    label: "STATE, DATA & AI",
    title: "State & AI Engineering",
    description:
      "Predictable client state, schema-driven forms, and agentic AI interfaces with real-time LLM streaming.",
    skills: [
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "Axios",
      "React Hook Form",
      "Zod",
      "Agentic AI UIs",
      "OpenAI API",
      "Vercel AI SDK",
      "LLM Streaming",
      "LangChain",
    ],
    panel: "lavender",
  },
  {
    index: "04",
    label: "TESTING, PERF & TOOLS",
    title: "Quality, Performance & Analytics",
    description:
      "Automated testing, Core Web Vitals optimization, WCAG 2.1 accessibility, instrumentation, and CI/CD workflows.",
    skills: [
      "Jest",
      "React Testing Library",
      "Core Web Vitals",
      "Lighthouse",
      "Webpack",
      "Vite",
      "WCAG 2.1",
      "Technical SEO",
      "Git",
      "CI/CD",
      "Figma",
      "Mixpanel",
      "Google Tag Manager",
      "PostHog",
      "Cursor",
      "Claude Code",
      "GitHub Copilot",
    ],
    panel: "coral",
  },
];

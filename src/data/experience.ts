export interface ExperienceItem {
  period: string;
  location: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: "May 2025 – Jul 2026",
    location: "Bangalore, India",
    role: "Software Developer",
    company: "Antino Labs",
    summary:
      "Built type-safe React.js and TypeScript apps with Zustand, Radix UI, and Material-UI; raised Lighthouse scores from 60 to 85+ and instrumented product analytics.",
    highlights: [
      "Built type-safe React.js and TypeScript apps (Zustand, Radix UI, Material-UI), reusing components across 3 core product modules and cutting UI regression bugs by 30%; integrated REST APIs with React Query.",
      "Raised Lighthouse performance scores from 60 to 85+ and reduced First Contentful Paint by 40% through Next.js SSR, route-based code splitting, and lazy loading.",
      "Instrumented 20+ user-behavior events in Mixpanel and Google Tag Manager, enabling A/B tests that increased average session duration by 15%.",
    ],
  },
  {
    period: "Sep 2022 – Aug 2024",
    location: "Bangalore, India",
    role: "React.js Developer",
    company: "MetricStream",
    summary:
      "Delivered 10+ GRC compliance modules for Fortune 500 clients, built a WCAG 2.1 component library, and led Next.js SSR and schema-driven form initiatives.",
    highlights: [
      "Delivered 10+ GRC compliance modules for a B2B SaaS platform serving Fortune 500 clients (React.js, Next.js, TypeScript, Redux); a shared WCAG 2.1 component library cut new-screen development time by 25%.",
      "Reduced page load times by 40% and Time to Interactive by 35% through Next.js SSR, memoization, and Webpack bundle optimization.",
      "Built a schema-driven form framework (React Hook Form + Zod) used across 15+ enterprise workflows, improving development velocity by 35% and reducing validation bugs.",
      "Refactored legacy Redux state with memoized selectors, lowering client memory usage by 20% on data-heavy analytics dashboards.",
    ],
  },
];

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export const education: EducationItem[] = [
  {
    period: "2017 – 2020",
    degree: "Bachelor of Science in Computer Science",
    institution: "Rayalaseema University",
    location: "Andhra Pradesh, India",
  },
];

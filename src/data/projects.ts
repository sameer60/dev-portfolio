export type PanelVariant = "yellow" | "mint" | "lavender" | "coral";

export interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  badge?: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  panel: PanelVariant;
}

export const projects: ProjectItem[] = [
  {
    id: "voicedraw",
    tag: "React · TypeScript · LLM",
    title: "VoiceDraw",
    summary:
      "Voice-first AI diagramming tool built on Excalidraw that turns spoken commands or prompts into editable client–API–database diagrams.",
    outcome: "~7s vs. 2.5 min manually (roughly 20x faster)",
    highlights: [
      "Architected a type-safe pipeline where the LLM parses intent into Zod-validated actions executed deterministically by a custom engine, with automated retries for transient LLM failures.",
      "Engineered an auto-layout engine with one-click templates (microservices, CI pipelines) and single-step undo, placing multi-node diagrams on non-empty canvases without overlaps.",
    ],
    stack: ["React.js", "TypeScript", "Excalidraw", "Zod", "LLM"],
    liveUrl: "https://voice-draw.vercel.app/",
    liveLabel: "voice-draw.vercel.app",
    panel: "yellow",
  },
  {
    id: "evertutor-ai",
    tag: "React · OpenAI API · AI",
    title: "EverTutor AI",
    badge: "500+ beta users",
    summary:
      "Agentic AI tutoring and canvas-style slide creation platform with real-time LLM token streaming and PDF-to-slide parsing.",
    outcome: "Cut manual slide creation time by 70%",
    highlights: [
      "Built agentic tutoring flows on the OpenAI API with real-time LLM token streaming and multi-step reasoning UI states.",
      "Developed a canvas-style slide editor with AI-driven PDF-to-slide parsing, cutting manual slide creation time by 70%.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "OpenAI API"],
    liveUrl: "https://studio.evertutor.ai/",
    liveLabel: "studio.evertutor.ai",
    panel: "mint",
  },
  {
    id: "vertical-tv",
    tag: "React · Zustand · Video",
    title: "Vertical TV",
    summary:
      "Mobile-first short-video streaming web app with pre-buffering, adaptive media loading, and funnel analytics.",
    outcome: "Sub-2s playback · 35% LCP reduction · 12% lower bounce rate",
    highlights: [
      "Built a mobile-first video app with React Player and Intersection Observer, achieving sub-2s initial playback through pre-buffering.",
      "Optimized Core Web Vitals (LCP, CLS, INP) with adaptive media loading, reducing LCP by 35%; PostHog-driven UI fixes cut bounce rate by 12%.",
    ],
    stack: ["React.js", "TypeScript", "Zustand", "Radix UI", "React Player", "PostHog"],
    liveUrl: "https://play.watchvertical.co/",
    liveLabel: "play.watchvertical.co",
    panel: "coral",
  },
];

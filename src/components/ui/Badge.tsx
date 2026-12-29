import React from "react";
import type { PanelVariant } from "@/data/projects";

export const panelClassMap: Record<PanelVariant, string> = {
  yellow: "bg-panel-yellow text-on-panel-yellow",
  mint: "bg-panel-mint text-on-panel-mint",
  lavender: "bg-panel-lavender text-on-panel-lavender",
  coral: "bg-panel-coral text-on-panel-coral",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: "paper" | "yellow" | "mint" | "lavender" | "coral";
  className?: string;
}

const badgeVariantMap = {
  paper: "bg-paper text-ink",
  yellow: "bg-panel-yellow text-on-panel-yellow",
  mint: "bg-panel-mint text-on-panel-mint",
  lavender: "bg-panel-lavender text-on-panel-lavender",
  coral: "bg-panel-coral text-on-panel-coral",
};

export function Badge({ children, variant = "paper", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block border-2 border-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm tabular-nums ${badgeVariantMap[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

interface SectionEyebrowProps {
  children: React.ReactNode;
  variant?: "mint" | "lavender" | "yellow" | "coral";
}

export function SectionEyebrow({ children, variant = "mint" }: SectionEyebrowProps) {
  return (
    <span
      className={`inline-block border-2 border-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm uppercase shadow-brutal-sm ${badgeVariantMap[variant]}`}
    >
      {children}
    </span>
  );
}

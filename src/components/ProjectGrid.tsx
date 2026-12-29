"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { panelClassMap } from "@/components/ui/Badge";

interface ProjectGridProps {
  projects: ProjectItem[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
      {projects.map((project, idx) => {
        const isOpen = expandedId === project.id;
        const isLastOdd = projects.length % 2 === 1 && idx === projects.length - 1;

        return (
          <li
            key={project.id}
            className={`border-2 border-ink shadow-brutal ${panelClassMap[project.panel]} ${
              isLastOdd ? "md:col-span-2" : ""
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`project-detail-${project.id}`}
              onClick={() => toggle(project.id)}
              className="w-full text-left group p-gutter-xl flex flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-block border-2 border-ink bg-paper text-ink px-gutter-sm py-gutter-xs font-mono text-mono-md tabular-nums">
                    {project.tag}
                  </span>
                  {project.badge && (
                    <span className="inline-block border-2 border-ink bg-light-surface-container-lowest text-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm tabular-nums">
                      {project.badge}
                    </span>
                  )}
                </div>
                <ArrowUpRight
                  className={`w-6 h-6 text-ink shrink-0 transition-transform duration-row-hover ease-row-hover ${
                    isOpen ? "rotate-90" : "group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <span className="font-headline text-title-lg text-ink">{project.title}</span>
              <span className="font-body text-body-md text-ink text-pretty max-w-prose">
                {project.summary}
              </span>
            </button>

            {isOpen && (
              <div
                id={`project-detail-${project.id}`}
                className="border-t-2 border-ink bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    Outcome
                  </span>
                  <p className="font-mono text-mono-md text-ink mt-gutter-xs tabular-nums">
                    {project.outcome}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    Engineering Highlights
                  </span>
                  <ul className="mt-gutter-xs space-y-gutter-xs list-disc list-inside font-body text-body-md text-light-on-surface-variant">
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block border-2 border-ink bg-paper text-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <div className="pt-gutter-xs">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-gutter-xs border-2 border-ink px-gutter-md py-gutter-xs font-label text-label-lg shadow-brutal-sm brutal-interactive ${panelClassMap[project.panel]}`}
                    >
                      <span>Visit {project.liveLabel ?? "Live App"}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

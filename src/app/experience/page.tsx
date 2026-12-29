import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Code2, Database, Layers, Wrench } from "lucide-react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { experiences, education } from "@/data/experience";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { panelClassMap, SectionEyebrow } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `Skills & Experience — ${profile.name}`,
  description: `Technical stack, work experience, and education for ${profile.name}, ${profile.role}.`,
};

const groupIcons = [Code2, Database, Layers, Wrench];

export default function ExperiencePage() {
  return (
    <>
      {/* Page Header */}
      <section className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-gutter-xs border-2 border-ink bg-paper px-gutter-md py-gutter-xs font-mono text-mono-sm shadow-brutal-sm brutal-interactive hover:bg-panel-yellow"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md max-w-2xl">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink">
                Skills &amp; Experience
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                3+ years building enterprise B2B SaaS and Agentic AI products with React.js, Next.js, TypeScript, and Node.js.
              </p>
            </div>

            <div className="shrink-0">
              <CopyEmailButton email={profile.email} variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack */}
      <section className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex items-center gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
                Technical stack
              </h2>
              <span className="inline-flex items-center justify-center rounded-sm border-2 border-ink bg-panel-yellow px-gutter-sm py-gutter-xs font-mono text-mono-md tabular-nums shadow-brutal-sm">
                {skillGroups.length}
              </span>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Core engineering domains
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {skillGroups.map((group, idx) => {
              const Icon = groupIcons[idx % groupIcons.length];
              return (
                <article
                  key={group.index}
                  className={`border-2 border-ink shadow-brutal p-gutter-xl flex flex-col gap-gutter-md ${panelClassMap[group.panel]}`}
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-block border-2 border-ink bg-paper text-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm tabular-nums">
                      {group.index} &middot; {group.label}
                    </span>
                    <Icon className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="font-headline text-title-lg text-ink">{group.title}</h3>
                  <p className="font-body text-body-md text-ink text-pretty">
                    {group.description}
                  </p>

                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block border-2 border-ink bg-light-surface-container-lowest text-ink px-gutter-sm py-gutter-xs font-mono text-mono-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <SectionEyebrow variant="lavender">{"// CAREER"}</SectionEyebrow>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
              Experience
            </h2>
          </div>

          <div className="md:col-span-8 border-2 border-ink bg-light-surface-container-lowest shadow-brutal">
            {experiences.map((exp, idx) => (
              <article
                key={exp.company}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-gutter-md p-gutter-lg md:p-gutter-xl ${
                  idx > 0 ? "border-t-2 border-ink" : ""
                }`}
              >
                <div className="sm:col-span-4 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-ink tabular-nums">
                    {exp.period}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {exp.location}
                  </span>
                </div>

                <div className="sm:col-span-8 flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-md text-ink">
                    {exp.role}, {exp.company}
                  </h3>
                  <ul className="space-y-gutter-xs list-disc list-inside font-body text-body-md text-light-on-surface-variant">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="w-full bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <SectionEyebrow variant="mint">{"// CREDENTIALS"}</SectionEyebrow>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
              Education
            </h2>
          </div>

          <div className="md:col-span-8 border-2 border-ink bg-light-surface-container-lowest shadow-brutal">
            {education.map((edu, idx) => (
              <div
                key={edu.degree}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-gutter-md p-gutter-lg md:p-gutter-xl ${
                  idx > 0 ? "border-t-2 border-ink" : ""
                }`}
              >
                <div className="sm:col-span-4 font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {edu.period}
                </div>
                <div className="sm:col-span-8 flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-ink">{edu.degree}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {edu.institution}, {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { ProjectGrid } from "@/components/ProjectGrid";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SectionEyebrow } from "@/components/ui/Badge";

export default function HomePage() {
  const github = profile.socials.find((s) => s.label === "GitHub");
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");

  return (
    <>
      {/* Hero */}
      <section className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-start gap-gutter-lg max-w-4xl">
            <SectionEyebrow variant="lavender">{profile.heroEyebrow}</SectionEyebrow>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink text-balance">
              {profile.heroHeadline}
            </h1>
          </div>

          <div className="border-2 border-ink bg-light-surface-container-lowest shadow-brutal-lg p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <p className="font-body text-body-lg text-ink text-pretty max-w-prose">
              {profile.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs rounded-sm border-2 border-ink bg-panel-mint text-on-panel-mint shadow-brutal px-gutter-lg py-gutter-sm font-label text-label-lg brutal-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>{github.label}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-sm border-2 border-ink bg-light-primary text-light-on-primary shadow-brutal px-gutter-lg py-gutter-sm font-label text-label-lg brutal-interactive hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex items-center gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
                Selected work
              </h2>
              <span
                role="status"
                aria-label={`${projects.length} projects`}
                className="inline-flex items-center justify-center rounded-sm border-2 border-ink bg-panel-yellow text-on-panel-yellow px-gutter-sm py-gutter-xs font-mono text-mono-md tabular-nums shadow-brutal-sm"
              >
                {projects.length}
              </span>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Click a card for highlights &amp; links
            </span>
          </div>

          <ProjectGrid projects={projects} />
        </div>
      </section>

      {/* About */}
      <section id="about" className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <SectionEyebrow variant="mint">{"// BACKGROUND"}</SectionEyebrow>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
              About
            </h2>
          </div>

          <div className="md:col-span-8 flex flex-col gap-gutter-lg">
            <p className="font-body text-body-lg text-ink text-pretty max-w-prose">
              {profile.aboutLead}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              {profile.aboutBody}
            </p>

            <div className="border-2 border-ink bg-light-surface-container-lowest shadow-brutal">
              {profile.aboutCapabilities.map((row, idx) => (
                <div
                  key={row.label}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm p-gutter-md md:px-gutter-lg ${
                    idx > 0 ? "border-t-2 border-ink" : ""
                  }`}
                >
                  <div className="sm:col-span-4 font-mono text-mono-sm uppercase text-light-on-surface-variant">
                    {row.label}
                  </div>
                  <div className="sm:col-span-8 font-body text-body-md text-ink">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="w-full border-b-2 border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
            <SectionEyebrow variant="lavender">{"// HISTORY"}</SectionEyebrow>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
              Experience
            </h2>
            <Link
              href="/experience"
              className="inline-flex items-center gap-gutter-xs border-2 border-ink bg-paper px-gutter-md py-gutter-xs font-mono text-mono-sm shadow-brutal-sm brutal-interactive hover:bg-panel-lavender"
            >
              <span>Full stack &amp; details</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="md:col-span-8 border-2 border-ink bg-light-surface-container-lowest shadow-brutal">
            {experiences.map((exp, idx) => (
              <article
                key={exp.company}
                className={`grid grid-cols-1 sm:grid-cols-12 gap-gutter-md p-gutter-lg md:p-gutter-xl ${
                  idx > 0 ? "border-t-2 border-ink" : ""
                }`}
              >
                <div className="sm:col-span-4 font-mono text-mono-md text-ink tabular-nums">
                  {exp.period}
                </div>
                <div className="sm:col-span-8 flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-ink">
                    {exp.role}, {exp.company}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {exp.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Callout */}
      <section className="w-full bg-paper">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg">
          <div className="border-2 border-ink bg-panel-yellow shadow-brutal-lg grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 p-gutter-xl flex items-center md:border-r-2 border-b-2 md:border-b-0 border-ink">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ink">
                Contact
              </h2>
            </div>

            <div className="md:col-span-8 bg-paper p-gutter-xl flex flex-col gap-gutter-lg">
              <p className="font-body text-body-lg text-ink text-pretty max-w-prose">
                {profile.contactBlurb}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <CopyEmailButton email={profile.email} variant="primary" />

                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs rounded-sm border-2 border-ink bg-paper text-ink shadow-brutal px-gutter-md py-gutter-sm font-label text-label-lg brutal-interactive hover:bg-panel-mint"
                  >
                    <span>{github.label}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs rounded-sm border-2 border-ink bg-paper text-ink shadow-brutal px-gutter-md py-gutter-sm font-label text-label-lg brutal-interactive hover:bg-panel-yellow"
                  >
                    <span>{linkedin.label}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

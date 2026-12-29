import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SectionEyebrow } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description: `Get in touch with ${profile.name}, ${profile.role} based in ${profile.location}.`,
};

export default function ContactPage() {
  const allLinks = [...profile.socials, ...profile.otherProfiles];

  return (
    <section className="w-full bg-paper">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-start gap-gutter-lg max-w-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-xs border-2 border-ink bg-paper px-gutter-md py-gutter-xs font-mono text-mono-sm shadow-brutal-sm brutal-interactive hover:bg-panel-yellow"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink">
            Contact
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {profile.contactBlurb}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Direct Email Card */}
            <div className="border-2 border-ink bg-panel-yellow shadow-brutal-lg p-gutter-xl flex flex-col items-start gap-gutter-md">
              <SectionEyebrow variant="yellow">{"// DIRECT"}</SectionEyebrow>
              <h2 className="font-headline text-title-lg text-ink break-all">
                {profile.email}
              </h2>
              <p className="font-body text-body-md text-ink">
                Prefer direct email? Copy the address below or reach out by phone.
              </p>
              <CopyEmailButton email={profile.email} variant="paper" />

              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-ink underline underline-offset-4 tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>
            </div>

            {/* Profiles Card */}
            <div className="border-2 border-ink bg-panel-mint shadow-brutal-lg p-gutter-xl flex flex-col gap-gutter-md">
              <SectionEyebrow variant="mint">{"// ELSEWHERE"}</SectionEyebrow>
              <h2 className="font-headline text-title-lg text-ink">Profiles &amp; Links</h2>

              <ul className="flex flex-col gap-gutter-sm">
                {allLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between gap-gutter-md border-2 border-ink bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-label text-label-lg text-ink shadow-brutal-sm brutal-interactive hover:bg-paper"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

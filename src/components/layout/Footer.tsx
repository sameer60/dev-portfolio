import React from "react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t-2 border-ink bg-paper">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant">
        <p className="tabular-nums">
          &copy; {year} {profile.name}
        </p>
        <p className="tabular-nums">
          {profile.location} &middot; {profile.timezone}
        </p>
      </div>
    </footer>
  );
}

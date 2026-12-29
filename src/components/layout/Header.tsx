"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const navItems = [
  { label: "Work", href: "/#work", hoverBg: "hover:bg-panel-yellow" },
  { label: "About", href: "/#about", hoverBg: "hover:bg-panel-mint" },
  { label: "Experience", href: "/experience", hoverBg: "hover:bg-panel-lavender", matchPath: "/experience" },
  { label: "Contact", href: "/contact", hoverBg: "hover:bg-panel-coral", matchPath: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full border-b-2 border-ink bg-paper sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md md:py-gutter-lg flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="inline-block border-2 border-ink bg-panel-yellow text-on-panel-yellow shadow-brutal-sm px-gutter-md py-gutter-xs font-title text-title-md brutal-interactive focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {profile.name}
        </Link>

        <div className="hidden lg:flex items-center gap-gutter-sm border-2 border-ink bg-panel-mint text-on-panel-mint px-gutter-md py-gutter-xs">
          <span
            role="status"
            aria-label={profile.availability}
            className="inline-block w-2.5 h-2.5 rounded-full border-2 border-ink bg-success"
          />
          <span className="font-mono text-mono-sm text-ink">{profile.availability}</span>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-md">
          {navItems.map((item) => {
            const isActive = item.matchPath && pathname === item.matchPath;
            const activeClass =
              item.matchPath === "/experience"
                ? "bg-panel-lavender border-2 border-ink"
                : item.matchPath === "/contact"
                  ? "bg-panel-coral border-2 border-ink"
                  : "";
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`font-label text-label-lg text-ink px-gutter-sm py-gutter-xs transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive ? activeClass : item.hoverBg
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center border-2 border-ink bg-paper p-gutter-xs shadow-brutal-sm brutal-interactive"
        >
          {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-ink bg-paper px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center gap-gutter-sm border-2 border-ink bg-panel-mint px-gutter-md py-gutter-xs mb-gutter-xs w-fit">
            <span className="inline-block w-2.5 h-2.5 rounded-full border-2 border-ink bg-success" />
            <span className="font-mono text-mono-sm text-ink">{profile.availability}</span>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`font-label text-label-lg text-ink border-2 border-ink px-gutter-md py-gutter-sm bg-paper ${item.hoverBg}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

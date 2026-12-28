"use client";

import { ArrowRight, Factory, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#onboarding", label: "Onboarding" },
  { href: "#modules", label: "Modules" },
  { href: "#workflow", label: "Workflow" },
  { href: "/info", label: "Specs" },
];

export default function LandingNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-[#011F65] bg-[#020C47]/95 px-3 sm:px-4 shadow-lg shadow-[#000521]/60 backdrop-blur-sm">
        {/* Brand Left */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E4EB2] text-[#F4F7FF] transition-colors duration-200 ease-out group-hover:bg-[#2078CF]">
            <Factory className="h-4 w-4" />
          </span>
          <div className="flex items-center gap-2">
            <span className="font-display text-base font-bold tracking-tight text-[#F4F7FF]">
              Ricoz
            </span>
            <span className="rounded-full border border-[#011F65] bg-[#000521] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#2078CF]">
              MFG
            </span>
          </div>
        </Link>

        {/* Centered Pill Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full border border-[#011F65] bg-[#000521] p-1"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#9EB2DB] transition-all duration-200 ease-out hover:bg-[#011F65]/60 hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Pill CTAs */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Link
            href="/login"
            className="whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold text-[#9EB2DB] transition-all duration-200 ease-out hover:bg-[#011F65]/50 hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
          >
            Login
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0E4EB2] px-4 py-2 text-xs font-semibold text-[#F4F7FF] transition-all duration-200 ease-out hover:bg-[#2078CF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#011F65] bg-[#000521] text-[#9EB2DB] transition-all duration-200 ease-out hover:border-[#2078CF] hover:text-[#F4F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2078CF]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#011F65] bg-[#020C47] p-4 shadow-2xl md:hidden">
          <nav className="flex flex-col space-y-1 text-sm font-medium text-[#9EB2DB]">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 transition-colors duration-200 hover:bg-[#011F65]/60 hover:text-[#F4F7FF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#011F65] pt-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full rounded-full border border-[#011F65] bg-[#000521] py-2.5 text-center text-xs font-semibold text-[#F4F7FF] transition-colors duration-200 hover:border-[#2078CF]"
            >
              Login
            </Link>
            <Link
              href="/sign-up"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full rounded-full bg-[#0E4EB2] py-2.5 text-center text-xs font-semibold text-[#F4F7FF] transition-colors duration-200 hover:bg-[#2078CF]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

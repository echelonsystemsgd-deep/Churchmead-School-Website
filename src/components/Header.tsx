"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Phone, ExternalLink, MessageSquare, ShieldAlert } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { useSiteUI } from "@/components/SiteProvider";

const PRIMARY_NAV_LINKS = [
  { label: "Admissions", href: "/admissions" },
  { label: "Sixth Form", href: "/sixth-form" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Term Dates", href: "/term-dates" },
  { label: "Parents", href: "/parents" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_ALL_LINKS = [
  { label: "Our School & Facilities", href: "/our-school" },
  { label: "Admissions & Uniform", href: "/admissions" },
  { label: "Sixth Form", href: "/sixth-form" },
  { label: "Curriculum Explorer", href: "/curriculum" },
  { label: "Pastoral, Wellbeing & Dining", href: "/pastoral" },
  { label: "Term Dates 2026/27", href: "/term-dates" },
  { label: "School News", href: "/news" },
  { label: "Parents & Carers Hub", href: "/parents" },
  { label: "Report Morning Absence", href: "/parents/report-absence" },
  { label: "Facilities Hire", href: "/facilities-hire" },
  { label: "Job Vacancies", href: "/vacancies" },
  { label: "Safeguarding & DSL", href: "/safeguarding" },
  { label: "Statutory Policies", href: "/policies" },
  { label: "Contact & Map", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { openSearch, openConcierge } = useSiteUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-parchment/95 backdrop-blur-sm">
      {/* Top civic utility bar */}
      <div className="bg-navy text-parchment">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap font-semibold text-parchment hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-gold-crest" aria-hidden="true" />
              <span>{SCHOOL_INFO.phoneDisplay}</span>
            </a>
            <Link
              href="/our-school"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-parchment/85 hover:text-white md:inline-flex"
            >
              Our School
            </Link>
            <Link
              href="/pastoral"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-parchment/85 hover:text-white xl:inline-flex"
            >
              Pastoral &amp; Dining
            </Link>
            <Link
              href="/news"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-parchment/85 hover:text-white xl:inline-flex"
            >
              News
            </Link>
            <Link
              href="/safeguarding"
              className="hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap font-semibold text-white hover:text-gold-crest md:inline-flex"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              <span>Safeguarding</span>
            </Link>
            <Link
              href="/policies"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-parchment/85 hover:text-white lg:inline-flex"
            >
              Policies
            </Link>
            <Link
              href="/facilities-hire"
              className="hidden min-h-[44px] items-center whitespace-nowrap text-parchment/85 hover:text-white lg:inline-flex"
            >
              Facilities Hire
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SCHOOL_INFO.portals.arbor}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap font-medium text-parchment hover:text-white"
            >
              <span>Arbor Portal</span>
              <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
            </a>
            <a
              href={SCHOOL_INFO.portals.office365}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-1 whitespace-nowrap text-parchment/85 hover:text-white sm:inline-flex"
            >
              <span>Office 365</span>
              <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar — spacious, uncrowded British editorial proportions */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] min-w-0 shrink items-center gap-2.5 text-left sm:shrink-0 sm:gap-3.5"
          aria-label="Churchmead Church of England School home"
        >
          <Image
            src="/images/churchmead-crest.png"
            alt="Churchmead Church of England School crest"
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
            priority
          />
          <div className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-serif text-lg font-semibold tracking-tight text-navy sm:text-2xl">
              Churchmead School
            </span>
            <span className="block whitespace-nowrap text-[10px] font-medium tracking-wider text-ink-muted uppercase sm:text-[11px]">
              Church of England · Datchet
            </span>
          </div>
        </Link>

        {/* Desktop navigation — 6 clean, generously spaced links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[44px] items-center whitespace-nowrap px-3 text-[15px] font-medium transition-colors ${
                  active
                    ? "text-crimson underline decoration-crimson decoration-2 underline-offset-8"
                    : "text-ink hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            id="header-search-btn"
            onClick={openSearch}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 whitespace-nowrap border border-hairline bg-white px-3.5 text-sm font-medium text-ink transition-colors hover:border-navy hover:text-navy"
            aria-label="Search site (Cmd+K)"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden border border-hairline bg-stone-warm px-1.5 py-0.5 font-sans text-[11px] text-ink-muted xl:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            id="header-concierge-btn"
            onClick={() => openConcierge()}
            className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap bg-navy px-4 text-sm font-medium text-white transition-colors hover:bg-navy-soft sm:inline-flex"
          >
            <MessageSquare className="h-4 w-4 shrink-0 text-gold-crest" aria-hidden="true" />
            <span>School Assistant</span>
          </button>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-hairline bg-white text-navy lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[75vh] overflow-y-auto overscroll-contain border-t border-hairline bg-parchment px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {MOBILE_ALL_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[48px] items-center justify-between py-2 text-base font-medium ${
                    active ? "text-crimson" : "text-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.href === "/safeguarding" && (
                    <ShieldAlert className="h-4 w-4 text-crimson" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openConcierge();
              }}
              className="flex min-h-[48px] items-center justify-center gap-2 bg-navy px-4 text-sm font-semibold text-white"
            >
              <MessageSquare className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              <span>Ask School Assistant</span>
            </button>
            <a
              href={SCHOOL_INFO.portals.arbor}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 border border-navy bg-white px-4 text-sm font-semibold text-navy"
            >
              <span>Open Arbor Portal</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

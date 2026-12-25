"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Calendar,
  ClipboardList,
  ExternalLink,
  Compass,
  GraduationCap,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { useSiteUI } from "@/components/SiteProvider";

export function HomeHeroDock() {
  const { openAbsenceModal, openTourModal, openConcierge } = useSiteUI();

  return (
    <section className="border-b border-hairline bg-parchment">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 md:pt-12 md:pb-14 lg:px-8">
        {/* Editorial Split Hero */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
              Datchet, Berkshire · 11 to 18 Church of England School
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-navy sm:text-5xl">
              Secondary education and Sixth Form built around every child.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {SCHOOL_INFO.ethos} ({SCHOOL_INFO.scripture}). Guided by Courage, Compassion, and
              Commitment, Churchmead welcomes 120 Year 7 students each September alongside a
              dedicated Sixth Form.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                id="hero-book-tour-btn"
                onClick={openTourModal}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <span>Book a Tour</span>
                <ArrowRight className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              </button>
              <button
                type="button"
                id="hero-report-absence-btn"
                onClick={openAbsenceModal}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-navy bg-white px-6 text-sm font-semibold text-navy transition-colors hover:bg-stone-warm"
              >
                <span>Report Absence</span>
              </button>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 px-3 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
              >
                <Phone className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-hairline bg-white p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm">
                <Image
                  src="/images/campus-community.jpg"
                  alt="Headteacher Mr Chris Tomes walking along the tree-lined Churchmead School campus bridge with three smiling students in uniform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-xs text-ink-muted">
                <span>Headteacher Mr C Tomes with Churchmead students on campus</span>
                <span className="shrink-0 font-semibold text-navy">Priory Way, Datchet</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Dual-Audience Quick Action Dock */}
        <div className="mt-10 grid grid-cols-1 border border-hairline bg-white md:grid-cols-2 md:divide-x md:divide-hairline">
          {/* Current Families */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-serif text-lg font-semibold text-navy">
                For Current Families
              </h2>
              <span className="text-xs font-medium text-ink-muted">Daily parent tools</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={SCHOOL_INFO.portals.arbor}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Open Arbor</span>
                <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </a>
              <Link
                href="/term-dates"
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Term Dates 2026/27</span>
                <Calendar className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={openAbsenceModal}
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-left text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Report Absence</span>
                <ClipboardList className="h-4 w-4 text-crimson" aria-hidden="true" />
              </button>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Call {SCHOOL_INFO.phoneDisplay}</span>
                <Phone className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Prospective Families */}
          <div className="border-t border-hairline p-5 sm:p-6 md:border-t-0">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-serif text-lg font-semibold text-navy">
                For Prospective Families
              </h2>
              <span className="text-xs font-medium text-ink-muted">Year 7 & Sixth Form</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={openTourModal}
                className="flex min-h-[48px] items-center justify-between border border-navy bg-navy px-3.5 text-left text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <span>Book a Tour</span>
                <Compass className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              </button>
              <Link
                href="/admissions"
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Year 7 Admissions</span>
                <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </Link>
              <Link
                href="/curriculum?stage=Sixth+Form"
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Explore Sixth Form</span>
                <GraduationCap className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openConcierge()}
                className="flex min-h-[48px] items-center justify-between border border-hairline bg-parchment px-3.5 text-left text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <span>Ask School Assistant</span>
                <MessageSquare className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

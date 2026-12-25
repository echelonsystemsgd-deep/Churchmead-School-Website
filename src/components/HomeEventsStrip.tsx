"use client";

import React from "react";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import { SCHOOL_EVENTS_2027, type SchoolEvent } from "@/data/school";
import { downloadIcsFile } from "@/lib/ics";

export function HomeEventsStrip() {
  const upcoming = SCHOOL_EVENTS_2027.slice(0, 5);

  function handleDownload(ev: SchoolEvent) {
    downloadIcsFile(`churchmead-${ev.id}.ics`, {
      uid: ev.id,
      title: ev.title,
      description: ev.summary,
      location: ev.location,
      startDate: ev.startDate,
      endDate: ev.endDate,
      allDay: true,
    });
  }

  return (
    <section className="border-b border-hairline bg-stone-warm/65 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
              Term 3 Diary · 2026/2027
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
              Upcoming dates for families
            </h2>
          </div>
          <Link
            href="/term-dates"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
          >
            <span>All 2026/27 term dates</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Hairline ledger */}
        <ul className="divide-y divide-hairline border-b border-hairline">
          {upcoming.map((ev) => (
            <li
              key={ev.id}
              className="grid grid-cols-1 items-center gap-3 py-4 sm:grid-cols-12 sm:gap-4"
            >
              <div className="sm:col-span-3">
                <p className="text-sm font-semibold text-navy">{ev.dateLabel}</p>
                <span className="inline-block text-[11px] font-semibold tracking-wide text-emerald-crest uppercase">
                  {ev.category}
                </span>
              </div>
              <div className="sm:col-span-6">
                <p className="font-serif text-lg font-medium text-navy">{ev.title}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{ev.summary}</p>
              </div>
              <div className="sm:col-span-3 sm:flex sm:justify-end">
                <button
                  type="button"
                  onClick={() => handleDownload(ev)}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-white px-3.5 text-xs font-semibold text-navy transition-colors hover:border-navy"
                >
                  <Download className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  <span>Add to Calendar (.ics)</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

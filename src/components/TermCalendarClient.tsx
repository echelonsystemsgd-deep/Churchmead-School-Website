"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import {
  SCHOOL_EVENTS_2027,
  type EventCategory,
  type SchoolEvent,
} from "@/data/school";
import { downloadIcsFile } from "@/lib/ics";

const CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Term Dates",
  "Trips",
  "Parents",
  "Exams",
];

export function TermCalendarClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | EventCategory>("All");

  const filtered =
    activeCategory === "All"
      ? SCHOOL_EVENTS_2027
      : SCHOOL_EVENTS_2027.filter((ev) => ev.category === activeCategory);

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
    <div>
      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter school calendar events"
        className="flex flex-wrap gap-2 border-b border-hairline pb-4"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[44px] px-4 text-sm font-semibold transition-colors ${
                active
                  ? "bg-navy text-white"
                  : "border border-hairline bg-white text-navy hover:border-navy"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Events Ledger */}
      <ul className="divide-y divide-hairline border-b border-hairline bg-white">
        {filtered.map((ev) => (
          <li
            key={ev.id}
            className="grid grid-cols-1 items-center gap-3 p-4 sm:grid-cols-12 sm:gap-4 sm:px-6"
          >
            <div className="sm:col-span-3">
              <p className="text-sm font-semibold text-navy">{ev.dateLabel}</p>
              <span className="inline-block text-[11px] font-bold tracking-wide text-emerald-crest uppercase">
                {ev.category}
              </span>
            </div>
            <div className="sm:col-span-6">
              <h3 className="font-serif text-lg font-semibold text-navy">{ev.title}</h3>
              <p className="mt-0.5 text-sm text-ink-muted">{ev.summary}</p>
              <p className="mt-1 text-xs text-ink-muted">Location: {ev.location}</p>
            </div>
            <div className="sm:col-span-3 sm:flex sm:justify-end">
              <button
                type="button"
                onClick={() => handleDownload(ev)}
                className="inline-flex min-h-[44px] items-center gap-2 border border-hairline bg-parchment px-3.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
              >
                <Download className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>Add to Calendar (.ics)</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

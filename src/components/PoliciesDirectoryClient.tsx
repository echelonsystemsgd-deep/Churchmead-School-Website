"use client";

import React, { useMemo, useState } from "react";
import { Search, FileText, Mail } from "lucide-react";
import { SCHOOL_INFO, SCHOOL_POLICIES, type PolicyDoc } from "@/data/school";

const CATEGORIES: ("All" | PolicyDoc["category"])[] = [
  "All",
  "Safeguarding",
  "Admissions & Attendance",
  "Curriculum & SEND",
  "Governance & Finance",
];

export function PoliciesDirectoryClient() {
  const [category, setCategory] = useState<"All" | PolicyDoc["category"]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return SCHOOL_POLICIES.filter((doc) => {
      if (category !== "All" && doc.category !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return `${doc.title} ${doc.category} ${doc.summary}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter policies by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] px-3.5 text-sm font-semibold transition-colors ${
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

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="policy-search" className="sr-only">
            Search statutory documents
          </label>
          <input
            id="policy-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search policies..."
            className="min-h-[44px] w-full border border-hairline bg-white pr-3 pl-9 text-base text-ink lg:w-64"
          />
        </div>
      </div>

      <ul className="divide-y divide-hairline border-b border-hairline bg-white">
        {filtered.map((doc) => (
          <li
            key={doc.id}
            className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold tracking-wider text-emerald-crest uppercase">
                  {doc.category}
                </span>
                {doc.statutory && (
                  <span className="border border-navy/25 bg-stone-warm px-2 py-0.5 text-[10px] font-bold tracking-wide text-navy uppercase">
                    Statutory DfE / Ofsted
                  </span>
                )}
              </div>
              <h2 className="mt-1 font-serif text-lg font-semibold text-navy">{doc.title}</h2>
              <p className="mt-1 text-sm text-ink-muted">{doc.summary}</p>
              <p className="mt-1 text-xs text-ink-muted">
                Format: {doc.fileSize} · Review cycle: {doc.updated}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={`mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(`Policy Copy Request: ${doc.title}`)}`}
                className="inline-flex min-h-[44px] items-center gap-2 border border-navy bg-parchment px-4 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <FileText className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>Request / View Copy</span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col justify-between gap-3 border border-hairline bg-stone-warm/60 p-5 sm:flex-row sm:items-center">
        <p className="text-sm text-ink">
          Paper copies of any Churchmead School policy are provided free of charge on request.
        </p>
        <a
          href={SCHOOL_INFO.emailHref}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-navy px-4 text-xs font-semibold text-white hover:bg-navy-soft"
        >
          <Mail className="h-4 w-4 text-gold-crest" aria-hidden="true" />
          <span>Email {SCHOOL_INFO.email}</span>
        </a>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, ExternalLink } from "lucide-react";
import { GLOBAL_SEARCH_INDEX } from "@/data/school";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const POPULAR_QUERIES = ["Term dates", "Uniform", "Safeguarding", "Admissions", "Arbor", "Facilities"];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return GLOBAL_SEARCH_INDEX.slice(0, 8);
    }
    return GLOBAL_SEARCH_INDEX.filter((item) => {
      const hay = `${item.title} ${item.category} ${item.description} ${item.keywords.join(" ")}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 12);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-hidden overscroll-contain bg-navy/70 p-4 pt-12 backdrop-blur-[2px] sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overscroll-contain border border-hairline bg-parchment shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-hairline bg-white px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
          <label htmlFor="global-search-input" id="search-modal-title" className="sr-only">
            Search Churchmead School
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term dates, policies, subjects, staff, uniform..."
            className="min-h-[44px] w-full bg-transparent text-base text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-ink-muted hover:text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-hairline bg-stone-warm/60 px-4 py-2.5">
          <span className="text-xs font-semibold text-ink-muted uppercase">Quick lookup:</span>
          {POPULAR_QUERIES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="min-h-[36px] border border-hairline bg-white px-2.5 text-xs font-medium text-navy hover:border-navy"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-hairline">
          {results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-serif text-lg text-navy">No matching pages found</p>
              <p className="mt-1 text-sm text-ink-muted">
                Try searching for Term Dates, Safeguarding, Uniform, Admissions, or call reception on{" "}
                <a href="tel:01753211330" className="font-semibold text-navy underline">
                  01753 211330
                </a>
                .
              </p>
            </div>
          ) : (
            results.map((item) => {
              const isExternal = item.href.startsWith("http");
              const inner = (
                <div className="flex items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-white">
                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-semibold tracking-wide text-crimson uppercase">
                      {item.category}
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-navy">{item.title}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{item.description}</p>
                  </div>
                  {isExternal ? (
                    <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  )}
                </div>
              );

              return isExternal ? (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="block"
                >
                  {inner}
                </a>
              ) : (
                <Link key={item.id} href={item.href} onClick={onClose} className="block">
                  {inner}
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

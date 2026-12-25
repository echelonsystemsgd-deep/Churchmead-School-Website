"use client";

import React, { useMemo, useState } from "react";
import { Search, FileText, Mail, X, CheckCircle2 } from "lucide-react";
import { SCHOOL_INFO, SCHOOL_POLICIES, type PolicyDoc } from "@/data/school";
import { useModalLock } from "@/lib/useModalLock";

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
  const [selectedDoc, setSelectedDoc] = useState<PolicyDoc | null>(null);
  const [reqName, setReqName] = useState("");
  const [reqEmail, setReqEmail] = useState("");
  const [reqSubmitting, setReqSubmitting] = useState(false);
  const [reqReference, setReqReference] = useState<string | null>(null);

  useModalLock(Boolean(selectedDoc));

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

  async function handleCopyRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedDoc) return;
    setReqSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: "General School Office (Mrs D Clarke)",
          name: reqName,
          email: reqEmail,
          message: `Requesting digital or printed copy of policy: ${selectedDoc.title} (${selectedDoc.fileSize}).`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reference) {
        setReqReference(data.reference);
      }
    } finally {
      setReqSubmitting(false);
    }
  }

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
              <h3 className="mt-1 font-serif text-lg font-semibold text-navy">{doc.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{doc.summary}</p>
              <p className="mt-1 text-xs text-ink-muted">
                Format: {doc.fileSize} · Review cycle: {doc.updated}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedDoc(doc);
                  setReqReference(null);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 border border-navy bg-parchment px-4 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <FileText className="h-4 w-4 text-crimson" aria-hidden="true" />
                <span>View Summary &amp; Request Copy</span>
              </button>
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
          <span>{SCHOOL_INFO.email}</span>
        </a>
      </div>

      {/* Policy Detail & Copy Request Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-navy/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain border border-hairline bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline bg-navy px-5 py-4 text-white">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-gold-crest uppercase">
                  {selectedDoc.category} · {selectedDoc.fileSize}
                </p>
                <h2 id="policy-modal-title" className="mt-1 font-serif text-xl font-semibold">
                  {selectedDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                aria-label="Close policy dialog"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-parchment hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <p className="text-sm leading-relaxed text-ink">{selectedDoc.summary}</p>
              <p className="text-xs text-ink-muted">
                Review cycle: {selectedDoc.updated}. Request a free printed or PDF copy directly
                from our school office below.
              </p>

              {reqReference ? (
                <div className="border border-emerald-crest/40 bg-parchment p-4">
                  <div className="flex items-center gap-2 text-emerald-crest">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <p className="text-xs font-bold uppercase">Copy Request Logged</p>
                  </div>
                  <p className="mt-1.5 text-sm text-navy">
                    Reference <strong>{reqReference}</strong> sent to our school office.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCopyRequest} className="space-y-3 border-t border-hairline pt-4">
                  <div>
                    <label htmlFor="pol-req-name" className="block text-sm font-semibold text-navy">
                      Your name
                    </label>
                    <input
                      id="pol-req-name"
                      type="text"
                      required
                      value={reqName}
                      onChange={(e) => setReqName(e.target.value)}
                      placeholder="e.g. Claire Evans"
                      className="mt-1 min-h-[44px] w-full border border-hairline bg-parchment px-3 text-base text-ink"
                    />
                  </div>
                  <div>
                    <label htmlFor="pol-req-email" className="block text-sm font-semibold text-navy">
                      Email address
                    </label>
                    <input
                      id="pol-req-email"
                      type="email"
                      required
                      value={reqEmail}
                      onChange={(e) => setReqEmail(e.target.value)}
                      placeholder="name@example.co.uk"
                      className="mt-1 min-h-[44px] w-full border border-hairline bg-parchment px-3 text-base text-ink"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={reqSubmitting}
                    className="flex min-h-[46px] w-full items-center justify-center bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-soft disabled:opacity-50"
                  >
                    {reqSubmitting ? "Sending request..." : "Request Free Digital / Printed Copy"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

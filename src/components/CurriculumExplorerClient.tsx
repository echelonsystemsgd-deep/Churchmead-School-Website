"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronRight, X } from "lucide-react";
import { CURRICULUM_SUBJECTS, type SubjectItem } from "@/data/school";
import { useModalLock } from "@/lib/useModalLock";

const STAGES = ["All", "KS3", "GCSE", "Sixth Form"] as const;
const FACULTIES = [
  "All Faculties",
  "Core",
  "Humanities & Languages",
  "Creative & Technical",
  "Social & Applied",
] as const;

export function CurriculumExplorerClient() {
  const [stage, setStage] = useState<(typeof STAGES)[number]>("All");
  const [faculty, setFaculty] = useState<(typeof FACULTIES)[number]>("All Faculties");
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<SubjectItem | null>(null);

  useModalLock(Boolean(selectedSubject));

  const filtered = useMemo(() => {
    return CURRICULUM_SUBJECTS.filter((sub) => {
      if (stage !== "All" && !sub.stages.includes(stage)) return false;
      if (faculty !== "All Faculties" && sub.faculty !== faculty) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${sub.name} ${sub.summary} ${sub.ks3Detail} ${sub.gcseDetail} ${sub.sixthFormDetail ?? ""}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [stage, faculty, search]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter by key stage" className="flex flex-wrap gap-2">
          {STAGES.map((st) => {
            const active = stage === st;
            return (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStage(st)}
                className={`min-h-[44px] px-4 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-navy text-white"
                    : "border border-hairline bg-white text-navy hover:border-navy"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="curriculum-faculty" className="sr-only">
            Filter by faculty
          </label>
          <select
            id="curriculum-faculty"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value as (typeof FACULTIES)[number])}
            className="min-h-[44px] border border-hairline bg-white px-3.5 text-base text-ink"
          >
            {FACULTIES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="curriculum-search" className="sr-only">
              Search subjects
            </label>
            <input
              id="curriculum-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter subjects..."
              className="min-h-[44px] w-full border border-hairline bg-white pr-3 pl-9 text-base text-ink sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Structured Subject Directory */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sub) => (
          <button
            key={sub.id}
            type="button"
            onClick={() => setSelectedSubject(sub)}
            className="flex flex-col justify-between border border-hairline bg-white p-5 text-left transition-colors hover:border-navy"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wider text-emerald-crest uppercase">
                  {sub.faculty}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  {sub.stages.join(" · ")}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-navy">{sub.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sub.summary}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-crimson">
              <span>Inspect KS3 / GCSE / Sixth Form</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-6 border border-hairline bg-white p-8 text-center">
          <p className="font-serif text-lg text-navy">No matching subjects</p>
          <p className="mt-1 text-sm text-ink-muted">
            Clear your filter or choose All to view the full Churchmead curriculum.
          </p>
        </div>
      )}

      {/* Subject Detail Slide-Over Drawer */}
      {selectedSubject && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subject-drawer-title"
          onClick={() => setSelectedSubject(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-parchment shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-navy-soft bg-navy px-6 py-5 text-white">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-crest uppercase">
                  {selectedSubject.faculty} · {selectedSubject.stages.join(" / ")}
                </p>
                <h2 id="subject-drawer-title" className="mt-1 font-serif text-2xl font-semibold">
                  {selectedSubject.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubject(null)}
                aria-label="Close subject details"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-parchment hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <p className="text-base leading-relaxed text-ink">{selectedSubject.summary}</p>

              <div className="border-t border-hairline pt-4">
                <h3 className="text-xs font-bold tracking-wider text-navy uppercase">
                  Key Stage 3 (Years 7 to 9)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {selectedSubject.ks3Detail}
                </p>
              </div>

              <div className="border-t border-hairline pt-4">
                <h3 className="text-xs font-bold tracking-wider text-navy uppercase">
                  Key Stage 4 (GCSE · Years 10 to 11)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {selectedSubject.gcseDetail}
                </p>
              </div>

              {selectedSubject.sixthFormDetail && (
                <div className="border-l-4 border-gold-crest bg-white p-4">
                  <h3 className="text-xs font-bold tracking-wider text-navy uppercase">
                    Sixth Form (A-Level & BTEC Level 3)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {selectedSubject.sixthFormDetail}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

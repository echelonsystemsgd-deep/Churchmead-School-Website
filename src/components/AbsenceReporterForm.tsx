"use client";

import React, { useState } from "react";
import { Phone, CheckCircle2 } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

const YEAR_GROUPS = [
  "Year 7",
  "Year 8",
  "Year 9",
  "Year 10",
  "Year 11",
  "Year 12 (Sixth Form)",
  "Year 13 (Sixth Form)",
];

export function AbsenceReporterForm({ compact = false }: { compact?: boolean }) {
  const [studentName, setStudentName] = useState("");
  const [yearGroup, setYearGroup] = useState("Year 7");
  const [reason, setReason] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    studentName: string;
    yearGroup: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/absence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName, yearGroup, reason, parentPhone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please check all fields and try again.");
      } else {
        setConfirmation({
          reference: data.reference,
          studentName: data.studentName,
          yearGroup: data.yearGroup,
        });
      }
    } catch {
      setError("Network error. Please call reception directly on 01753 211330.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="border border-emerald-crest/40 bg-white p-6">
        <div className="flex items-center gap-2 text-emerald-crest">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-xs font-bold tracking-wider uppercase">Absence Recorded</p>
        </div>
        <h3 className="mt-2 font-serif text-2xl text-navy">
          Thank you. Our attendance office has your report.
        </h3>
        <dl className="mt-4 space-y-2 border-y border-hairline py-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Reference</dt>
            <dd className="font-semibold text-navy">{confirmation.reference}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Student</dt>
            <dd className="font-semibold text-navy">
              {confirmation.studentName} ({confirmation.yearGroup})
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-ink-muted">
          Prototype confirmation: connect to your n8n or Arbor attendance webhook for live MIS logging.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setStudentName("");
            setReason("");
          }}
          className="mt-4 inline-flex min-h-[44px] items-center border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          Report another absence
        </button>
      </div>
    );
  }

  return (
    <div className={compact ? "" : "border border-hairline bg-white p-6 sm:p-8"}>
      <div className="mb-5 flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wider text-crimson uppercase">
            Before 8:30am Daily
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Prefer to phone? Call the attendance line directly.
          </p>
        </div>
        <a
          href={SCHOOL_INFO.phoneHref}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 border border-navy bg-parchment px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          <Phone className="h-4 w-4 text-crimson" aria-hidden="true" />
          <span>Call {SCHOOL_INFO.phoneDisplay}</span>
        </a>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="abs-student-name" className="block text-sm font-semibold text-navy">
              Student full name
            </label>
            <input
              id="abs-student-name"
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Oliver Patel"
              className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
            />
          </div>

          <div>
            <label htmlFor="abs-year-group" className="block text-sm font-semibold text-navy">
              Year group
            </label>
            <select
              id="abs-year-group"
              value={yearGroup}
              onChange={(e) => setYearGroup(e.target.value)}
              className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
            >
              {YEAR_GROUPS.map((yg) => (
                <option key={yg} value={yg}>
                  {yg}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="abs-reason" className="block text-sm font-semibold text-navy">
            Reason for absence
          </label>
          <textarea
            id="abs-reason"
            required
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Brief details of illness or medical appointment"
            className="mt-1.5 w-full border border-hairline bg-parchment p-3.5 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="abs-parent-phone" className="block text-sm font-semibold text-navy">
            Parent or carer contact number
          </label>
          <input
            id="abs-parent-phone"
            type="tel"
            required
            value={parentPhone}
            onChange={(e) => setParentPhone(e.target.value)}
            placeholder="e.g. 07700 900123"
            className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
          />
        </div>

        {error && (
          <p role="alert" className="border-l-4 border-crimson bg-crimson/5 px-3 py-2 text-sm text-crimson">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex min-h-[48px] w-full items-center justify-center bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft disabled:opacity-50"
        >
          {submitting ? "Sending report..." : "Submit Absence Report"}
        </button>
      </form>
    </div>
  );
}

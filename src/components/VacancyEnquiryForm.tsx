"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const ROLE_TYPES = [
  "Teaching Staff (Secondary & Sixth Form)",
  "Learning Support / SEND Assistant",
  "Administrative & Site Support Staff",
  "Parent or Community Governor",
];

export function VacancyEnquiryForm() {
  const [roleType, setRoleType] = useState(ROLE_TYPES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    roleType: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/vacancies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleType, name, email, summary }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please complete all fields.");
      } else {
        setConfirmation({ reference: data.reference, roleType: data.roleType });
      }
    } catch {
      setError("Could not send your enquiry. Please call 01753 211330.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="border border-emerald-crest/40 bg-white p-6">
        <div className="flex items-center gap-2 text-emerald-crest">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="text-xs font-bold tracking-wider uppercase">Recruitment Enquiry Logged</p>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
          Thank you for your interest in joining Churchmead
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Reference <strong className="text-navy">{confirmation.reference}</strong> has been
          recorded for <strong className="text-navy">{confirmation.roleType}</strong>. Our school
          office will follow up with current application packs and safer recruitment guidance.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setSummary("");
          }}
          className="mt-5 inline-flex min-h-[44px] items-center border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-hairline bg-white p-6 sm:p-8">
      <div>
        <label htmlFor="vac-role" className="block text-sm font-semibold text-navy">
          Area of interest
        </label>
        <select
          id="vac-role"
          value={roleType}
          onChange={(e) => setRoleType(e.target.value)}
          className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
        >
          {ROLE_TYPES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vac-name" className="block text-sm font-semibold text-navy">
            Your full name
          </label>
          <input
            id="vac-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Hannah Brooks"
            className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
          />
        </div>
        <div>
          <label htmlFor="vac-email" className="block text-sm font-semibold text-navy">
            Email address
          </label>
          <input
            id="vac-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.co.uk"
            className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="vac-summary" className="block text-sm font-semibold text-navy">
          Subject specialism or brief background
        </label>
        <textarea
          id="vac-summary"
          required
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Tell us about your teaching subject, support experience, or interest in school governance."
          className="mt-1.5 w-full border border-hairline bg-parchment p-3.5 text-base text-ink"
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
        className="flex min-h-[48px] w-full items-center justify-center bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft disabled:opacity-50"
      >
        {submitting ? "Sending enquiry..." : "Register Interest / Request Pack"}
      </button>
    </form>
  );
}

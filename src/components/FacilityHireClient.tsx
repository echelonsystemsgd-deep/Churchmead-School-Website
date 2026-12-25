"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Phone } from "lucide-react";
import { FACILITY_SPACES, SCHOOL_INFO } from "@/data/school";

export function FacilityHireClient() {
  const [selectedId, setSelectedId] = useState(FACILITY_SPACES[0].id);
  const [date, setDate] = useState("2027-01-16");
  const [hours, setHours] = useState(2);
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    spaceName: string;
    date: string;
    hours: number;
    estimatedTotal: number;
  } | null>(null);

  const activeSpace =
    FACILITY_SPACES.find((s) => s.id === selectedId) ?? FACILITY_SPACES[0];
  const estimatedTotal = activeSpace.guideHourlyRate * hours;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/facility-hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spaceName: activeSpace.name,
          date,
          hours,
          estimatedTotal,
          contactName,
          email,
          organisation,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please complete your name and email address.");
      } else {
        setConfirmation({
          reference: data.reference,
          spaceName: data.spaceName,
          date: data.date,
          hours: data.hours,
          estimatedTotal: data.estimatedTotal,
        });
      }
    } catch {
      setError("Could not submit enquiry. Please email office@churchmead.org.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Space Selector */}
      <div className="space-y-4 lg:col-span-7">
        <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
          1. Select a school space (editable guide hourly rates)
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FACILITY_SPACES.map((space) => {
            const active = space.id === activeSpace.id;
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => setSelectedId(space.id)}
                className={`flex flex-col justify-between border p-5 text-left transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-hairline bg-white text-ink hover:border-navy"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-serif text-xl font-semibold">{space.name}</h2>
                    <span
                      className={`shrink-0 text-sm font-bold ${
                        active ? "text-gold-crest" : "text-emerald-crest"
                      }`}
                    >
                      £{space.guideHourlyRate}/hr
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs ${
                      active ? "text-parchment/80" : "text-ink-muted"
                    }`}
                  >
                    {space.capacity}
                  </p>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      active ? "text-parchment/90" : "text-ink-muted"
                    }`}
                  >
                    {space.description}
                  </p>
                </div>

                <ul className="mt-4 space-y-1 border-t border-current/15 pt-3 text-xs">
                  {space.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-ink-muted">
          Guide rates are editable placeholders pending final confirmation against the school
          Lettings & Hire Costs schedule from Business Manager Heidi David.
        </p>
      </div>

      {/* Enquiry Calculator & 3-Field Form */}
      <div className="lg:col-span-5">
        {confirmation ? (
          <div className="border border-emerald-crest/40 bg-white p-6">
            <div className="flex items-center gap-2 text-emerald-crest">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <p className="text-xs font-bold tracking-wider uppercase">Enquiry Sent</p>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
              Thank you for your hire enquiry
            </h3>
            <dl className="mt-4 space-y-2 border-y border-hairline py-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Reference</dt>
                <dd className="font-semibold text-navy">{confirmation.reference}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Space</dt>
                <dd className="font-semibold text-navy">{confirmation.spaceName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Date & Duration</dt>
                <dd className="font-semibold text-navy">
                  {confirmation.date} ({confirmation.hours} hrs)
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Guide Estimate</dt>
                <dd className="font-semibold text-navy">£{confirmation.estimatedTotal}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-ink-muted">
              Heidi David (School Business Manager) will confirm availability and final hire terms.
            </p>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="mt-4 inline-flex min-h-[44px] items-center border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <div className="border border-hairline bg-white p-6">
            <p className="text-xs font-semibold tracking-wider text-crimson uppercase">
              2. Estimate & Enquire
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-navy">
              {activeSpace.name}
            </h2>
            <p className="mt-1 text-xs text-ink-muted">{activeSpace.availability}</p>

            <div className="mt-4 flex items-baseline justify-between border-y border-hairline bg-stone-warm/60 px-4 py-3">
              <span className="text-sm font-medium text-ink">
                Guide estimate ({hours} {hours === 1 ? "hour" : "hours"})
              </span>
              <span className="font-serif text-2xl font-bold text-navy">
                £{estimatedTotal}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hire-date" className="block text-sm font-semibold text-navy">
                    Preferred date
                  </label>
                  <input
                    id="hire-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3 text-base text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="hire-hours" className="block text-sm font-semibold text-navy">
                    Duration (hours)
                  </label>
                  <select
                    id="hire-hours"
                    value={hours}
                    onChange={(e) => setHours(Number(e.target.value))}
                    className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3 text-base text-ink"
                  >
                    {[1, 2, 3, 4, 5, 6].map((h) => (
                      <option key={h} value={h}>
                        {h} {h === 1 ? "hour" : "hours"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="hire-name" className="block text-sm font-semibold text-navy">
                  Your name & club / organisation
                </label>
                <input
                  id="hire-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. David Green, Datchet Youth FC"
                  className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
                />
              </div>

              <div>
                <label htmlFor="hire-email" className="block text-sm font-semibold text-navy">
                  Email address
                </label>
                <input
                  id="hire-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@club.org.uk"
                  className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
                />
              </div>

              <div>
                <label htmlFor="hire-notes" className="block text-sm font-semibold text-navy">
                  Activity notes (optional)
                </label>
                <input
                  id="hire-notes"
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="e.g. Weekly Tuesday badminton club"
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
                className="flex min-h-[48px] w-full items-center justify-center bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft disabled:opacity-50"
              >
                {submitting ? "Sending enquiry..." : "Request Booking Availability"}
              </button>
            </form>

            <div className="mt-5 border-t border-hairline pt-4 text-xs text-ink-muted">
              <p className="font-semibold text-navy">Heidi David, School Business Manager</p>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="mt-1 inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-navy underline"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-crest" aria-hidden="true" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Download, ArrowLeft, ArrowRight } from "lucide-react";
import { downloadIcsFile } from "@/lib/ics";

type Pathway = "Year 7 Entry" | "Sixth Form Entry";

interface TourSlot {
  id: string;
  pathway: Pathway;
  dateLabel: string;
  timeLabel: string;
  icsStart: string;
  icsEnd: string;
  placesNote: string;
}

const TOUR_SLOTS: TourSlot[] = [
  {
    id: "y7-jan-14",
    pathway: "Year 7 Entry",
    dateLabel: "Thursday 14 January 2027",
    timeLabel: "9:15am to 10:30am",
    icsStart: "20270114T091500",
    icsEnd: "20270114T103000",
    placesNote: "Headteacher talk & student-led campus tour",
  },
  {
    id: "y7-jan-28",
    pathway: "Year 7 Entry",
    dateLabel: "Thursday 28 January 2027",
    timeLabel: "9:15am to 10:30am",
    icsStart: "20270128T091500",
    icsEnd: "20270128T103000",
    placesNote: "Working morning tour with senior staff",
  },
  {
    id: "y7-feb-04",
    pathway: "Year 7 Entry",
    dateLabel: "Thursday 4 February 2027",
    timeLabel: "5:00pm to 6:30pm",
    icsStart: "20270204T170000",
    icsEnd: "20270204T183000",
    placesNote: "Early evening prospective family tour",
  },
  {
    id: "sf-jan-21",
    pathway: "Sixth Form Entry",
    dateLabel: "Thursday 21 January 2027",
    timeLabel: "4:30pm to 6:00pm",
    icsStart: "20270121T163000",
    icsEnd: "20270121T180000",
    placesNote: "Sixth Form subjects & A-Level / BTEC showcase",
  },
  {
    id: "sf-feb-03",
    pathway: "Sixth Form Entry",
    dateLabel: "Wednesday 3 February 2027",
    timeLabel: "9:30am to 10:45am",
    icsStart: "20270203T093000",
    icsEnd: "20270203T104500",
    placesNote: "Morning tour of Sixth Form study spaces",
  },
];

export function TourBookingWidget({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pathway, setPathway] = useState<Pathway>("Year 7 Entry");
  const [selectedSlotId, setSelectedSlotId] = useState<string>(TOUR_SLOTS[0].id);
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    reference: string;
    slot: TourSlot;
    parentName: string;
    email: string;
  } | null>(null);

  const availableSlots = TOUR_SLOTS.filter((s) => s.pathway === pathway);
  const activeSlot =
    availableSlots.find((s) => s.id === selectedSlotId) ?? availableSlots[0];

  function handlePathwaySelect(next: Pathway) {
    setPathway(next);
    const first = TOUR_SLOTS.find((s) => s.pathway === next);
    if (first) setSelectedSlotId(first.id);
    setStep(2);
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/tour-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pathway,
          slotId: activeSlot.id,
          slotLabel: `${activeSlot.dateLabel}, ${activeSlot.timeLabel}`,
          parentName,
          email,
          phone,
          guests,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please complete your details.");
      } else {
        setConfirmed({
          reference: data.reference,
          slot: activeSlot,
          parentName: data.parentName,
          email: data.email,
        });
      }
    } catch {
      setError("Could not complete booking. Please call 01753 211330.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleDownloadInvite() {
    if (!confirmed) return;
    downloadIcsFile(`churchmead-tour-${confirmed.slot.id}.ics`, {
      uid: confirmed.reference,
      title: `Churchmead School Tour (${confirmed.slot.pathway})`,
      description: `Confirmed visit for ${confirmed.parentName}. Reference: ${confirmed.reference}. Reception: 01753 211330.`,
      location: "Churchmead Church of England School, Priory Way, Datchet, SL3 9JQ",
      startDate: confirmed.slot.icsStart,
      endDate: confirmed.slot.icsEnd,
      allDay: false,
    });
  }

  if (confirmed) {
    return (
      <div className="border border-emerald-crest/40 bg-white p-6">
        <div className="flex items-center gap-2 text-emerald-crest">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-xs font-bold tracking-wider uppercase">Tour Slot Reserved</p>
        </div>
        <h3 className="mt-2 font-serif text-2xl text-navy">
          We look forward to meeting you at Churchmead.
        </h3>
        <dl className="mt-4 space-y-2 border-y border-hairline py-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Reference</dt>
            <dd className="font-semibold text-navy">{confirmed.reference}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Pathway</dt>
            <dd className="font-semibold text-navy">{confirmed.slot.pathway}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Date & Time</dt>
            <dd className="font-semibold text-navy">
              {confirmed.slot.dateLabel} · {confirmed.slot.timeLabel}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Visitor</dt>
            <dd className="font-semibold text-navy">{confirmed.parentName}</dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            id="tour-download-ics"
            onClick={handleDownloadInvite}
            className="inline-flex min-h-[46px] items-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
          >
            <Download className="h-4 w-4 text-gold-crest" aria-hidden="true" />
            <span>Add to Calendar (.ics)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setStep(1);
            }}
            className="inline-flex min-h-[46px] items-center border border-hairline px-4 text-sm font-medium text-navy hover:border-navy"
          >
            Book another visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? "" : "border border-hairline bg-white p-6 sm:p-8"}>
      {/* Step indicator */}
      <ol className="mb-6 grid grid-cols-3 gap-2 border-b border-hairline pb-4 text-xs font-semibold">
        {[
          { num: 1, label: "1. Pathway" },
          { num: 2, label: "2. Date & Slot" },
          { num: 3, label: "3. Your Details" },
        ].map((item) => (
          <li
            key={item.num}
            className={`px-2 py-1.5 text-center ${
              step === item.num
                ? "bg-navy text-white"
                : step > item.num
                ? "bg-stone-warm text-emerald-crest"
                : "bg-parchment text-ink-muted"
            }`}
          >
            {item.label}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-ink-muted">
            Choose which entry point you are considering for your child.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["Year 7 Entry", "Sixth Form Entry"] as Pathway[]).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handlePathwaySelect(opt)}
                className="flex min-h-[96px] flex-col justify-between border border-hairline bg-parchment p-5 text-left transition-colors hover:border-navy hover:bg-white"
              >
                <span className="font-serif text-xl font-semibold text-navy">{opt}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-crimson">
                  {opt === "Year 7 Entry"
                    ? "120 places per year · RBWM & Slough"
                    : "A-Level & BTEC Level 3 pathways"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-navy">
              Available slots for {pathway}
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-ink-muted hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Change pathway
            </button>
          </div>
          <p className="text-xs text-ink-muted">
            Editable sample Term 3 visit dates pending final 2027 school calendar confirmation.
          </p>
          <div className="space-y-2.5">
            {availableSlots.map((slot) => {
              const selected = activeSlot.id === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`flex min-h-[68px] w-full items-start justify-between gap-4 border p-4 text-left transition-colors ${
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-hairline bg-parchment text-ink hover:border-navy"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold">{slot.dateLabel}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        selected ? "text-parchment/85" : "text-ink-muted"
                      }`}
                    >
                      {slot.timeLabel} · {slot.placesNote}
                    </p>
                  </div>
                  <Calendar
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      selected ? "text-gold-crest" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setStep(3)}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
          >
            <span>Continue to Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={handleConfirm} className="space-y-4">
          <div className="flex items-center justify-between border border-hairline bg-stone-warm/60 px-3.5 py-2.5 text-xs">
            <span className="font-semibold text-navy">
              {pathway} · {activeSlot.dateLabel} ({activeSlot.timeLabel})
            </span>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[36px] font-semibold text-crimson underline"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tour-name" className="block text-sm font-semibold text-navy">
                Parent or carer name
              </label>
              <input
                id="tour-name"
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Sarah Ahmed"
                className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
              />
            </div>

            <div>
              <label htmlFor="tour-email" className="block text-sm font-semibold text-navy">
                Email address
              </label>
              <input
                id="tour-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.co.uk"
                className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tour-phone" className="block text-sm font-semibold text-navy">
                Telephone (optional)
              </label>
              <input
                id="tour-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07700 900123"
                className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
              />
            </div>

            <div>
              <label htmlFor="tour-guests" className="block text-sm font-semibold text-navy">
                Number of visitors
              </label>
              <select
                id="tour-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
              >
                <option value={1}>1 visitor</option>
                <option value={2}>2 visitors (parent + child)</option>
                <option value={3}>3 visitors</option>
                <option value={4}>4 visitors</option>
              </select>
            </div>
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
            {submitting ? "Confirming slot..." : "Confirm School Tour"}
          </button>
        </form>
      )}
    </div>
  );
}

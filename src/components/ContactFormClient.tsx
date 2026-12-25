"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const ENQUIRY_TOPICS = [
  "General School Office (Mrs D Clarke)",
  "Admissions & Tours (admissions@churchmead.org)",
  "Safeguarding & Welfare (R Jenkins, Assistant Headteacher & DSL)",
  "SEND & Inclusion (Miss A Loach, SENDCo)",
  "Sixth Form Enquiry",
  "Facilities Hire (Heidi David)",
  "Chair of Governors (Mrs D Cranmer)",
];

export function ContactFormClient() {
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    topic: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const req = params.get("request");
    if (!req) return;
    const timer = window.setTimeout(() => {
      setMessage(`Please send me a copy of: ${req}`);
      if (req.toLowerCase().includes("prospectus")) {
        setTopic(ENQUIRY_TOPICS[1]);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Please fill in all fields.");
      } else {
        setConfirmation({ reference: data.reference, topic: data.topic });
      }
    } catch {
      setError("Could not send enquiry. Please call 01753 211330 or email office@churchmead.org.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="border border-emerald-crest/40 bg-white p-6">
        <div className="flex items-center gap-2 text-emerald-crest">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <p className="text-xs font-bold tracking-wider uppercase">Enquiry Received</p>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
          Thank you for contacting Churchmead School
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Reference <strong className="text-navy">{confirmation.reference}</strong> has been logged
          for <strong className="text-navy">{confirmation.topic}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setMessage("");
          }}
          className="mt-5 inline-flex min-h-[44px] items-center border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-hairline bg-white p-6 sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="contact-topic" className="block text-sm font-semibold text-navy">
          Enquiry department
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
        >
          {ENQUIRY_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
            Your full name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Claire Evans"
            className="mt-1.5 min-h-[46px] w-full border border-hairline bg-parchment px-3.5 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
            Email address
          </label>
          <input
            id="contact-email"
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
        <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our school office help?"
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
        {submitting ? "Sending message..." : "Send Enquiry"}
      </button>
    </form>
  );
}

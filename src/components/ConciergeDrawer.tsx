"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Send, ShieldAlert, Phone, Mail, ExternalLink, ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import type { ConciergeResponse } from "@/lib/concierge";

interface ConciergeDrawerProps {
  open: boolean;
  prefill?: string;
  onClearPrefill: () => void;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  mode?: ConciergeResponse["mode"];
  links?: ConciergeResponse["links"];
}

const SUGGESTED_QUESTIONS = [
  "When does Term 3 start?",
  "How do Year 7 admissions work?",
  "What are the school uniform rules?",
  "What time does the school day start?",
  "How do I report a safeguarding concern?",
];

export function ConciergeDrawer({
  open,
  prefill,
  onClearPrefill,
  onClose,
}: ConciergeDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      mode: "standard",
      text: "Hello. I answer questions using verified Churchmead School information on term dates, admissions, uniform, school day timings, Arbor, and contact details. For urgent safeguarding matters, I will connect you straight to our Safeguarding Lead.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function sendQuery(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as ConciergeResponse & { error?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          mode: data.mode ?? "standard",
          text: data.answer ?? data.error ?? "Please call the school office on 01753 211330.",
          links: data.links,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          mode: "standard",
          text: "The assistant could not be reached right now. Please call 01753 211330 or email office@churchmead.org.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open && prefill) {
      sendQuery(prefill);
      onClearPrefill();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, prefill]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end overflow-hidden overscroll-contain bg-navy/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="concierge-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col overscroll-contain bg-parchment shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-navy-soft bg-navy px-5 py-4 text-white">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-gold-crest uppercase">
              School Assistant Prototype
            </p>
            <h2 id="concierge-title" className="mt-0.5 font-serif text-xl font-semibold">
              Churchmead Parent & Admissions Concierge
            </h2>
            <p className="mt-1 text-xs text-parchment/80">
              Grounded in verified school information. Safeguarding queries bypass AI.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close school assistant"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-parchment hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {messages.map((msg) => {
            if (msg.mode === "safeguarding_escalation") {
              return (
                <div
                  key={msg.id}
                  id="safeguarding-escalation-card"
                  className="border-2 border-crimson bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-crimson">
                    <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <p className="text-xs font-bold tracking-wider uppercase">
                      Immediate Safeguarding Escalation
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink">{msg.text}</p>
                  <div className="mt-3 space-y-2 border-t border-hairline pt-3 text-sm">
                    <p className="font-semibold text-navy">
                      Designated Safeguarding Lead (DSL): Miss Rachel Jenkins
                    </p>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="flex min-h-[44px] items-center justify-between bg-crimson px-3.5 font-semibold text-white hover:opacity-95"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        Call School: {SCHOOL_INFO.phoneDisplay}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="flex min-h-[44px] items-center gap-2 border border-hairline bg-parchment px-3.5 font-medium text-navy hover:border-navy"
                    >
                      <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                    <a
                      href={SCHOOL_INFO.safeguardingEmailHref}
                      className="flex min-h-[44px] items-center gap-2 border border-hairline bg-parchment px-3.5 font-medium text-navy hover:border-navy"
                    >
                      <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                      <span>{SCHOOL_INFO.safeguardingEmail}</span>
                    </a>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <a
                        href="tel:08001111"
                        className="flex min-h-[44px] items-center justify-center border border-navy bg-white px-2 text-xs font-semibold text-navy"
                      >
                        Childline: 0800 1111
                      </a>
                      <a
                        href="tel:999"
                        className="flex min-h-[44px] items-center justify-center bg-navy px-2 text-xs font-semibold text-white"
                      >
                        Emergency: 999
                      </a>
                    </div>
                    <Link
                      href="/safeguarding"
                      onClick={onClose}
                      className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-crimson underline underline-offset-4"
                    >
                      Open full Safeguarding Hub
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-navy text-white"
                      : "border border-hairline bg-white text-ink"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-hairline pt-2.5">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1 border border-navy px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={link.label}
                            href={link.href}
                            onClick={onClose}
                            className="inline-flex min-h-[38px] items-center gap-1 border border-navy px-3 text-xs font-semibold text-navy hover:bg-navy hover:text-white"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {loading && (
            <p className="text-xs font-medium text-ink-muted">Checking verified school records...</p>
          )}
        </div>

        {/* Suggested prompts */}
        <div className="border-t border-hairline bg-stone-warm/70 px-4 py-2.5">
          <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
            Common questions
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="min-h-[36px] border border-hairline bg-white px-2.5 py-1 text-left text-xs font-medium text-navy hover:border-navy"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery(input);
          }}
          className="flex items-center gap-2 border-t border-hairline bg-white p-3"
        >
          <label htmlFor="concierge-input" className="sr-only">
            Ask a question about Churchmead School
          </label>
          <input
            id="concierge-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about term dates, uniform, admissions..."
            className="min-h-[44px] flex-1 border border-hairline bg-parchment px-3 text-base text-ink placeholder:text-ink-muted"
          />
          <button
            type="submit"
            id="concierge-submit-btn"
            disabled={loading || !input.trim()}
            aria-label="Send question"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center bg-navy px-3.5 text-white disabled:opacity-45"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

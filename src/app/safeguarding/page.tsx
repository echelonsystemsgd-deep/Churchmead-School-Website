import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Phone, Mail, ArrowRight, ExternalLink, GlobeLock } from "lucide-react";
import { CRISIS_HELPLINES, ONLINE_SAFETY_RESOURCES, SAFEGUARDING_TEAM, SCHOOL_INFO } from "@/data/school";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Safeguarding & Child Protection (R Jenkins, DSL)",
  description:
    "Report a safeguarding concern at Churchmead Church of England School. Contact R Jenkins (Assistant Headteacher & DSL) on 01753 211330 or office@churchmead.org.",
  alternates: { canonical: "/safeguarding" },
  openGraph: {
    title: "Safeguarding & Child Protection | Churchmead Church of England School, Datchet",
    description:
      "Report a safeguarding concern at Churchmead Church of England School. Contact R Jenkins (Assistant Headteacher & DSL) on 01753 211330 or office@churchmead.org.",
    url: "/safeguarding",
  },
};

export default function SafeguardingPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Safeguarding", path: "/safeguarding" }])} />
      {/* Urgent Header */}
      <section className="border-b-4 border-crimson bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-crest">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-widest uppercase">
              Statutory Safeguarding Hub
            </p>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Safeguarding at Churchmead School
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
            Every student has the right to feel safe and protected at all times. If you are worried
            about a child or young person, please contact R Jenkins (Assistant Headteacher &amp;
            DSL) immediately via reception.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 bg-crimson px-6 text-sm font-semibold text-white hover:opacity-95"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call School: {SCHOOL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SCHOOL_INFO.emailHref}
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/40 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
            <a
              href="tel:999"
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/40 px-5 text-sm font-semibold text-white hover:border-white"
            >
              <span>Immediate Danger: Call 999</span>
            </a>
          </div>
        </div>
      </section>

      {/* Safeguarding Team */}
      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            Designated Safeguarding Team
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Students can speak to any trusted adult in school, their Tutor, Head of Year, or
            contact R Jenkins (Assistant Headteacher &amp; DSL) via{" "}
            <a href={SCHOOL_INFO.emailHref} className="font-semibold text-navy underline">
              {SCHOOL_INFO.email}
            </a>
            .
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SAFEGUARDING_TEAM.map((person, idx) => (
              <div
                key={person.name}
                className={`border p-5 ${
                  idx === 0
                    ? "border-crimson bg-white ring-1 ring-crimson/20"
                    : "border-hairline bg-white"
                }`}
              >
                {idx === 0 && (
                  <span className="inline-block bg-crimson px-2 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
                    Lead Contact
                  </span>
                )}
                <h3 className="mt-2 font-serif text-xl font-semibold text-navy">{person.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{person.role}</p>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>{person.email}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Out of Hours Crisis Helplines */}
      <section className="border-b border-hairline bg-stone-warm/70 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            Out-of-hours & independent support
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            If a child is at immediate risk outside school hours, call 999 (or 101 for non-emergency
            police advice).
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CRISIS_HELPLINES.map((line) => (
              <div key={line.name} className="border border-hairline bg-white p-5">
                <h3 className="font-serif text-lg font-semibold text-navy">{line.name}</h3>
                <a
                  href={line.href}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-lg font-bold text-crimson underline-offset-4 hover:underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{line.number}</span>
                </a>
                <p className="mt-1 text-sm text-ink-muted">{line.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/policies"
              className="inline-flex min-h-[46px] items-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              <span>View Child Protection Policy & KCSIE</span>
              <ArrowRight className="h-4 w-4 text-gold-crest" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Online Safety & Student Wellbeing */}
      <section id="online-safety" className="bg-parchment py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-emerald-crest">
            <GlobeLock className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-wider uppercase">
              Online Safety (E-Safety) & Exam Wellbeing
            </p>
          </div>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
            Supporting young people online and during exams
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
            We teach responsible digital citizenship across the curriculum and work closely with
            families on e-safety, exam stress support, and pastoral wellbeing.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ONLINE_SAFETY_RESOURCES.map((res) => (
              <a
                key={res.name}
                href={res.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between border border-hairline bg-white p-5 transition-colors hover:border-navy"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-navy">{res.name}</h3>
                    <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{res.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

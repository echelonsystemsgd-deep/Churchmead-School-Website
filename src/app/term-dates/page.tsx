import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { SCHOOL_DAY_TIMINGS, SCHOOL_EVENTS_2027, TERM_DATES_2026_27 } from "@/data/school";
import { TermCalendarClient } from "@/components/TermCalendarClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Term Dates 2026–2027 & School Events Calendar",
  description:
    "Official 2026–2027 term dates, holiday schedule, filterable trips and exam calendar with .ics sync, and school day timings at Churchmead School, Datchet.",
  alternates: { canonical: "/term-dates" },
  openGraph: {
    title: "Term Dates 2026–2027 & School Events Calendar | Churchmead Church of England School, Datchet",
    description:
      "Official 2026–2027 term dates, holiday schedule, filterable trips and exam calendar with .ics sync, and school day timings at Churchmead School, Datchet.",
    url: "/term-dates",
  },
};

function toIsoDate(yyyymmdd: string): string {
  return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
}

const TERM_EVENTS_JSONLD = SCHOOL_EVENTS_2027.slice(0, 6).map((ev) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: ev.title,
  startDate: toIsoDate(ev.startDate),
  endDate: toIsoDate(ev.endDate),
  description: ev.summary,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: ev.location,
  },
  organizer: {
    "@type": "School",
    name: "Churchmead Church of England School",
    url: "https://churchmead.org",
  },
}));

export default function TermDatesPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Term Dates", path: "/term-dates" }])} />
      <JsonLd data={TERM_EVENTS_JSONLD} />
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Academic Year 2026/2027
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Term Dates, Events & School Day
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Filter upcoming school events by category and download any date straight to Apple,
            Google, or Outlook Calendar.
          </p>
        </div>
      </section>

      {/* Interactive Filterable Events Calendar */}
      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
              Interactive Diary
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-navy">
              Key dates, trips, progress evenings & exams
            </h2>
          </div>
          <TermCalendarClient />
        </div>
      </section>

      {/* 6-Term Schedule */}
      <section className="border-b border-hairline bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            2026/2027 Term & Holiday Schedule
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TERM_DATES_2026_27.map((term) => (
              <div key={term.term} className="border border-hairline bg-white p-5">
                <p className="text-xs font-bold tracking-wider text-crimson uppercase">
                  {term.term}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Starts</dt>
                    <dd className="mt-0.5 font-medium text-navy">{term.starts}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Ends</dt>
                    <dd className="mt-0.5 font-medium text-navy">{term.ends}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted uppercase">Holiday</dt>
                    <dd className="mt-0.5 text-ink-muted">{term.holiday}</dd>
                  </div>
                  {term.notes && (
                    <div className="border-t border-hairline pt-2 text-xs font-medium text-emerald-crest">
                      {term.notes}
                    </div>
                  )}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Times of the School Day */}
      <section id="school-day" className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-emerald-crest">
            <Clock className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-wider uppercase">32.5 Hours Weekly</p>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
            Times of the School Day
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Students should arrive on site by 8:20am. Lessons run from 8:30am to 3:00pm, followed by
            clubs, sports, and interventions.
          </p>

          <dl className="mt-6 divide-y divide-hairline border-y border-hairline bg-white">
            {SCHOOL_DAY_TIMINGS.map((row) => (
              <div
                key={row.slot}
                className="grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-12 sm:items-center sm:px-6"
              >
                <dt className="font-semibold text-navy sm:col-span-4">{row.slot}</dt>
                <dd className="font-serif text-lg font-semibold text-crimson sm:col-span-2">
                  {row.time}
                </dd>
                <dd className="text-sm text-ink-muted sm:col-span-6">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

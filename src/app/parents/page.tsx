import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Phone, ClipboardList, Calendar, Shirt, ShieldCheck, Bus, Utensils, Newspaper } from "lucide-react";
import { RECENT_NEWSLETTERS, SCHOOL_INFO, TRANSPORT_ROUTES } from "@/data/school";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Parent Hub, Arbor Portal & Absence Reporting",
  description:
    "Quick access for Churchmead parents and carers: Arbor Parent Portal, Office 365 SSO, Morning Absence Reporter, 2026/27 Term Dates, and uniform guidance.",
  alternates: { canonical: "/parents" },
  openGraph: {
    title: "Parent Hub, Arbor Portal & Absence Reporting | Churchmead Church of England School, Datchet",
    description:
      "Quick access for Churchmead parents and carers: Arbor Parent Portal, Office 365 SSO, Morning Absence Reporter, 2026/27 Term Dates, and uniform guidance.",
    url: "/parents",
  },
};

export default function ParentsHubPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Parents", path: "/parents" }])} />

      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Current Families · Daily Services
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Parents & Carers Hub
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Everything current families need in one place: Arbor, Office 365, morning absence
            reporting, term dates, uniform rules, and safeguarding support.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <a
              href={SCHOOL_INFO.portals.arbor}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between border border-hairline bg-white p-6 transition-colors hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-emerald-crest uppercase">
                    Parent Portal & App
                  </span>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">Arbor Portal</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Check attendance, timetables, messages, school lunch balances, and book Parents&apos;
                  Evening consultations.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-navy underline underline-offset-4">
                Sign in to Arbor
              </span>
            </a>

            <a
              href={SCHOOL_INFO.portals.office365}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between border border-hairline bg-white p-6 transition-colors hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-navy uppercase">
                    Student & Staff Login
                  </span>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  Office 365 SSO
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Single sign-on for student email, Teams, OneDrive, and remote learning resources.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-navy underline underline-offset-4">
                Open Office 365
              </span>
            </a>

            <Link
              href="/parents/report-absence"
              className="flex flex-col justify-between border border-crimson/40 bg-white p-6 transition-colors hover:border-crimson"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-crimson uppercase">
                    Before 8:30am
                  </span>
                  <ClipboardList className="h-4 w-4 text-crimson" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  Morning Absence Reporter
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Report an illness or medical appointment in 4 short fields or tap to call reception.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-crimson underline underline-offset-4">
                Report an absence
              </span>
            </Link>

            <Link
              href="/term-dates"
              className="flex flex-col justify-between border border-hairline bg-white p-6 transition-colors hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-navy uppercase">
                    2026/2027 Calendar
                  </span>
                  <Calendar className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  Term Dates & School Day
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Full 6-term dates, Parents&apos; Evenings, trips with `.ics` download, and 8:30am to
                  3:00pm timings.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-navy underline underline-offset-4">
                View term dates
              </span>
            </Link>

            <Link
              href="/admissions#uniform"
              className="flex flex-col justify-between border border-hairline bg-white p-6 transition-colors hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-emerald-crest uppercase">
                    Suppliers & Pre-Loved
                  </span>
                  <Shirt className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  School Uniform & PE Kit
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Uniform checklist, Goyals & Aqua Uniforms stockists, and free pre-loved uniform at
                  reception.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-navy underline underline-offset-4">
                Check uniform rules
              </span>
            </Link>

            <Link
              href="/safeguarding"
              className="flex flex-col justify-between border border-hairline bg-white p-6 transition-colors hover:border-navy"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-crimson uppercase">
                    Welfare & Safety
                  </span>
                  <ShieldCheck className="h-4 w-4 text-crimson" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  Safeguarding & Wellbeing
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Contact R Jenkins (Assistant Headteacher &amp; DSL) via office@churchmead.org or
                  01753 211330, or view crisis helplines.
                </p>
              </div>
              <span className="mt-4 text-sm font-semibold text-navy underline underline-offset-4">
                Open Safeguarding Hub
              </span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-hairline bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-serif text-xl font-semibold text-navy">Need to speak to reception?</p>
              <p className="text-sm text-ink-muted">
                Mrs D Clarke · Monday to Friday, 8:00am to 4:00pm (term time).
              </p>
            </div>
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              <Phone className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              <span>Call {SCHOOL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* School Buses & Transport Links */}
      <section id="transport" className="border-t border-hairline bg-stone-warm/65 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-emerald-crest">
            <Bus className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-wider uppercase">Getting to Churchmead</p>
          </div>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
            School Buses & Transport Links
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {TRANSPORT_ROUTES.map((item) => (
              <div key={item.route} className="border border-hairline bg-white p-5">
                <h3 className="font-serif text-lg font-semibold text-navy">{item.route}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Canteen Menu & Free School Meals */}
      <section id="canteen" className="border-t border-hairline bg-parchment py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-hairline bg-white p-6">
              <div className="flex items-center gap-2 text-crimson">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">Dining Room & Arbor Pay</p>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Canteen Menu & Cashless Meals
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Our independently run dining room serves hot meals and healthy options daily during
                break and lunch (1:10pm). Families top up student meal balances online through the
                Arbor Parent Portal.
              </p>
              <a
                href={SCHOOL_INFO.portals.arbor}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
              >
                <span>Top up via Arbor Pay</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border border-hairline bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-emerald-crest uppercase">
                Financial Support
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Free School Meals (FSM)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                If your household receives qualifying benefits, your child may be eligible for Free
                School Meals and targeted holiday clubs. All applications are handled confidentially
                through your local authority or via reception.
              </p>
              <a
                href={SCHOOL_INFO.emailHref}
                className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-navy underline underline-offset-4"
              >
                Ask reception in confidence ({SCHOOL_INFO.email})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletters, Medical Info & PTA */}
      <section id="newsletters" className="border-t border-hairline bg-stone-warm/65 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-navy">
                <Newspaper className="h-4 w-4 text-crimson" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">
                  Letters Home & Newsletters
                </p>
              </div>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-navy">
                Recent School Newsletters
              </h2>
              <ul className="mt-4 divide-y divide-hairline border-y border-hairline bg-white">
                {RECENT_NEWSLETTERS.map((nl) => (
                  <li key={nl.issue} className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <div>
                      <p className="text-sm font-semibold text-navy">{nl.issue}</p>
                      <p className="text-xs text-ink-muted">{nl.note}</p>
                    </div>
                    <a
                      href={`mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(`Copy Request: ${nl.issue}`)}`}
                      className="inline-flex min-h-[40px] shrink-0 items-center border border-hairline px-3 text-xs font-semibold text-navy hover:border-navy"
                    >
                      Request copy
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="border border-hairline bg-white p-5">
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Medical, Immunisation & Leave of Absence
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Medical care plans, NHS school immunisation notices, and exceptional Leave of
                  Absence request forms are managed through reception. Contact{" "}
                  <a href={SCHOOL_INFO.emailHref} className="font-semibold text-navy underline">
                    {SCHOOL_INFO.email}
                  </a>
                  .
                </p>
              </div>

              <div className="border-l-4 border-gold-crest bg-white p-5">
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Churchmead School PTA & Feeder Schools
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  Support student enrichment at no extra cost through Churchmead School PTA
                  Easyfundraising, or contact admissions for local Datchet, Slough, and Wraysbury
                  feeder primary school transition dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

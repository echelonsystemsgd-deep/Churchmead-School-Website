import type { Metadata } from "next";
import Link from "next/link";
import { HeartHandshake, ShieldAlert, Sparkles, ArrowRight, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { CanteenMenuClient } from "@/components/CanteenMenuClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Pastoral Care, Wellbeing & School Dining",
  description:
    "Student pastoral care, wellbeing and exam support, clubs and community life, and weekly dining room menu guide at Churchmead Church of England School.",
  alternates: { canonical: "/pastoral" },
  openGraph: {
    title: "Pastoral Care, Wellbeing & School Dining | Churchmead Church of England School, Datchet",
    description:
      "Student pastoral care, wellbeing and exam support, clubs and community life, and weekly dining room menu guide at Churchmead Church of England School.",
    url: "/pastoral",
  },
};

const PASTORAL_PILLARS = [
  {
    title: "Form Tutors & Heads of Year",
    detail:
      "Every student starts the day at 8:30am in Tutor Time with a consistent adult who tracks attendance, organisation, and daily wellbeing.",
  },
  {
    title: "Wellbeing, ELSA & Mentoring",
    detail:
      "Dedicated pastoral support including ELSA sessions, counselling, mentoring meetings, and mindfulness guidance for students needing extra care.",
  },
  {
    title: "Exam & Revision Support",
    detail:
      "Practical GCSE and A-Level preparation including the Year 11 Revision Fair, exam hall familiarisation from Year 7, and calm exam-season check-ins.",
  },
  {
    title: "Clubs, Charity & Student Voice",
    detail:
      "Student-led Eco Club, EBE Baking Club, school drama productions, sports fixtures, and charity fundraising for Daisy's Dream and Save the Children.",
  },
];

export default function PastoralPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Pastoral & Wellbeing", path: "/pastoral" }])} />

      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-crest">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-widest uppercase">
              Pastoral Care · Wellbeing · Dining
            </p>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Pastoral Care, Wellbeing &amp; Student Life
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
            Every child is known by name. Our pastoral team supports emotional wellbeing, exam
            confidence, healthy daily meals, and community life across Years 7 to 13.
          </p>
        </div>
      </section>

      {/* Pastoral Support Pillars */}
      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            How we support every student
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {PASTORAL_PILLARS.map((pillar) => (
              <div key={pillar.title} className="border border-hairline bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-l-4 border-crimson bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-crimson">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">Urgent Welfare Concern</p>
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                Contact R Jenkins (Assistant Headteacher &amp; DSL) via{" "}
                <a href={SCHOOL_INFO.emailHref} className="font-semibold text-navy underline">
                  {SCHOOL_INFO.email}
                </a>{" "}
                or call reception directly.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 bg-crimson px-4 text-sm font-semibold text-white hover:opacity-95"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </a>
              <Link
                href="/safeguarding"
                className="inline-flex min-h-[46px] items-center gap-1.5 border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
              >
                <span>Safeguarding Hub</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Weekly Canteen Menu Guide */}
      <section id="canteen-menu" className="border-b border-hairline bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-emerald-crest">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-wider uppercase">Healthy Daily Meals</p>
          </div>
          <CanteenMenuClient />
        </div>
      </section>
    </div>
  );
}

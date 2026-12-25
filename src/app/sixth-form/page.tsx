import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { CURRICULUM_SUBJECTS, SCHOOL_INFO } from "@/data/school";
import { TourBookingWidget } from "@/components/TourBookingWidget";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Sixth Form Pathways & Admissions",
  description:
    "Explore A-Level and BTEC Level 3 pathways, entry guidance, and Sixth Form Open Evening tours at Churchmead Church of England School in Datchet, Berkshire.",
  alternates: { canonical: "/sixth-form" },
  openGraph: {
    title: "Sixth Form Pathways & Admissions | Churchmead Church of England School, Datchet",
    description:
      "Explore A-Level and BTEC Level 3 pathways, entry guidance, and Sixth Form Open Evening tours at Churchmead Church of England School in Datchet, Berkshire.",
    url: "/sixth-form",
  },
};

export default function SixthFormPage() {
  const sixthFormSubjects = CURRICULUM_SUBJECTS.filter((s) =>
    s.stages.includes("Sixth Form")
  );

  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Sixth Form", path: "/sixth-form" }])} />

      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-gold-crest">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold tracking-widest uppercase">
                  Years 12 & 13 · Post-16 Study
                </p>
              </div>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
                Churchmead Sixth Form
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
                Small class sizes, dedicated post-16 teaching, and A-Level alongside BTEC Level 3
                qualifications preparing students for university, apprenticeships, and careers.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#sixth-form-tour"
                  className="inline-flex min-h-[46px] items-center bg-white px-5 text-sm font-semibold text-navy hover:bg-stone-warm"
                >
                  Book a Sixth Form Tour
                </a>
                <Link
                  href="/curriculum"
                  className="inline-flex min-h-[46px] items-center border border-white/40 px-5 text-sm font-semibold text-white hover:border-white"
                >
                  Full Subject Explorer
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20">
                <Image
                  src="/images/campus-sixth-form.jpg"
                  alt="Churchmead students collaborating during a practical Food and Nutrition session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post-16 Subject Pathways */}
      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            A-Level & BTEC Level 3 Pathways
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Students choose from our broad post-16 subject offer. Specific subject entry criteria
            (such as a minimum Grade 6 in GCSE English for English Literature) are confirmed during
            guidance meetings.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sixthFormSubjects.map((sub) => (
              <div key={sub.id} className="border border-hairline bg-white p-5">
                <p className="text-[11px] font-bold tracking-wider text-emerald-crest uppercase">
                  {sub.faculty}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">{sub.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {sub.sixthFormDetail ?? sub.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/admissions"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-crimson"
            >
              <span>Read full Admissions Policy & application guidance</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Booking */}
      <section id="sixth-form-tour" className="bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
                Visit Churchmead Sixth Form
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Book a Sixth Form Open Evening or morning tour
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Meet subject leaders, tour our study rooms, and discuss your A-Level or BTEC
                combination. For direct questions, call{" "}
                <a href={SCHOOL_INFO.phoneHref} className="font-semibold text-navy underline">
                  {SCHOOL_INFO.phoneDisplay}
                </a>{" "}
                or email{" "}
                <a
                  href={SCHOOL_INFO.admissionsEmailHref}
                  className="font-semibold text-navy underline"
                >
                  {SCHOOL_INFO.admissionsEmail}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-7">
              <TourBookingWidget />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ShieldCheck, Phone, Mail, ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { VacancyEnquiryForm } from "@/components/VacancyEnquiryForm";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Job Vacancies & Working at Churchmead",
  description:
    "Teaching, support staff, and governing body opportunities at Churchmead Church of England School in Datchet, Berkshire. Safer recruitment and application enquiries.",
  alternates: { canonical: "/vacancies" },
  openGraph: {
    title: "Job Vacancies & Working at Churchmead | Churchmead Church of England School, Datchet",
    description:
      "Teaching, support staff, and governing body opportunities at Churchmead Church of England School in Datchet, Berkshire.",
    url: "/vacancies",
  },
};

const RECRUITMENT_PATHWAYS = [
  {
    title: "Teaching & Sixth Form Roles",
    detail:
      "Subject specialists across Key Stage 3, GCSE, and Sixth Form. Register interest for upcoming departmental openings or arrange an informal campus visit.",
  },
  {
    title: "Pastoral, SEND & Support Staff",
    detail:
      "Learning support assistants, exam invigilators, administrative staff, and site support roles helping every student thrive.",
  },
  {
    title: "Governing Body Vacancies",
    detail:
      "Parent and community governors working alongside Chair of Governors Mrs D Cranmer to provide strategic oversight.",
  },
];

export default function VacanciesPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Job Vacancies", path: "/vacancies" }])} />

      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-gold-crest">
            <Briefcase className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-widest uppercase">
              Careers at Churchmead · Datchet, SL3 9JQ
            </p>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Job Vacancies &amp; Working With Us
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
            Join a supportive Church of England secondary school and Sixth Form in Datchet.
            Register your interest below to receive current vacancy packs or arrange an informal
            visit with our leadership team.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
                  Open Recruitment Pathways
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
                  Current opportunities &amp; talent register
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Live role listings are updated by the school office throughout the academic year.
                  [Editable: attach active TES / DfE Teaching Vacancies listings here.]
                </p>
              </div>

              <div className="space-y-4">
                {RECRUITMENT_PATHWAYS.map((item) => (
                  <div key={item.title} className="border border-hairline bg-white p-5">
                    <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="border-l-4 border-emerald-crest bg-white p-5">
                <div className="flex items-center gap-2 text-emerald-crest">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <p className="text-xs font-bold tracking-wider uppercase">Safer Recruitment</p>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Churchmead Church of England School is committed to safeguarding and promoting the
                  welfare of children and young people. All appointments are subject to an enhanced
                  DBS check, references, and Keeping Children Safe in Education (KCSIE) checks.
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-navy underline"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-crest" aria-hidden="true" />
                    <span>{SCHOOL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-navy underline"
                  >
                    <Mail className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <VacancyEnquiryForm />
              <div className="mt-6 flex items-center justify-between border border-hairline bg-stone-warm/60 px-5 py-4 text-sm">
                <span className="text-ink-muted">Looking to hire a sports hall or classroom?</span>
                <Link
                  href="/facilities-hire"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-navy underline underline-offset-4 hover:text-crimson"
                >
                  <span>Community Facility Hire</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

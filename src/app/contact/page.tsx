import type { Metadata } from "next";
import { Phone, Mail, MapPin, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { KEY_STAFF, SCHOOL_INFO } from "@/data/school";
import { ContactFormClient } from "@/components/ContactFormClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { SchoolLocationMap } from "@/components/SchoolLocationMap";

export const metadata: Metadata = {
  title: "Contact Us — Priory Way, Datchet, Berkshire SL3 9JQ",
  description:
    "Contact Churchmead Church of England School, Priory Way, Datchet, Berkshire SL3 9JQ. Call 01753 211330, email office@churchmead.org, or message reception.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Churchmead School | Datchet, Berkshire SL3 9JQ",
    description:
      "Contact Churchmead Church of England School, Priory Way, Datchet, Berkshire SL3 9JQ. Call 01753 211330 or email office@churchmead.org.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Datchet, Berkshire · SL3 9JQ
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Contact Churchmead School
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Speak directly with our reception team, email the school office, or send an online
            enquiry below.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-hairline bg-white p-6">
                <h2 className="font-serif text-2xl font-semibold text-navy">Main Reception</h2>
                <div className="mt-4 space-y-3 text-sm">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                    <span className="text-ink">{SCHOOL_INFO.address.full}</span>
                  </p>
                  <p>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-3 text-base font-bold text-navy underline underline-offset-4"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-emerald-crest" aria-hidden="true" />
                      <span>{SCHOOL_INFO.phoneDisplay}</span>
                    </a>
                  </p>
                  <p>
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="inline-flex min-h-[44px] items-center gap-3 font-semibold text-navy underline underline-offset-4"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-gold-crest" aria-hidden="true" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </p>
                </div>
                <p className="mt-4 border-t border-hairline pt-4 text-xs text-ink-muted">
                  Receptionist: Mrs D Clarke · School office hours: Monday to Friday, 8:00am to
                  4:00pm (term time).
                </p>
              </div>

              <div className="border-l-4 border-crimson bg-white p-5">
                <div className="flex items-center gap-2 text-crimson">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <p className="text-xs font-bold tracking-wider uppercase">Safeguarding Concern</p>
                </div>
                <p className="mt-2 text-sm text-ink-muted">
                  For urgent student safety concerns, ask for R Jenkins (Assistant Headteacher &amp;
                  DSL) on{" "}
                  <a href={SCHOOL_INFO.phoneHref} className="font-semibold text-navy underline">
                    {SCHOOL_INFO.phoneDisplay}
                  </a>{" "}
                  or email{" "}
                  <a href={SCHOOL_INFO.emailHref} className="font-semibold text-navy underline">
                    {SCHOOL_INFO.email}
                  </a>
                  , or visit the{" "}
                  <Link href="/safeguarding" className="font-semibold text-crimson underline">
                    Safeguarding Hub
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Online Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>

      {/* Live Interactive Google Map */}
      <SchoolLocationMap />

      {/* Verified Key Staff Directory */}
      <section id="key-staff" className="bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">Key School Contacts</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_STAFF.map((member) => (
              <div key={member.name} className="border border-hairline bg-white p-5">
                <p className="text-[11px] font-bold tracking-wider text-emerald-crest uppercase">
                  {member.department}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">{member.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{member.role}</p>
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    {member.email}
                  </a>
                )}
                {member.note && <p className="mt-2 text-xs text-ink-muted">{member.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Vacancies & Governor Recruitment */}
      <section id="vacancies" className="border-t border-hairline bg-parchment py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border border-hairline bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-emerald-crest uppercase">
                Work With Us · Recruitment & Governance
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                Job Vacancies & Governor Opportunities
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We welcome applications from committed teachers, support staff, and community
                governors who share our ethos. Churchmead School is committed to safeguarding and
                promoting the welfare of children; all appointments are subject to enhanced DBS
                checks.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={`mailto:${SCHOOL_INFO.email}?subject=Job%20Vacancies%20Enquiry`}
                className="inline-flex min-h-[46px] items-center bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                Enquire About Vacancies
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Church, Building2, Mail } from "lucide-react";
import { KEY_STAFF, SCHOOL_INFO } from "@/data/school";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Our School, Christian Ethos & Campus Facilities",
  description:
    "Discover Churchmead Church of England School in Datchet, Berkshire: our Christian vision, link with St Mary's Church, specialist campus facilities, and senior leadership.",
  alternates: { canonical: "/our-school" },
  openGraph: {
    title: "Our School, Christian Ethos & Campus Facilities | Churchmead Church of England School, Datchet",
    description:
      "Discover Churchmead Church of England School in Datchet, Berkshire: our Christian vision, link with St Mary's Church, specialist campus facilities, and senior leadership.",
    url: "/our-school",
  },
};

const CAMPUS_FACILITIES = [
  "Five Science laboratories, including a newly refurbished laboratory",
  "Specialist Design Technology, Engineering, Textiles, and Food workshops",
  "Mathematics and Business Centre",
  "Media and Photography suites with Apple Mac computers, multi-screen rooms, and Green Screen studio",
  "Specialist Performing Arts and Music teaching area",
  "Refurbished Assembly Hall with modern media and AV equipment",
  "Fitness and Learning Centre with specialist gym equipment",
  "Full-size Sports Hall and outdoor seasonal sports pitches",
  "Four maintained computer centres, Learning Resource Centre, and Personalised Learning Centre",
  "Bespoke, independently run Dining Room",
];

export default function OurSchoolPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Our School", path: "/our-school" }])} />

      {/* Hero */}
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
                About Churchmead · Datchet, Berkshire
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
                Our School, Vision &amp; Campus
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
                {SCHOOL_INFO.ethos} ({SCHOOL_INFO.scripture}). Churchmead is a welcoming Church of
                England secondary school and Sixth Form serving families across Datchet, Windsor,
                Maidenhead, Wraysbury, and Slough.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/admissions#book-tour"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-white px-5 text-sm font-semibold text-navy hover:bg-stone-warm"
                >
                  <span>Book a School Tour</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${SCHOOL_INFO.admissionsEmail}?subject=School%20Prospectus%20Request`}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/40 px-5 text-sm font-semibold text-white hover:border-white"
                >
                  <BookOpen className="h-4 w-4 text-gold-crest" aria-hidden="true" />
                  <span>Request Prospectus</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20">
                <Image
                  src="/images/headteacher-chris-tomes.jpg"
                  alt="Headteacher Mr Chris Tomes walking with Churchmead School students outdoors on the school grounds"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Christian Ethos & St Mary's Church Link */}
      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-crimson">
                <Church className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">
                  Church of England Foundation
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Religious life and our parish link with St Mary&apos;s Church, Datchet
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                We welcome students of Christian faith, other world faiths, and no faith. Daily
                collective worship, charity service, and annual school services at Datchet St
                Mary&apos;s Church bring students, families, and the wider village together.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {SCHOOL_INFO.values.map((val) => {
                const topBorder =
                  val.accent === "crimson"
                    ? "border-crimson"
                    : val.accent === "emerald"
                    ? "border-emerald-crest"
                    : "border-gold-crest";
                return (
                  <div key={val.name} className={`border border-hairline border-t-2 ${topBorder} bg-white p-5`}>
                    <h3 className="font-serif text-xl font-semibold text-navy">{val.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{val.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities Showcase */}
      <section id="facilities" className="border-b border-hairline bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-emerald-crest">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">Priory Way Campus</p>
              </div>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
                Specialist learning spaces &amp; facilities
              </h2>
            </div>
            <Link
              href="/facilities-hire"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-crimson"
            >
              <span>Community facility hire</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <ul className="divide-y divide-hairline border-y border-hairline bg-white lg:col-span-7">
              {CAMPUS_FACILITIES.map((item) => (
                <li key={item} className="px-5 py-3.5 text-sm font-medium text-navy">
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/hero-campus-1.jpg"
                  alt="Churchmead student wearing safety goggles working in the Design Technology workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/campus-art-studio.jpg"
                  alt="Churchmead students creating artwork in the specialist Art studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Governance */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            Senior Leadership &amp; Governance
          </h2>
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
                    className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
                  >
                    <Mail className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    <span>{member.email}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

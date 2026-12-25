import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Building2, Phone } from "lucide-react";
import { HomeHeroDock } from "@/components/HomeHeroDock";
import { HomeEventsStrip } from "@/components/HomeEventsStrip";
import { HeadteacherLetterToggle } from "@/components/HeadteacherLetterToggle";
import { LATEST_NEWS, SCHOOL_INFO } from "@/data/school";

const CAMPUS_LIFE_PHOTOS = [
  {
    src: "/images/hero-campus-1.jpg",
    alt: "Churchmead student wearing safety goggles working in the Design Technology workshop",
    caption: "Design Technology & Engineering",
  },
  {
    src: "/images/campus-art-studio.jpg",
    alt: "Churchmead students creating artwork in the specialist Art studio",
    caption: "Art & Photography Studios",
  },
  {
    src: "/images/campus-learning-1.jpg",
    alt: "Two Churchmead students standing beside the Mathematics GCSE curriculum map",
    caption: "Mathematics & Core Study",
  },
  {
    src: "/images/campus-learning-2.jpg",
    alt: "Two Year 7 Churchmead students reading novels together in English",
    caption: "Key Stage 3 English & Reading",
  },
  {
    src: "/images/campus-sixth-form.jpg",
    alt: "Churchmead students preparing food during a practical Food and Nutrition lesson",
    caption: "Food & Nutrition Workshops",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHeroDock />

      {/* Full-bleed Deep Oxford Navy Ethos & Values Band */}
      <section className="bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
              Our Ethos & Values
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
              {SCHOOL_INFO.ethos} ({SCHOOL_INFO.scripture})
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-parchment/80 sm:text-base">
              Our school motto, {SCHOOL_INFO.motto}, sits alongside three practical daily values
              drawn from our Church of England foundation.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 md:grid-cols-3">
            {SCHOOL_INFO.values.map((val) => {
              const borderClass =
                val.accent === "crimson"
                  ? "border-crimson"
                  : val.accent === "emerald"
                  ? "border-emerald-crest"
                  : "border-gold-crest";

              return (
                <div key={val.name} className={`border-t-2 ${borderClass} pt-4`}>
                  <h3 className="font-serif text-2xl font-semibold text-white">{val.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-parchment/80">{val.summary}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Headteacher's Welcome & Verified School Profile */}
      <section className="border-b border-hairline bg-parchment py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/headteacher-chris-tomes.jpg"
                  alt="Headteacher Mr Chris Tomes smiling with Churchmead School students outdoors on the school grounds"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 border-l-2 border-navy pl-4 text-sm">
                <p className="font-semibold text-navy">Mr C Tomes</p>
                <p className="text-ink-muted">Headteacher, Churchmead Church of England School</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
                From the Headteacher
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Nothing matters more than the welfare, happiness, and progress of your child.
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Choosing a secondary school is one of the most important decisions a family makes.
                  We welcome students of all abilities and celebrate the diversity of cultures,
                  backgrounds, and talents across Datchet, Windsor, Maidenhead, and Slough.
                </p>
                <p>
                  We believe every student has something worthwhile to contribute. Our website gives
                  a clear starting point, and we encourage families to visit on a normal working
                  morning to meet our staff and students in person.
                </p>
              </div>

              <HeadteacherLetterToggle />

              {/* Verified Facts + Transparent Editable Placeholders */}
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-hairline pt-6 sm:grid-cols-4">
                <div>
                  <dt className="text-xs font-semibold text-ink-muted uppercase">Year 7 Intake</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-navy">120</dd>
                  <dd className="text-xs text-ink-muted">Places per cohort</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-ink-muted uppercase">School Week</dt>
                  <dd className="mt-1 font-serif text-2xl font-semibold text-navy">32.5 hrs</dd>
                  <dd className="text-xs text-ink-muted">8:30am to 3:00pm</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-ink-muted uppercase">Ofsted & SIAMS</dt>
                  <dd className="mt-1 font-serif text-lg font-semibold text-navy">
                    [Editable]
                  </dd>
                  <dd className="text-xs text-ink-muted">Link latest inspection</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-ink-muted uppercase">Exam Outcomes</dt>
                  <dd className="mt-1 font-serif text-lg font-semibold text-navy">
                    [Editable]
                  </dd>
                  <dd className="text-xs text-ink-muted">Pending school figures</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Life at Churchmead Editorial Photo Strip */}
      <section className="border-b border-hairline bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-emerald-crest uppercase">
                Student Gallery · Datchet Campus
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
                Life across our classrooms and workshops
              </h2>
            </div>
            <Link
              href="/curriculum"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
            >
              <span>Explore curriculum & Sixth Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAMPUS_LIFE_PHOTOS.map((photo) => (
              <figure key={photo.src} className="border border-hairline bg-parchment p-1.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-warm">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-1.5 pt-2 pb-1 text-xs font-medium text-navy">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Term 3 Diary Strip */}
      <HomeEventsStrip />

      {/* Latest News (Zero blank white void) */}
      <section className="border-b border-hairline bg-parchment py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
                School Notices
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
                Latest news from Churchmead
              </h2>
            </div>
            <Link
              href="/term-dates"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
            >
              <span>View school calendar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {LATEST_NEWS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col border-t-2 border-navy/25 pt-5"
              >
                <p className="text-xs font-semibold tracking-wide text-crimson uppercase">
                  {item.date}
                </p>
                <h3 className="mt-2 font-serif text-xl leading-snug font-semibold text-navy">
                  <Link href={item.href} className="hover:text-crimson">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {item.summary}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-crimson"
                >
                  <span>Read details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Civic Services Split: Safeguarding + Community Facility Hire */}
      <section className="bg-stone-warm py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Safeguarding */}
            <div className="border-t-2 border-crimson bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-crimson">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">Safeguarding First</p>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Keeping every student safe
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every student has the right to feel safe and protected. If you have a concern,
                contact R Jenkins (Assistant Headteacher &amp; DSL) via reception on{" "}
                <a href={SCHOOL_INFO.phoneHref} className="font-semibold text-navy underline">
                  {SCHOOL_INFO.phoneDisplay}
                </a>{" "}
                or{" "}
                <a href={SCHOOL_INFO.emailHref} className="font-semibold text-navy underline">
                  {SCHOOL_INFO.email}
                </a>
                .
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/safeguarding"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-crimson px-5 text-sm font-semibold text-white hover:opacity-95"
                >
                  <span>Safeguarding Hub</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Facility Hire */}
            <div className="border-t-2 border-emerald-crest bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-emerald-crest">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-bold tracking-wider uppercase">Community Lettings</p>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Hire Churchmead facilities
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Our Sports Hall, Outdoor Pitches, refurbished Assembly Hall, and classrooms are
                available to local clubs and community groups during evenings and Saturdays.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/facilities-hire"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
                >
                  <span>Check Guide Rates</span>
                  <ArrowRight className="h-4 w-4 text-gold-crest" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

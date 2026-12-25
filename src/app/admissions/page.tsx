import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Mail, Phone, Shirt, Check } from "lucide-react";
import { SCHOOL_INFO, UNIFORM_SUMMARY } from "@/data/school";
import { TourBookingWidget } from "@/components/TourBookingWidget";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { GOOGLE_MAPS_DIRECTIONS_URL } from "@/components/SchoolLocationMap";

export const metadata: Metadata = {
  title: "Year 7 & Sixth Form Admissions, Tours & Uniform",
  description:
    "Apply for 120 Year 7 places at Churchmead School via RBWM or Slough (closing date 31 October), book an Open Evening or tour, and view uniform guidance.",
  alternates: { canonical: "/admissions" },
  openGraph: {
    title: "Year 7 & Sixth Form Admissions, Tours & Uniform | Churchmead Church of England School, Datchet",
    description:
      "Apply for 120 Year 7 places at Churchmead School via RBWM or Slough (closing date 31 October), book an Open Evening or tour, and view uniform guidance.",
    url: "/admissions",
  },
};

const OPEN_EVENING_EVENTS_JSONLD = [
  {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Churchmead School Year 7 Prospective Family Tour",
    startDate: "2027-01-14T09:15:00+00:00",
    endDate: "2027-01-14T10:30:00+00:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Churchmead Church of England School",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Priory Way",
        addressLocality: "Datchet",
        addressRegion: "Berkshire",
        postalCode: "SL3 9JQ",
        addressCountry: "GB",
      },
    },
    organizer: {
      "@type": "School",
      name: "Churchmead Church of England School",
      url: "https://churchmead.org",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Churchmead Sixth Form Showcase & Tour",
    startDate: "2027-01-21T16:30:00+00:00",
    endDate: "2027-01-21T18:00:00+00:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Churchmead Church of England School",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Priory Way",
        addressLocality: "Datchet",
        addressRegion: "Berkshire",
        postalCode: "SL3 9JQ",
        addressCountry: "GB",
      },
    },
    organizer: {
      "@type": "School",
      name: "Churchmead Church of England School",
      url: "https://churchmead.org",
    },
  },
];

export default function AdmissionsPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Admissions", path: "/admissions" }])} />
      <JsonLd data={OPEN_EVENING_EVENTS_JSONLD} />
      {/* Page Header */}
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
                Year 7 & Sixth Form Admissions
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
                Joining Churchmead School
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
                We offer 120 Year 7 places each September alongside our Sixth Form. Applications for
                Year 7 close on 31 October through your home Local Authority (RBWM or Slough).
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#book-tour"
                  className="inline-flex min-h-[46px] items-center bg-white px-5 text-sm font-semibold text-navy hover:bg-stone-warm"
                >
                  Book a School Tour
                </a>
                <a
                  href="#uniform"
                  className="inline-flex min-h-[46px] items-center border border-white/40 px-5 text-sm font-semibold text-white hover:border-white"
                >
                  Uniform & PE Kit
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20">
                <Image
                  src="/images/campus-learning-1.jpg"
                  alt="Two Churchmead School students in navy blazers and striped ties standing in front of the Mathematics curriculum map"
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

      {/* Interactive Tour Booking Flow */}
      <section id="book-tour" className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
                Visit in Person
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Book an Open Evening or working morning tour
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Choose Year 7 or Sixth Form, select a preferred date, and download a calendar
                invitation straight to your phone.
              </p>

              <div className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm">
                <p className="font-semibold text-navy">Admissions Office Contacts</p>
                <a
                  href={SCHOOL_INFO.admissionsEmailHref}
                  className="flex min-h-[44px] items-center gap-2 text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
                >
                  <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>{SCHOOL_INFO.admissionsEmail}</span>
                </a>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="flex min-h-[44px] items-center gap-2 text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
                >
                  <Phone className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
                  <span>{SCHOOL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-2 text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
                >
                  <ExternalLink className="h-4 w-4 text-gold-crest" aria-hidden="true" />
                  <span>Get Directions (Priory Way, Datchet, SL3 9JQ)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TourBookingWidget />
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="border-b border-hairline bg-stone-warm/65 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-navy">
            How Local Authority applications work
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-hairline bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-crimson uppercase">
                RBWM Residents
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                Windsor & Maidenhead
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Apply online through the Royal Borough of Windsor and Maidenhead School Admissions
                portal before 31 October.
              </p>
              <a
                href={SCHOOL_INFO.portals.rbwmAdmissions}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
              >
                <span>RBWM Admissions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border border-hairline bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-emerald-crest uppercase">
                Slough Residents
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                Slough Borough Council
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Slough Year 7 applications open on 1 September each year and close on 31 October.
              </p>
              <a
                href={SCHOOL_INFO.portals.sloughAdmissions}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
              >
                <span>Slough Admissions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="border border-hairline bg-white p-6">
              <p className="text-xs font-bold tracking-wider text-gold-crest uppercase">
                In-Year & Appeals
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                Years 7 to 11 Transfers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                In-year transfers, waiting lists, and independent appeal forms are managed directly
                by the school admissions team.
              </p>
              <a
                href={SCHOOL_INFO.admissionsEmailHref}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4"
              >
                <span>Email admissions@churchmead.org</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Uniform & Pre-Loved Section */}
      <section id="uniform" className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-crimson">
            <Shirt className="h-5 w-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-wider uppercase">Uniform & Equipment</p>
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
            School uniform, PE kit, and free pre-loved uniform
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="border border-hairline bg-white p-6 lg:col-span-6">
              <h3 className="font-serif text-xl font-semibold text-navy">Daily School Uniform</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {UNIFORM_SUMMARY.coreItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-crest" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
                Hoodies, zip tops, trainers (including black trainers), nail varnish, and visible
                jewellery are not permitted during the school day.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="border border-hairline bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">PE Kit</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {UNIFORM_SUMMARY.peItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-crest" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-l-4 border-emerald-crest bg-stone-warm p-6">
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Approved Suppliers & Free Pre-Loved Uniform
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-ink">
                  {UNIFORM_SUMMARY.suppliers.map((sup) => (
                    <li key={sup}>• {sup}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {UNIFORM_SUMMARY.preLovedNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

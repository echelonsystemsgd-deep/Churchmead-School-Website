import type { Metadata } from "next";
import { MapPin, ExternalLink } from "lucide-react";
import { FacilityHireClient } from "@/components/FacilityHireClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { GOOGLE_MAPS_DIRECTIONS_URL } from "@/components/SchoolLocationMap";

export const metadata: Metadata = {
  title: "Community Sports Hall, Pitches & Main Hall Hire",
  description:
    "Hire Churchmead School's Sports Hall, Outdoor Pitches, Main Hall, or classrooms in Datchet, SL3 9JQ. View guide hourly rates and enquire online.",
  alternates: { canonical: "/facilities-hire" },
  openGraph: {
    title: "Community Sports Hall, Pitches & Main Hall Hire | Churchmead Church of England School, Datchet",
    description:
      "Hire Churchmead School's Sports Hall, Outdoor Pitches, Main Hall, or classrooms in Datchet, SL3 9JQ. View guide hourly rates and enquire online.",
    url: "/facilities-hire",
  },
};

export default function FacilitiesHirePage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Facilities Hire", path: "/facilities-hire" }])} />
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
                Community Lettings · Datchet, SL3 9JQ
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
                Hire Churchmead School Facilities
              </h1>
              <p className="mt-3 max-w-2xl text-base text-parchment/85">
                Available to local sports clubs, community groups, and adult education providers
                during weekday evenings and Saturdays. All lettings income supports student
                resources.
              </p>
            </div>
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 border border-white/35 px-4 text-sm font-semibold text-white hover:border-white"
            >
              <MapPin className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              <span>Directions to SL3 9JQ</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FacilityHireClient />
        </div>
      </section>
    </div>
  );
}

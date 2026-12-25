import type { Metadata } from "next";
import { FacilityHireClient } from "@/components/FacilityHireClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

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
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Community Lettings · Datchet, SL3 9JQ
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Hire Churchmead School Facilities
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Available to local sports clubs, community groups, and adult education providers during
            weekday evenings and Saturdays. All lettings income supports student resources.
          </p>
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

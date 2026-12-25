import React from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

export const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Churchmead+Church+of+England+School,+Priory+Way,+Datchet,+Berkshire,+SL3+9JQ";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Churchmead%20Church%20of%20England%20School%2C%20Priory%20Way%2C%20Datchet%2C%20SL3%209JQ&t=&z=15&ie=UTF8&iwloc=&output=embed";

export function SchoolLocationMap() {
  return (
    <section
      id="location-map"
      aria-labelledby="location-map-heading"
      className="border-b border-hairline bg-parchment py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
              Find Churchmead School
            </p>
            <h2
              id="location-map-heading"
              className="mt-1.5 font-serif text-3xl font-semibold text-navy"
            >
              Priory Way, Datchet, Berkshire, SL3 9JQ
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Minutes from Datchet Railway Station, M4 Junction 5, Windsor, and Slough. On-site
              visitor parking is available at main reception.
            </p>
          </div>
          <a
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
          >
            <MapPin className="h-4 w-4 text-gold-crest" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 border border-hairline bg-white p-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm sm:aspect-[21/9]">
            <iframe
              title={`Interactive map showing ${SCHOOL_INFO.name}, ${SCHOOL_INFO.address.full}`}
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

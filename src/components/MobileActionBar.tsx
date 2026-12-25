"use client";

import React from "react";
import { Phone, CalendarCheck, ClipboardList } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { useSiteUI } from "@/components/SiteProvider";

export function MobileActionBar() {
  const { openAbsenceModal, openTourModal } = useSiteUI();

  return (
    <div
      role="region"
      aria-label="Quick school actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white/95 shadow-[0_-4px_16px_rgba(15,28,46,0.08)] backdrop-blur-sm md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-hairline">
        <a
          href={SCHOOL_INFO.phoneHref}
          id="mobile-bar-call"
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-navy active:bg-stone-warm"
        >
          <Phone className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
          <span>Call School</span>
        </a>
        <button
          type="button"
          id="mobile-bar-absence"
          onClick={openAbsenceModal}
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-navy active:bg-stone-warm"
        >
          <ClipboardList className="h-4 w-4 text-crimson" aria-hidden="true" />
          <span>Report Absence</span>
        </button>
        <button
          type="button"
          id="mobile-bar-tour"
          onClick={openTourModal}
          className="flex min-h-[56px] flex-col items-center justify-center gap-1 bg-navy px-2 py-2 text-xs font-semibold text-white active:bg-navy-soft"
        >
          <CalendarCheck className="h-4 w-4 text-gold-crest" aria-hidden="true" />
          <span>Book a Tour</span>
        </button>
      </div>
    </div>
  );
}

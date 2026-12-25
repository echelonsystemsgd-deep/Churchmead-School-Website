"use client";

import React from "react";
import { X } from "lucide-react";
import { AbsenceReporterForm } from "@/components/AbsenceReporterForm";
import { TourBookingWidget } from "@/components/TourBookingWidget";

interface QuickActionModalsProps {
  absenceOpen: boolean;
  onCloseAbsence: () => void;
  tourOpen: boolean;
  onCloseTour: () => void;
}

export function QuickActionModals({
  absenceOpen,
  onCloseAbsence,
  tourOpen,
  onCloseTour,
}: QuickActionModalsProps) {
  return (
    <>
      {absenceOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-navy/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="absence-modal-title"
          onClick={onCloseAbsence}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain border border-hairline bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-navy px-5 py-4 text-white">
              <h2 id="absence-modal-title" className="font-serif text-xl font-semibold">
                Report Morning Absence
              </h2>
              <button
                type="button"
                onClick={onCloseAbsence}
                aria-label="Close absence reporter"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-parchment hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <AbsenceReporterForm compact />
            </div>
          </div>
        </div>
      )}

      {tourOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden overscroll-contain bg-navy/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-modal-title"
          onClick={onCloseTour}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto overscroll-contain border border-hairline bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline bg-navy px-5 py-4 text-white">
              <h2 id="tour-modal-title" className="font-serif text-xl font-semibold">
                Book a School Tour
              </h2>
              <button
                type="button"
                onClick={onCloseTour}
                aria-label="Close tour booking"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-parchment hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <TourBookingWidget compact />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

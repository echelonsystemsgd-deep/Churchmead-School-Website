"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function HeadteacherLetterToggle() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-4">
      {expanded && (
        <div className="mb-4 space-y-3 border-l-2 border-hairline pl-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          <p>
            We take pride in developing academic achievement, resilience, confidence, and mutual
            respect for others at all times. Our aim is to provide the best possible education for
            every student within a supportive Christian environment that prepares young people for
            adult life.
          </p>
          <p>
            Believe to Achieve, our school motto, alongside Courage, Commitment, and Compassion,
            underpins all that we do. As a new member of the Churchmead family, staff and students
            are warm, open, and ready to support you from day one.
          </p>
          <p className="font-medium text-navy">
            Yours faithfully, Mr Chris Tomes, Headteacher
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:decoration-navy"
      >
        <span>{expanded ? "Hide full welcome letter" : "Read full welcome letter"}</span>
        {expanded ? (
          <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 text-crimson" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

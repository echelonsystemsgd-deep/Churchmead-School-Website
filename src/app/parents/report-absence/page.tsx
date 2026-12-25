import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AbsenceReporterForm } from "@/components/AbsenceReporterForm";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Report Morning Absence",
  description:
    "Report a student absence at Churchmead Church of England School before 8:30am online or by calling 01753 211330.",
  alternates: { canonical: "/parents/report-absence" },
  openGraph: {
    title: "Report Morning Absence | Churchmead Church of England School, Datchet",
    description:
      "Report a student absence at Churchmead Church of England School before 8:30am online or by calling 01753 211330.",
    url: "/parents/report-absence",
  },
};

export default function ReportAbsencePage() {
  return (
    <div className="bg-parchment py-10 md:py-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Parents", path: "/parents" },
          { name: "Report Absence", path: "/parents/report-absence" },
        ])}
      />
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-crimson"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to homepage</span>
        </Link>

        <p className="mt-4 text-xs font-semibold tracking-widest text-crimson uppercase">
          Parent Services · Attendance
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
          Report a Morning Absence
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          Please inform the school before 8:30am on each day your child is unable to attend. Use the
          short form below or call reception directly.
        </p>

        <div className="mt-6">
          <AbsenceReporterForm />
        </div>
      </div>
    </div>
  );
}

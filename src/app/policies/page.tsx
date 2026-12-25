import type { Metadata } from "next";
import { PoliciesDirectoryClient } from "@/components/PoliciesDirectoryClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Statutory DfE, Ofsted, SIAMS, SEND & Pupil Premium Policies",
  description:
    "Searchable directory of Churchmead Church of England School statutory DfE, Ofsted, SIAMS, SEND, Pupil Premium, Safeguarding, and Attendance documents.",
  alternates: { canonical: "/policies" },
  openGraph: {
    title: "Statutory Policies & Key Documents | Churchmead Church of England School, Datchet",
    description:
      "Searchable directory of Churchmead Church of England School statutory DfE, Ofsted, SIAMS, SEND, Pupil Premium, Safeguarding, and Attendance documents.",
    url: "/policies",
  },
};

export default function PoliciesPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Policies", path: "/policies" }])} />
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Governance & DfE Compliance
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            Statutory Policies & Key Documents
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Filter by category or search by keyword to locate Churchmead School policies without
            hunting through unindexed PDF lists.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PoliciesDirectoryClient />
        </div>
      </section>
    </div>
  );
}

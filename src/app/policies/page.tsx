import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { PoliciesDirectoryClient } from "@/components/PoliciesDirectoryClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { STATUTORY_COMPLIANCE_ITEMS } from "@/data/school";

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

      {/* Statutory Inspections, Funding & Governance */}
      <section id="statutory-compliance" className="border-b border-hairline bg-stone-warm/65 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
            DfE, Ofsted & SIAMS Statutory Information
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
            Inspections, Pupil Premium, Finance & Governance
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STATUTORY_COMPLIANCE_ITEMS.map((item) => (
              <div key={item.id} className="flex flex-col justify-between border border-hairline bg-white p-5">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-emerald-crest uppercase">
                    {item.label}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                </div>
                <div className="mt-4">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-crimson"
                    >
                      <span>{item.actionLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-crimson"
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline underline-offset-4 hover:text-crimson"
                    >
                      <span>{item.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-3xl font-semibold text-navy">
            Searchable Policy Directory
          </h2>
          <PoliciesDirectoryClient />
        </div>
      </section>
    </div>
  );
}

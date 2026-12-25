import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CurriculumExplorerClient } from "@/components/CurriculumExplorerClient";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { CURRICULUM_ENRICHMENT, SCHOOL_INFO } from "@/data/school";

export const metadata: Metadata = {
  title: "KS3, GCSE & A-Level Curriculum Explorer",
  description:
    "Explore Key Stage 3, GCSE, and Sixth Form A-Level and BTEC Level 3 subjects at Churchmead Church of England School in Datchet, Berkshire.",
  alternates: { canonical: "/curriculum" },
  openGraph: {
    title: "KS3, GCSE & A-Level Curriculum Explorer | Churchmead Church of England School, Datchet",
    description:
      "Explore Key Stage 3, GCSE, and Sixth Form A-Level and BTEC Level 3 subjects at Churchmead Church of England School in Datchet, Berkshire.",
    url: "/curriculum",
  },
};

export default function CurriculumPage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Curriculum", path: "/curriculum" }])} />
      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
                Key Stage 3 · GCSE · Sixth Form
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
                Curriculum & Sixth Form
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-parchment/85">
                Every student follows a broad, sequenced curriculum from Year 7 through GCSEs, with
                specialist A-Level and BTEC Level 3 pathways in our Sixth Form.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative aspect-[4/3] overflow-hidden border border-white/20">
                  <Image
                    src="/images/hero-campus-1.jpg"
                    alt="Churchmead student wearing safety goggles working in the Design Technology workshop"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden border border-white/20">
                  <Image
                    src="/images/campus-art-studio.jpg"
                    alt="Churchmead students creating artwork in the specialist Art studio"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CurriculumExplorerClient />
        </div>
      </section>

      {/* SEND & Personalised Support Band */}
      <section className="bg-stone-warm/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-emerald-crest uppercase">
                Inclusion & SEND Support
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Targeted learning support for every student
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Led by our SENDCo, Miss A Loach, targeted provision includes the Lexia reading
                programme, additional literacy and numeracy, EAL support, speech and language
                interventions, ELSA sessions, and wellbeing mentoring.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex min-h-[46px] items-center gap-2 bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                <span>Contact SENDCo via School Office</span>
                <ArrowRight className="h-4 w-4 text-gold-crest" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-white">
                <Image
                  src="/images/campus-learning-2.jpg"
                  alt="Two Churchmead Year 7 students reading together during an English lesson"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers, SMSC, Extra-Curricular & Remote Education */}
      <section id="enrichment" className="border-t border-hairline bg-parchment py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-crimson uppercase">
            Beyond the Classroom
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
            Careers, SMSC, Extra-Curricular & Remote Learning
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {CURRICULUM_ENRICHMENT.map((item) => (
              <div key={item.title} className="border border-hairline bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <a
              href={SCHOOL_INFO.portals.office365}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 border border-navy bg-white px-5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
            >
              <span>Student Remote Learning (Office 365)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

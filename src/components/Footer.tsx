import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

export function Footer() {
  return (
    <footer className="border-t border-navy-soft bg-navy pb-28 text-parchment md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* School Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/churchmead-crest.png"
                alt="Churchmead Church of England School crest"
                width={44}
                height={44}
                className="h-11 w-11 rounded bg-white p-1 object-contain"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-xs tracking-wide text-parchment/75 uppercase">
                  {SCHOOL_INFO.ethos} ({SCHOOL_INFO.scripture}) · {SCHOOL_INFO.motto}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm text-parchment/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-crest" aria-hidden="true" />
                <span>{SCHOOL_INFO.address.full}</span>
              </p>
              <p>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-white underline-offset-4 hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-crest" aria-hidden="true" />
                  <span>{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-parchment/90 underline-offset-4 hover:text-white hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-crest" aria-hidden="true" />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
              </p>
            </div>
          </div>

          {/* Families & Prospective */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-gold-crest uppercase">
              School & Families
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              {[
                { label: "Our School & Facilities", href: "/our-school" },
                { label: "Admissions & Uniform", href: "/admissions" },
                { label: "Sixth Form", href: "/sixth-form" },
                { label: "Pastoral, Wellbeing & Dining", href: "/pastoral" },
                { label: "Parents & Carers Hub", href: "/parents" },
                { label: "Term Dates 2026/27", href: "/term-dates" },
                { label: "School News", href: "/news" },
                { label: "Curriculum Explorer", href: "/curriculum" },
                { label: "Facilities Hire", href: "/facilities-hire" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-parchment/85 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Statutory & Portals */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-gold-crest uppercase">
              Statutory & Portals
            </h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <Link
                  href="/safeguarding"
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-white hover:underline"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>Safeguarding · R Jenkins (Assistant Headteacher &amp; DSL)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/policies"
                  className="inline-flex min-h-[44px] items-center text-parchment/85 hover:text-white"
                >
                  Statutory Policies & Key Documents
                </Link>
              </li>
              <li>
                <Link
                  href="/vacancies"
                  className="inline-flex min-h-[44px] items-center text-parchment/85 hover:text-white"
                >
                  Job Vacancies &amp; Recruitment
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center text-parchment/85 hover:text-white"
                >
                  Contact School &amp; Key Staff
                </Link>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.portals.arbor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-parchment/85 hover:text-white"
                >
                  <span>Arbor Parent & Student Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.portals.office365}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-parchment/85 hover:text-white"
                >
                  <span>Office 365 SSO</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-parchment/70 sm:flex-row sm:items-center">
          <p>
            © 2026/2027 {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <p>
            Built for UK PSBAR 2018 & WCAG 2.2 AA accessibility.
          </p>
        </div>
      </div>
    </footer>
  );
}

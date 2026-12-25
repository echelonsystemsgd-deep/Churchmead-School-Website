import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LATEST_NEWS } from "@/data/school";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "School News & Announcements",
  description:
    "Latest notices, term arrangements, charity events, and family announcements from Churchmead Church of England School in Datchet, Berkshire.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "School News & Announcements | Churchmead Church of England School, Datchet",
    description:
      "Latest notices, term arrangements, charity events, and family announcements from Churchmead Church of England School in Datchet, Berkshire.",
    url: "/news",
  },
};

export default function NewsArchivePage() {
  return (
    <div className="bg-parchment">
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "News", path: "/news" }])} />

      <section className="border-b border-hairline bg-navy py-12 text-parchment md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-gold-crest uppercase">
            Churchmead Notices &amp; Updates
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-white sm:text-5xl">
            School News &amp; Announcements
          </h1>
          <p className="mt-3 max-w-2xl text-base text-parchment/85">
            Official school notices, end-of-term updates, community fundraising, and family support
            information.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-hairline border-y border-hairline bg-white">
            {LATEST_NEWS.map((article) => (
              <article key={article.id} className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase">
                  <span className="text-crimson">{article.category}</span>
                  <span className="text-ink-muted">· {article.date}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  <Link href={article.href} className="hover:text-crimson">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">{article.summary}</p>
                <Link
                  href={article.href}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy underline decoration-hairline underline-offset-4 hover:text-crimson hover:decoration-crimson"
                >
                  <span>Read full notice</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

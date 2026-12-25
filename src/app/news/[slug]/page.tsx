import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone, Mail } from "lucide-react";
import { LATEST_NEWS, SCHOOL_INFO } from "@/data/school";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site-url";

export function generateStaticParams() {
  return LATEST_NEWS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = LATEST_NEWS.find((item) => item.slug === slug);
  if (!article) return { title: "Notice Not Found" };

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      title: `${article.title} | Churchmead Church of England School, Datchet`,
      description: article.summary,
      url: `/news/${article.slug}`,
      type: "article",
      publishedTime: article.isoDate,
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = LATEST_NEWS.find((item) => item.slug === slug);
  if (!article) notFound();

  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.isoDate,
    description: article.summary,
    url: `${siteUrl}/news/${article.slug}`,
    publisher: {
      "@type": "School",
      name: SCHOOL_INFO.name,
      url: siteUrl,
    },
  };

  return (
    <div className="bg-parchment py-10 md:py-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "News", path: "/news" },
          { name: article.title, path: `/news/${article.slug}` },
        ])}
      />
      <JsonLd data={articleJsonLd} />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/news"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-crimson"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all school news</span>
        </Link>

        <header className="mt-4 border-b border-hairline pb-6">
          <p className="text-xs font-bold tracking-widest text-crimson uppercase">
            {article.category} · {article.date}
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold text-navy sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">{article.summary}</p>
        </header>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
          {article.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <footer className="mt-10 border-t border-hairline pt-6">
          <p className="text-sm font-semibold text-navy">Questions about this notice?</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-navy underline underline-offset-4"
            >
              <Phone className="h-4 w-4 text-emerald-crest" aria-hidden="true" />
              <span>{SCHOOL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SCHOOL_INFO.emailHref}
              className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-navy underline underline-offset-4"
            >
              <Mail className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span>{SCHOOL_INFO.email}</span>
            </a>
          </div>
        </footer>
      </article>
    </div>
  );
}

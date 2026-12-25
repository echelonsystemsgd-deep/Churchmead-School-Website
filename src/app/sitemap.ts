import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { LATEST_NEWS } from "@/data/school";

const SITE_URL = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/our-school", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/admissions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/sixth-form", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/curriculum", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/pastoral", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/term-dates", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/news", priority: 0.85, changeFrequency: "weekly" as const },
    ...LATEST_NEWS.map((article) => ({
      path: `/news/${article.slug}`,
      priority: 0.75,
      changeFrequency: "monthly" as const,
    })),
    { path: "/parents", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/parents/report-absence", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/safeguarding", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/policies", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/facilities-hire", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/vacancies", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

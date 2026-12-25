import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://churchmead.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/admissions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/sixth-form", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/curriculum", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/term-dates", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/parents", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/parents/report-absence", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/safeguarding", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/policies", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/facilities-hire", priority: 0.8, changeFrequency: "monthly" as const },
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

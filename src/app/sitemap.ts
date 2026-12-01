import type { MetadataRoute } from "next";
import { CASE_FILES } from "@/data/agencyData";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/divisions", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/forensics", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/radar", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/operatives", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/signal", priority: 0.9, changeFrequency: "monthly" as const },
  ].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const caseRoutes = CASE_FILES.map((c) => ({
    url: `${SITE_URL}/cases/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...caseRoutes];
}

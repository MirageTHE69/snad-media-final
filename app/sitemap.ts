import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/cases";
import { DETAIL_SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: SITE_URL + path, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9, "weekly"),
    ...DETAIL_SERVICES.map((s) => page(`/services/${s.path}`, 0.85)),
    page("/work", 0.8, "weekly"),
    ...CASE_STUDIES.map((c) => page(`/work/${c.slug}`, 0.6)),
    page("/about-us", 0.7),
    page("/contact", 0.8),
    page("/careers", 0.5),
  ];
}

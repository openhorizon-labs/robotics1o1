import type { MetadataRoute } from "next";
import { allLessons } from "@/lib/course";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...allLessons.map(({ lesson }, i) => ({
      url: `${site.url}/lessons/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      // Earlier lessons are the entry points most people need first.
      priority: Number((0.9 - (i / allLessons.length) * 0.4).toFixed(2)),
    })),
  ];
}

import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { ENGINEERING_NOTES } from "@/data/notes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, priority: 1.0 },
    { url: `${base}/en/`, lastModified: now, priority: 1.0 },
    { url: `${base}/projects/`, lastModified: now, priority: 0.9 },
    { url: `${base}/en/projects/`, lastModified: now, priority: 0.9 },
    { url: `${base}/about/`, lastModified: now, priority: 0.8 },
    { url: `${base}/en/about/`, lastModified: now, priority: 0.8 },
    { url: `${base}/blog/`, lastModified: now, priority: 0.8 },
    { url: `${base}/en/blog/`, lastModified: now, priority: 0.8 },
    { url: `${base}/contact/`, lastModified: now, priority: 0.8 },
    { url: `${base}/en/contact/`, lastModified: now, priority: 0.8 },
    { url: `${base}/cv/`, lastModified: now, priority: 0.8 },
    { url: `${base}/en/cv/`, lastModified: now, priority: 0.8 },
  ];

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.flatMap((project) => [
    {
      url: `${base}/projects/${project.slug}/`,
      lastModified: now,
      priority: 0.75,
    },
    {
      url: `${base}/en/projects/${project.slug}/`,
      lastModified: now,
      priority: 0.75,
    },
  ]);

  const noteEntries: MetadataRoute.Sitemap = ENGINEERING_NOTES.flatMap((note) => {
    const modified = new Date(note.isoDate);
    return [
      {
        url: `${base}/blog/${note.slug}/`,
        lastModified: modified,
        priority: 0.7,
      },
      {
        url: `${base}/en/blog/${note.slug}/`,
        lastModified: modified,
        priority: 0.7,
      },
    ];
  });

  return [...staticEntries, ...projectEntries, ...noteEntries];
}

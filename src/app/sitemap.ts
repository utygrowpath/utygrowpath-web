import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { infoPosts } from "@/data/info";
import { inspirationPosts } from "@/data/sudut-inspirasi";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/tentang-kami`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/info`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/sudut-inspirasi`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/dokumentasi`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/pendaftaran/mahasiswa`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/pendaftaran/umum`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/eksplor-venue`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/kontak`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/our-team`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const infoRoutes: MetadataRoute.Sitemap = infoPosts.map((post) => ({
    url: `${baseUrl}/info/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const inspirationRoutes: MetadataRoute.Sitemap = inspirationPosts.map((post) => ({
    url: `${baseUrl}/sudut-inspirasi/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...infoRoutes, ...inspirationRoutes];
}

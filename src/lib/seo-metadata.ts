import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

const baseUrl = siteConfig.url.replace(/\/$/, "");
const defaultImage = `${baseUrl}/images/2026/season4/logo/gowpaths4.png`;

export function createPageSeoMetadata({
  path,
  title,
  description,
  image = defaultImage,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const imageUrl = image.startsWith("http") ? image : `${baseUrl}${image}`;

  return {
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "id_ID",
      siteName: "UTY Growpath Expo",
      title,
      description,
      url: `${baseUrl}${path}`,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

/**
 * Every URL is built from SITE_URL, so the sitemap always names the canonical
 * www origin rather than whichever hostname served the request.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${SITE_URL}/account-deletion`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

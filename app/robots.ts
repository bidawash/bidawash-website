import type { MetadataRoute } from "next";
import { IS_PREVIEW_DEPLOY, SITE_URL } from "./lib/site";

/**
 * The site had no robots.txt at all, which left crawlers without a pointer to
 * the sitemap. Preview deploys stay closed off, matching the noindex that
 * layout.tsx already sets for them.
 */
export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW_DEPLOY) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

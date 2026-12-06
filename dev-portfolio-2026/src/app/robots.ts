import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** /robots.txt: everything public except the CMS editor. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/backend"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

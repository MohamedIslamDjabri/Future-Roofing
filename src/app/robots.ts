import type { MetadataRoute } from "next";
import { siteMetadata } from "@/Constants/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteMetadata.baseUrl}/sitemap.xml`,
  };
}

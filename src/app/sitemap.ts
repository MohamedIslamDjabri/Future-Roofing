import type { MetadataRoute } from "next";
import { services, siteMetadata } from "@/Constants/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteMetadata.baseUrl;
  const staticRoutes = [
    "",
    "/services",
    "/gallery",
    "/service-areas",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const serviceRoutes = services.map((service) => `/services/${service.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.7,
  }));
}

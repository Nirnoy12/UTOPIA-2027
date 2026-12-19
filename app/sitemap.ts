import type { MetadataRoute } from "next";
import { EVENTS_DATA } from "@/data/events";
import { ENV } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/sponsors",
    "/events",
    "/schedule",
    "/gallery",
    "/team",
    "/contact",
    "/production-quotation",
  ].map((route) => ({
    url: `${ENV.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority:
      route === "" || route === "/sponsors"
        ? 1
        : route === "/events"
          ? 0.9
          : 0.8,
  }));

  const eventRoutes = EVENTS_DATA.map((ev) => ({
    url: `${ENV.siteUrl}/events/${ev.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...eventRoutes];
}

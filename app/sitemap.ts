import type { MetadataRoute } from "next";
import { EVENTS_DATA } from "@/data/events";
import { ENV } from "@/lib/env";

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
  ].map((route) => ({
    url: `${ENV.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" || route === "/sponsors" ? 1 : 0.8,
  }));

  const eventRoutes = EVENTS_DATA.map((ev) => ({
    url: `${ENV.siteUrl}/events/${ev.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...eventRoutes];
}

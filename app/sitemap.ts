import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const routes = ["", "/about", "/accommodation", "/facilities", "/gallery", "/experiences", "/location", "/reservations", "/contact", "/policies"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/reservations" ? 0.9 : 0.7,
  }));
}

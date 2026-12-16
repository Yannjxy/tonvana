import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/services",
    "/book",
  ];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
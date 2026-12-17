import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://creohold.com";
  const routes = [
    "",
    "/business",
    "/security",
    "/about",
    "/help",
    "/legal/privacy",
    "/legal/terms",
  ];

  return routes.map(r => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}

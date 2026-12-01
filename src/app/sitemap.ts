import type { MetadataRoute } from "next";
import { SITE_URL, tracks } from "@/content/academy";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/formacoes", "/aprender", "/templates", "/contactos"];
  const trackRoutes = tracks.map((t) => `/formacoes/${t.slug}`);
  const routes = [...staticRoutes, ...trackRoutes];
  const lastModified = new Date();

  return routes.map((path) => ({
    url: `${SITE_URL}${path}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.startsWith("/formacoes") ? 0.8 : 0.7,
  }));
}

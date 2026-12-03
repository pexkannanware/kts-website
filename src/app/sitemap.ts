import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { programmes, programmeHref } from "@/data/programmes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/courses", "/who-we-serve", "/our-approach", "/about", "/corporate-training", "/contact", "/privacy"];
  const paths = [...staticPaths, ...programmes.map(programmeHref)];
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/courses") ? 0.8 : 0.6,
  }));
}

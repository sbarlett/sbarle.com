import type { MetadataRoute } from "next";
import { profiles } from "@/content/profile";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(profiles).map(({ path }) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "yearly",
  }));
}

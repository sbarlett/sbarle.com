import type { Metadata, Viewport } from "next";
import { profiles, type Locale } from "@/content/profile";
import { site } from "@/content/site";

const OPEN_GRAPH_LOCALE: Record<Locale, string> = { es: "es_AR", en: "en_US" };

export function buildMetadata(locale: Locale): Metadata {
  const { title, description, path } = profiles[locale];

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: site.name }],
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
      apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
    },
    alternates: {
      canonical: path,
      languages: { es: profiles.es.path, en: profiles.en.path },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: OPEN_GRAPH_LOCALE[locale],
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0a0a",
};

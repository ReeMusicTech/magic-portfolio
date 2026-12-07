import type { MetadataRoute } from "next";
import { getPostLocales, getPosts, type Collection } from "@/utils/utils";
import { routes as routesConfig } from "@/resources";
import { locales } from "@/i18n/config";
import { absoluteUrl, languageAlternates } from "@/i18n/seo";

/** One entry per page and language, each with its hreflang alternates */
export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split("T")[0];

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig],
  );

  const pages = activeRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(locale, route),
      lastModified: today,
      alternates: { languages: languageAlternates(route) },
    })),
  );

  const collection = (name: Collection) =>
    locales.flatMap((locale) =>
      getPosts(name, locale)
        .filter((post) => !post.metadata.draft)
        .map((post) => {
          const path = `/${name}/${post.slug}`;
          return {
            url: absoluteUrl(locale, path),
            lastModified: post.metadata.publishedAt,
            alternates: { languages: languageAlternates(path, getPostLocales(name, post.slug)) },
          };
        }),
    );

  return [...pages, ...collection("blog"), ...collection("work"), ...collection("playlist")];
}

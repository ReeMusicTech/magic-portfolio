import type { Metadata } from "next";
import { Meta } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { defaultLocale, localeTags, localizedPath, locales, type Locale } from "./config";

/** Absolute URL of an internal path in a given locale */
export function absoluteUrl(locale: Locale, path: string) {
  const localized = localizedPath(locale, path);
  return `${baseURL}${localized}`;
}

/**
 * hreflang map for a path. `available` limits it to the locales where the page exists
 * (a post without a translation must not advertise one). x-default points to English.
 */
export function languageAlternates(path: string, available: readonly Locale[] = locales) {
  const languages: Record<string, string> = {};
  for (const locale of available) {
    languages[locale] = absoluteUrl(locale, path);
  }
  if (available.includes(defaultLocale)) {
    languages["x-default"] = absoluteUrl(defaultLocale, path);
  }
  return languages;
}

/** Blog feed of a language: /api/rss for English, /api/rss?lang=xx for the others */
export function rssUrl(locale: Locale) {
  return locale === defaultLocale ? `${baseURL}/api/rss` : `${baseURL}/api/rss?lang=${locale}`;
}

type PageMetadataOptions = {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/blog/my-post" */
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Locales where this page exists. Defaults to all of them. */
  available?: readonly Locale[];
};

/** Meta.generate plus canonical, hreflang alternates and og:locale for the current language */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  type,
  publishedTime,
  available = locales,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(locale, path);
  const languages = languageAlternates(path, available);

  const meta = Meta.generate({
    title,
    description,
    baseURL,
    path: localizedPath(locale, path),
    image,
    type,
    publishedTime,
    canonical,
  });

  return {
    ...meta,
    alternates: { canonical, languages, types: { "application/rss+xml": rssUrl(locale) } },
    openGraph: {
      ...meta.openGraph,
      locale: localeTags[locale].replace("-", "_"),
      alternateLocale: available
        .filter((other) => other !== locale)
        .map((other) => localeTags[other].replace("-", "_")),
    },
  };
}

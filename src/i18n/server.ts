import { notFound } from "next/navigation";
import { getContent } from "@/resources/locales";
import { isLocale, type Locale } from "./config";
import { getDictionary } from "./index";

/** Validates the [locale] route param. Unknown values render the 404 page. */
export function resolveLocale(value: string | undefined): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

/** Locale + UI dictionary + translated site content, for server components */
export function getI18n(locale: Locale) {
  return { locale, t: getDictionary(locale), content: getContent(locale) };
}

/** Reads the [locale] param of a page or layout and returns its i18n bundle */
export async function getI18nFromParams(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  return getI18n(resolveLocale(locale));
}

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { locales, type Locale } from "@/i18n/config";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  images: string[];
  tag?: string;
  team: Team[];
  link?: string;
  /** Playlist (programación) fields */
  businessType?: string;
  mood?: string;
  bidoEmbed?: string;
  /** Unreviewed text: shown with a notice, noindex and left out of the sitemap */
  draft: boolean;
};

/** Content collections. Each one lives in src/content/<collection>/<locale>/<slug>.mdx */
export type Collection = "blog" | "work" | "playlist" | "legal";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

function collectionDir(collection: Collection, locale: Locale) {
  return path.join(CONTENT_ROOT, collection, locale);
}

function readMDXFile(filePath: string) {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: Metadata = {
    title: data.title || "",
    publishedAt: data.publishedAt,
    summary: data.summary || "",
    image: data.image || "",
    images: data.images || [],
    tag: data.tag || [],
    team: data.team || [],
    link: data.link || "",
    businessType: data.businessType || "",
    mood: data.mood || "",
    bidoEmbed: data.bidoEmbed || "",
    draft: data.draft === true,
  };

  return { metadata, content };
}

/**
 * Reads every .mdx file of a collection in one language. There is no fallback to
 * another language: a missing translation simply does not exist for that locale.
 */
export function getPosts(collection: Collection, locale: Locale) {
  const dir = collectionDir(collection, locale);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => {
      const { metadata, content } = readMDXFile(path.join(dir, file));
      return { metadata, slug: path.basename(file, ".mdx"), content };
    });
}

export function getPost(collection: Collection, locale: Locale, slug: string) {
  return getPosts(collection, locale).find((post) => post.slug === slug);
}

/** Locales in which a given slug exists, used for hreflang alternates */
export function getPostLocales(collection: Collection, slug: string): Locale[] {
  return locales.filter((locale) =>
    fs.existsSync(path.join(collectionDir(collection, locale), `${slug}.mdx`)),
  );
}

/** Every (locale, slug) pair of a collection, for generateStaticParams */
export function getAllPostParams(collection: Collection) {
  return locales.flatMap((locale) =>
    getPosts(collection, locale).map((post) => ({ locale, slug: post.slug })),
  );
}

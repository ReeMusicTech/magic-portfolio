import { getPosts } from "@/utils/utils";
import { baseURL, person } from "@/resources";
import { getContent } from "@/resources/locales";
import { defaultLocale, isLocale, localeTags } from "@/i18n/config";
import { absoluteUrl } from "@/i18n/seo";
import { NextResponse } from "next/server";

/** Blog feed. /api/rss is English (the original feed); /api/rss?lang=es|pt for the others. */
export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get("lang");
  const locale = isLocale(lang) ? lang : defaultLocale;
  const { blog } = getContent(locale);
  const blogUrl = absoluteUrl(locale, blog.path);
  const selfUrl = locale === defaultLocale ? `${baseURL}/api/rss` : `${baseURL}/api/rss?lang=${locale}`;

  const sortedPosts = getPosts("blog", locale).sort(
    (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
  );

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${blog.title}</title>
    <link>${blogUrl}</link>
    <description>${blog.description}</description>
    <language>${localeTags[locale].toLowerCase()}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${selfUrl.replace(/&/g, "&amp;")}" rel="self" type="application/rss+xml" />
    <managingEditor>${person.email || "noreply@example.com"} (${person.name})</managingEditor>
    <webMaster>${person.email || "noreply@example.com"} (${person.name})</webMaster>
    <image>
      <url>${baseURL}${person.avatar || "/images/avatar.jpg"}</url>
      <title>${blog.title}</title>
      <link>${blogUrl}</link>
    </image>
    ${sortedPosts
      .map((post) => {
        const link = absoluteUrl(locale, `${blog.path}/${post.slug}`);
        return `
    <item>
      <title><![CDATA[${post.metadata.title}]]></title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(post.metadata.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${post.metadata.summary}]]></description>
      ${post.metadata.image ? `<enclosure url="${baseURL}${post.metadata.image}" type="image/jpeg" />` : ""}
      ${post.metadata.tag ? `<category>${post.metadata.tag}</category>` : ""}
      <author>${person.email || "noreply@example.com"} (${person.name})</author>
    </item>`;
      })
      .join("")}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

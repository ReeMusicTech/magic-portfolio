import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, isLocale, matchLocale } from "@/i18n/config";

/**
 * Sections that existed without a language prefix. Google indexed them in English,
 * so they move permanently (301) to their /en version.
 */
const LEGACY_SECTIONS = ["/about", "/blog", "/work", "/playlist", "/gallery"];

/** Playlist slugs renamed in the Bido redesign (old slug -> new slug) */
const RENAMED_PLAYLISTS: Record<string, string> = {
  "play-spotify-music": "hotel-lobby-music",
  "play-youtube-music": "restaurant-music",
  "play-apple-music": "coffee-shop-music",
  "play-spotify-fashion-store": "fashion-store-music",
  "youtube-catalogo": "",
};

/** "/en/playlist/play-spotify-music" -> "/en/playlist/hotel-lobby-music" (null if not renamed) */
function renamedPlaylistPath(pathname: string): string | null {
  const match = pathname.match(/^(\/[a-z]{2})?\/playlist\/([^/]+)\/?$/);
  if (!match || !(match[2] in RENAMED_PLAYLISTS)) return null;
  const prefix = match[1] && isLocale(match[1].slice(1)) ? match[1] : `/${defaultLocale}`;
  const target = RENAMED_PLAYLISTS[match[2]];
  return target ? `${prefix}/playlist/${target}` : `${prefix}/playlist`;
}

function isLegacyPath(pathname: string) {
  return LEGACY_SECTIONS.some(
    (section) => pathname === section || pathname.startsWith(`${section}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  // Old playlist slugs, with or without language prefix, move permanently to the new pages
  const renamed = renamedPlaylistPath(pathname);
  if (renamed) {
    const url = request.nextUrl.clone();
    url.pathname = renamed;
    return NextResponse.redirect(url, 301);
  }

  // Already localized: /es/..., /en/..., /pt/...
  if (isLocale(firstSegment)) return NextResponse.next();

  // "/" goes to the visitor's language: the switcher cookie first, then Accept-Language
  if (pathname === "/") {
    const fromCookie = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(fromCookie)
      ? fromCookie
      : matchLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const response = NextResponse.redirect(url, 302);
    // The answer depends on the visitor, so no CDN or browser may cache it
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Cookie, Accept-Language");
    return response;
  }

  // Old URLs without prefix: permanent move to the English version
  if (isLegacyPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url, 301);
  }

  // Any other unprefixed path: send it to English, where it renders the localized 404
  // if it does not exist. Temporary, so no unknown URL gets cached as a permanent move.
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip API routes, Next internals and any file with an extension
  // (images, documents, favicon.ico, robots.txt, sitemap.xml, ads.txt...)
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

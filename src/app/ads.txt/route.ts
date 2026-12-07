import { adsenseEnabled, adsensePublisherId } from "@/resources/adsense";

// Built once from NEXT_PUBLIC_ADSENSE_CLIENT; changing the variable needs a new build
export const dynamic = "force-static";

/** Authorized sellers file for AdSense. 404 while AdSense is not configured. */
export function GET() {
  if (!adsenseEnabled) {
    return new Response("Not found", { status: 404 });
  }

  const body = `google.com, ${adsensePublisherId()}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

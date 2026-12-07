/**
 * Google AdSense configuration, read from environment variables at build time.
 * NEXT_PUBLIC_* values must be referenced literally so Next.js can inline them.
 *
 * If NEXT_PUBLIC_ADSENSE_CLIENT is missing, no script, ad or ads.txt is served.
 * A placement without its slot variable renders nothing.
 */
const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || "";

export const adsense = {
  /** Publisher id with the "ca-" prefix, e.g. ca-pub-1234567890123456 */
  client: /^ca-pub-\d+$/.test(client) ? client : "",
  slots: {
    blogInline: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_INLINE?.trim() || "",
    blogEnd: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_END?.trim() || "",
    playlistProgram: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PLAYLIST_PROGRAM?.trim() || "",
    playlistIndex: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PLAYLIST_INDEX?.trim() || "",
  },
};

export type AdPlacement = keyof typeof adsense.slots;

export const adsenseEnabled = adsense.client !== "";

/** "ca-pub-123" -> "pub-123", the id ads.txt expects */
export function adsensePublisherId() {
  return adsense.client.replace(/^ca-/, "");
}
